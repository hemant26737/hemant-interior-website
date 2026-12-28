import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { DEFAULT_SITE_CONTENT, mergeWithDefaults } from "../data/store.ts";
import type { CmsEnvelope, SiteContent } from "../lib/cms-types.ts";

export interface AdminConfig {
  username: string;
  passwordHash: string;
  sessionSecret: string;
}

const SESSION_COOKIE_NAME = "hemant_cms_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function getDataDir(): string {
  if (process.env.VERCEL) {
    return path.join(os.tmpdir(), "hemant-cms-data");
  }
  return path.join(process.cwd(), "cms-data");
}

function getMediaDir(): string {
  return path.join(getDataDir(), "media");
}

function getAdminFilePath(): string {
  return path.join(getDataDir(), "admin.json");
}

function getContentFilePath(): string {
  return path.join(getDataDir(), "content.json");
}

function useSupabase(): boolean {
  return Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

function supabaseHeaders(extra?: Record<string, string>): Record<string, string> {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
    ...(extra || {}),
  };
}

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password, "utf8").digest("hex");
}

function verifyPasswordAgainstStored(
  password: string,
  stored: string
): { ok: boolean; needsRehash: boolean } {
  if (/^[a-f0-9]{64}$/i.test(stored)) {
    return {
      ok: timingSafeStringEqual(hashPassword(password), stored.toLowerCase()),
      needsRehash: false,
    };
  }
  return {
    ok: timingSafeStringEqual(password, stored),
    needsRehash: true,
  };
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

async function ensureLocalDirs(): Promise<void> {
  await fs.mkdir(getDataDir(), { recursive: true });
  await fs.mkdir(getMediaDir(), { recursive: true });
}

async function readOrCreateAdminConfig(): Promise<AdminConfig> {
  const initialUsername = process.env.ADMIN_USERNAME?.trim() || "admin";
  const initialPassword = process.env.ADMIN_PASSWORD?.trim() || "hemant@2026";
  const fallbackConfig: AdminConfig = {
    username: initialUsername,
    passwordHash: hashPassword(initialPassword),
    sessionSecret: crypto.randomBytes(32).toString("hex"),
  };

  if (useSupabase()) {
    const baseUrl = process.env.SUPABASE_URL!.replace(/\/$/, "");
    const res = await fetch(
      `${baseUrl}/rest/v1/admin_config?id=eq.1&select=*`,
      { headers: supabaseHeaders() }
    );
    if (res.ok) {
      const rows = (await res.json()) as Array<{
        username?: string;
        password_hash?: string | null;
        session_secret?: string;
        new_password?: string | null;
      }>;
      const row = rows[0];
      const hasNewPassword =
        typeof row?.new_password === "string" && row.new_password.trim().length > 0;
      if (row?.username && row?.session_secret && (row.password_hash || hasNewPassword)) {
        if (hasNewPassword) {
          const promotedHash = hashPassword(row.new_password!);
          const patchRes = await fetch(`${baseUrl}/rest/v1/admin_config?id=eq.1`, {
            method: "PATCH",
            headers: supabaseHeaders(),
            body: JSON.stringify({
              password_hash: promotedHash,
              new_password: null,
            }),
          });
          if (!patchRes.ok) {
            throw new Error(`Supabase admin new_password promotion failed: ${patchRes.status}`);
          }
          return {
            username: row.username,
            passwordHash: promotedHash,
            sessionSecret: row.session_secret,
          };
        }
        return {
          username: row.username,
          passwordHash: row.password_hash!,
          sessionSecret: row.session_secret,
        };
      }
    }
    const upsertRes = await fetch(`${baseUrl}/rest/v1/admin_config`, {
      method: "POST",
      headers: supabaseHeaders({ Prefer: "resolution=merge-duplicates" }),
      body: JSON.stringify({
        id: 1,
        username: fallbackConfig.username,
        password_hash: fallbackConfig.passwordHash,
        session_secret: fallbackConfig.sessionSecret,
      }),
    });
    if (!upsertRes.ok) {
      throw new Error(`Supabase admin_config seed failed: ${upsertRes.status}`);
    }
    return fallbackConfig;
  }

  await ensureLocalDirs();
  const adminPath = getAdminFilePath();
  try {
    const raw = await fs.readFile(adminPath, "utf8");
    const parsed = JSON.parse(raw) as Partial<AdminConfig>;
    if (parsed.username && parsed.passwordHash && parsed.sessionSecret) {
      return parsed as AdminConfig;
    }
  } catch {
    // create initial file below
  }
  await fs.writeFile(adminPath, JSON.stringify(fallbackConfig, null, 2), "utf8");
  return fallbackConfig;
}

async function writeAdminConfig(config: AdminConfig): Promise<void> {
  if (useSupabase()) {
    const baseUrl = process.env.SUPABASE_URL!.replace(/\/$/, "");
    const res = await fetch(`${baseUrl}/rest/v1/admin_config?id=eq.1`, {
      method: "PATCH",
      headers: supabaseHeaders(),
      body: JSON.stringify({
        username: config.username,
        password_hash: config.passwordHash,
        session_secret: config.sessionSecret,
      }),
    });
    if (!res.ok) {
      throw new Error(`Supabase admin update failed: ${res.status}`);
    }
    return;
  }
  await ensureLocalDirs();
  await fs.writeFile(getAdminFilePath(), JSON.stringify(config, null, 2), "utf8");
}

export async function verifyAdminCredentials(
  username: string,
  password: string
): Promise<boolean> {
  const cfg = await readOrCreateAdminConfig();
  const userOk = timingSafeStringEqual(username.trim(), cfg.username);
  const { ok: passOk, needsRehash } = verifyPasswordAgainstStored(password, cfg.passwordHash);
  if (userOk && passOk && needsRehash) {
    await writeAdminConfig({
      ...cfg,
      passwordHash: hashPassword(password),
    });
  }
  return userOk && passOk;
}

export async function updateAdminCredentials(
  currentPassword: string,
  newUsername: string,
  newPassword: string
): Promise<{ ok: boolean; error?: string; username?: string }> {
  const cfg = await readOrCreateAdminConfig();
  const { ok: currentOk } = verifyPasswordAgainstStored(currentPassword, cfg.passwordHash);
  if (!currentOk) {
    return { ok: false, error: "Current password is incorrect." };
  }
  const cleanUser = newUsername.trim();
  if (cleanUser.length < 3) {
    return { ok: false, error: "Username must be at least 3 characters." };
  }
  if (newPassword.length < 6) {
    return { ok: false, error: "New password must be at least 6 characters." };
  }

  const updated: AdminConfig = {
    username: cleanUser,
    passwordHash: hashPassword(newPassword),
    sessionSecret: cfg.sessionSecret,
  };
  await writeAdminConfig(updated);
  return { ok: true, username: updated.username };
}

export async function createSessionToken(username: string): Promise<string> {
  const cfg = await readOrCreateAdminConfig();
  const payload = JSON.stringify({
    u: username,
    exp: Date.now() + SESSION_TTL_MS,
  });
  const encoded = Buffer.from(payload, "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", cfg.sessionSecret)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export async function verifySessionToken(
  token: string | undefined | null
): Promise<{ authenticated: boolean; username: string | null }> {
  if (!token || !token.includes(".")) {
    return { authenticated: false, username: null };
  }
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) {
    return { authenticated: false, username: null };
  }

  const cfg = await readOrCreateAdminConfig();
  const expectedSig = crypto
    .createHmac("sha256", cfg.sessionSecret)
    .update(encoded)
    .digest("base64url");

  if (!timingSafeStringEqual(sig, expectedSig)) {
    return { authenticated: false, username: null };
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as { u?: string; exp?: number };
    if (!parsed.u || !parsed.exp || parsed.exp < Date.now()) {
      return { authenticated: false, username: null };
    }
    if (!timingSafeStringEqual(parsed.u, cfg.username)) {
      return { authenticated: false, username: null };
    }
    return { authenticated: true, username: parsed.u };
  } catch {
    return { authenticated: false, username: null };
  }
}

export function getSessionCookieName(): string {
  return SESSION_COOKIE_NAME;
}

export function buildSessionCookieHeader(token: string): string {
  const maxAge = Math.floor(SESSION_TTL_MS / 1000);
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

export function buildClearSessionCookieHeader(): string {
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

export function parseCookieHeader(
  cookieHeader: string | undefined,
  name: string
): string | null {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    if (k === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return null;
}

function computeHasUnpublished(draft: SiteContent, published: SiteContent): boolean {
  return JSON.stringify(draft) !== JSON.stringify(published);
}

export async function readCmsEnvelope(): Promise<CmsEnvelope> {
  const now = new Date().toISOString();
  const defaultEnvelope: CmsEnvelope = {
    draft: mergeWithDefaults(DEFAULT_SITE_CONTENT),
    published: mergeWithDefaults(DEFAULT_SITE_CONTENT),
    updatedAt: now,
    publishedAt: now,
    hasUnpublishedChanges: false,
  };

  if (useSupabase()) {
    const baseUrl = process.env.SUPABASE_URL!.replace(/\/$/, "");
    const res = await fetch(
      `${baseUrl}/rest/v1/site_content?id=eq.1&select=*`,
      { headers: supabaseHeaders() }
    );
    if (!res.ok) {
      throw new Error(`Supabase site_content read failed: ${res.status}`);
    }
    const rows = (await res.json()) as Array<{
      draft?: Partial<SiteContent>;
      published?: Partial<SiteContent>;
      updated_at?: string;
      published_at?: string;
    }>;
    if (rows[0]) {
      const draft = mergeWithDefaults(rows[0].draft);
      const published = mergeWithDefaults(rows[0].published);
      return {
        draft,
        published,
        updatedAt: rows[0].updated_at || now,
        publishedAt: rows[0].published_at || now,
        hasUnpublishedChanges: computeHasUnpublished(draft, published),
      };
    }
    await writeCmsEnvelope(defaultEnvelope);
    return defaultEnvelope;
  }

  await ensureLocalDirs();
  try {
    const raw = await fs.readFile(getContentFilePath(), "utf8");
    const parsed = JSON.parse(raw) as Partial<CmsEnvelope>;
    const draft = mergeWithDefaults(parsed.draft);
    const published = mergeWithDefaults(parsed.published);
    return {
      draft,
      published,
      updatedAt: parsed.updatedAt || now,
      publishedAt: parsed.publishedAt || now,
      hasUnpublishedChanges: computeHasUnpublished(draft, published),
    };
  } catch {
    await writeCmsEnvelope(defaultEnvelope);
    return defaultEnvelope;
  }
}

async function writeCmsEnvelope(envelope: CmsEnvelope): Promise<void> {
  if (useSupabase()) {
    const baseUrl = process.env.SUPABASE_URL!.replace(/\/$/, "");
    const res = await fetch(`${baseUrl}/rest/v1/site_content`, {
      method: "POST",
      headers: supabaseHeaders({ Prefer: "resolution=merge-duplicates" }),
      body: JSON.stringify({
        id: 1,
        draft: envelope.draft,
        published: envelope.published,
        updated_at: envelope.updatedAt,
        published_at: envelope.publishedAt,
      }),
    });
    if (!res.ok) {
      throw new Error(`Supabase content write failed: ${res.status}`);
    }
    return;
  }
  await ensureLocalDirs();
  await fs.writeFile(
    getContentFilePath(),
    JSON.stringify(envelope, null, 2),
    "utf8"
  );
}

export async function getPublishedContent(): Promise<SiteContent> {
  const env = await readCmsEnvelope();
  return env.published;
}

export async function getDraftContent(): Promise<SiteContent> {
  const env = await readCmsEnvelope();
  return env.draft;
}

export async function saveDraftContent(
  nextDraft: Partial<SiteContent>
): Promise<CmsEnvelope> {
  const current = await readCmsEnvelope();
  const mergedDraft = mergeWithDefaults(nextDraft);
  const next: CmsEnvelope = {
    draft: mergedDraft,
    published: current.published,
    updatedAt: new Date().toISOString(),
    publishedAt: current.publishedAt,
    hasUnpublishedChanges: computeHasUnpublished(mergedDraft, current.published),
  };
  await writeCmsEnvelope(next);
  return next;
}

export async function publishDraftContent(
  optionalDraft?: Partial<SiteContent>
): Promise<CmsEnvelope> {
  const current = await readCmsEnvelope();
  const finalDraft = optionalDraft
    ? mergeWithDefaults(optionalDraft)
    : current.draft;
  const now = new Date().toISOString();
  const next: CmsEnvelope = {
    draft: finalDraft,
    published: mergeWithDefaults(finalDraft),
    updatedAt: now,
    publishedAt: now,
    hasUnpublishedChanges: false,
  };
  await writeCmsEnvelope(next);
  await cleanupUnusedUploads(next.draft, next.published);
  return next;
}

export async function discardDraftContent(): Promise<CmsEnvelope> {
  const current = await readCmsEnvelope();
  const next: CmsEnvelope = {
    draft: mergeWithDefaults(current.published),
    published: current.published,
    updatedAt: new Date().toISOString(),
    publishedAt: current.publishedAt,
    hasUnpublishedChanges: false,
  };
  await writeCmsEnvelope(next);
  await cleanupUnusedUploads(next.draft, next.published);
  return next;
}

function sanitizeFilename(originalName: string): string {
  const ext = path.extname(originalName).toLowerCase().replace(/[^a-z0-9.]/g, "");
  const base = path
    .basename(originalName, path.extname(originalName))
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  const stamp = `${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
  return `${stamp}-${base || "media"}${ext || ".bin"}`;
}

export async function saveUploadedMedia(
  originalName: string,
  buffer: Buffer,
  mimeType = "application/octet-stream"
): Promise<{ url: string; name: string; size: number }> {
  const filename = sanitizeFilename(originalName);

  if (useSupabase()) {
    const baseUrl = process.env.SUPABASE_URL!.replace(/\/$/, "");
    const res = await fetch(
      `${baseUrl}/storage/v1/object/cms-media/${filename}`,
      {
        method: "POST",
        headers: {
          apikey: process.env.SUPABASE_SERVICE_ROLE_KEY!,
          Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY!}`,
          "Content-Type": mimeType,
          "x-upsert": "true",
        },
        body: new Uint8Array(buffer),
      }
    );
    if (!res.ok) {
      throw new Error(`Supabase media upload failed: ${res.status}`);
    }
    return {
      url: `${baseUrl}/storage/v1/object/public/cms-media/${filename}`,
      name: filename,
      size: buffer.length,
    };
  }

  await ensureLocalDirs();
  const dest = path.join(getMediaDir(), filename);
  await fs.writeFile(dest, buffer);
  return {
    url: `/api/media/${filename}`,
    name: filename,
    size: buffer.length,
  };
}

export async function readLocalMediaFile(
  filename: string
): Promise<{ buffer: Buffer; filePath: string } | null> {
  const safeName = path.basename(filename);
  if (safeName !== filename) return null;
  const filePath = path.join(getMediaDir(), safeName);
  try {
    const buffer = await fs.readFile(filePath);
    return { buffer, filePath };
  } catch {
    return null;
  }
}

export async function cleanupUnusedUploads(
  draft: SiteContent,
  published: SiteContent
): Promise<void> {
  const combined = `${JSON.stringify(draft)}\n${JSON.stringify(published)}`;

  if (useSupabase()) {
    const baseUrl = process.env.SUPABASE_URL!.replace(/\/$/, "");
    const res = await fetch(`${baseUrl}/storage/v1/object/list/cms-media`, {
      method: "POST",
      headers: supabaseHeaders(),
      body: JSON.stringify({ prefix: "", limit: 1000 }),
    });
    if (!res.ok) return;
    const files = (await res.json()) as Array<{ name?: string }>;
    const toDelete = files
      .map((f) => f.name)
      .filter((name): name is string => Boolean(name && !combined.includes(name)));
    if (toDelete.length > 0) {
      await fetch(`${baseUrl}/storage/v1/object/cms-media`, {
        method: "DELETE",
        headers: supabaseHeaders(),
        body: JSON.stringify({ prefixes: toDelete }),
      });
    }
    return;
  }

  await ensureLocalDirs();
  const mediaDir = getMediaDir();
  try {
    const entries = await fs.readdir(mediaDir);
    for (const entry of entries) {
      if (!combined.includes(entry)) {
        await fs.unlink(path.join(mediaDir, entry)).catch(() => {});
      }
    }
  } catch {
    // ignore
  }
}
