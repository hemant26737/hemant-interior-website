import fsSync from "node:fs";
import fs from "node:fs/promises";
import http from "node:http";
import path from "node:path";

function loadEnvFiles(): void {
  for (const filename of [".env", ".env.local"]) {
    const filePath = path.join(process.cwd(), filename);
    if (!fsSync.existsSync(filePath)) continue;
    const lines = fsSync.readFileSync(filePath, "utf8").split(/\r?\n/);
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eqIdx = line.indexOf("=");
      if (eqIdx === -1) continue;
      const key = line.slice(0, eqIdx).trim();
      let val = line.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (key && process.env[key] === undefined) {
        process.env[key] = val;
      }
    }
  }
}

loadEnvFiles();
import {
  buildClearSessionCookieHeader,
  buildSessionCookieHeader,
  createSessionToken,
  discardDraftContent,
  getDraftContent,
  getPublishedContent,
  getSessionCookieName,
  parseCookieHeader,
  publishDraftContent,
  readCmsEnvelope,
  readLocalMediaFile,
  saveDraftContent,
  saveUploadedMedia,
  updateAdminCredentials,
  updateAdminPasswordDirect,
  verifyAdminCredentials,
  verifySessionToken,
} from "./src/server/cms-storage.server.ts";
import type { SiteContent } from "./src/lib/cms-types.ts";

const PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = process.cwd();

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".ico": "image/x-icon",
};

function sendJson(
  res: http.ServerResponse,
  status: number,
  data: unknown,
  extraHeaders?: Record<string, string | string[]>
): void {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...(extraHeaders || {}),
  });
  res.end(body);
}

async function readBodyBuffer(
  req: http.IncomingMessage,
  maxBytes = 25 * 1024 * 1024
): Promise<Buffer> {
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > maxBytes) {
      throw new Error("Payload too large");
    }
    chunks.push(buf);
  }
  return Buffer.concat(chunks);
}

async function readJsonBody<T = Record<string, unknown>>(
  req: http.IncomingMessage
): Promise<T> {
  const buf = await readBodyBuffer(req, 5 * 1024 * 1024);
  if (buf.length === 0) return {} as T;
  return JSON.parse(buf.toString("utf8")) as T;
}

function parseMultipartFile(
  body: Buffer,
  contentType: string
): { filename: string; mimeType: string; data: Buffer } | null {
  const match = contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/i);
  if (!match) return null;
  const boundary = `--${(match[1] || match[2]).trim()}`;
  const boundaryBuf = Buffer.from(boundary, "latin1");

  let start = body.indexOf(boundaryBuf);
  while (start !== -1) {
    const partStart = start + boundaryBuf.length;
    if (body.slice(partStart, partStart + 2).toString("latin1") === "--") {
      break;
    }
    const nextBoundary = body.indexOf(boundaryBuf, partStart);
    if (nextBoundary === -1) break;

    const part = body.slice(partStart + 2, nextBoundary - 2); // strip leading/trailing CRLF
    const headerEnd = part.indexOf(Buffer.from("\r\n\r\n", "latin1"));
    if (headerEnd !== -1) {
      const headersText = part.slice(0, headerEnd).toString("utf8");
      const filenameMatch = headersText.match(/filename="([^"]+)"/i);
      if (filenameMatch) {
        const typeMatch = headersText.match(/Content-Type:\s*([^\r\n]+)/i);
        return {
          filename: filenameMatch[1],
          mimeType: typeMatch ? typeMatch[1].trim() : "application/octet-stream",
          data: part.slice(headerEnd + 4),
        };
      }
    }
    start = nextBoundary;
  }
  return null;
}

async function getSession(req: http.IncomingMessage) {
  const token = parseCookieHeader(req.headers.cookie, getSessionCookieName());
  return verifySessionToken(token);
}

async function handleApiAuth(
  req: http.IncomingMessage,
  res: http.ServerResponse
): Promise<void> {
  if (req.method === "GET") {
    const session = await getSession(req);
    sendJson(res, 200, session);
    return;
  }

  if (req.method === "POST") {
    const body = await readJsonBody<{
      action?: string;
      username?: string;
      password?: string;
      currentPassword?: string;
    }>(req);

    if (body.action === "logout") {
      sendJson(
        res,
        200,
        { ok: true },
        { "Set-Cookie": buildClearSessionCookieHeader() }
      );
      return;
    }

    if (body.action === "update-credentials") {
      const session = await getSession(req);
      if (!session.authenticated) {
        sendJson(res, 401, { ok: false, error: "Unauthorized" });
        return;
      }
      const result = await updateAdminCredentials(
        String(body.currentPassword || ""),
        String(body.username || ""),
        String(body.password || "")
      );
      if (!result.ok || !result.username) {
        sendJson(res, 400, { ok: false, error: result.error });
        return;
      }
      const token = await createSessionToken(result.username);
      sendJson(
        res,
        200,
        { ok: true, username: result.username },
        { "Set-Cookie": buildSessionCookieHeader(token) }
      );
      return;
    }

    if (body.action === "quick-password") {
      const session = await getSession(req);
      if (!session.authenticated) {
        sendJson(res, 401, { ok: false, error: "Unauthorized" });
        return;
      }
      const result = await updateAdminPasswordDirect(String(body.password || ""));
      if (!result.ok || !result.username) {
        sendJson(res, 400, { ok: false, error: result.error });
        return;
      }
      sendJson(res, 200, { ok: true, username: result.username });
      return;
    }

    const username = String(body.username || "");
    const password = String(body.password || "");
    const valid = await verifyAdminCredentials(username, password);
    if (!valid) {
      sendJson(res, 401, {
        ok: false,
        error: "Invalid username or password.",
      });
      return;
    }
    const token = await createSessionToken(username.trim());
    sendJson(
      res,
      200,
      { ok: true, authenticated: true, username: username.trim() },
      { "Set-Cookie": buildSessionCookieHeader(token) }
    );
    return;
  }

  sendJson(res, 405, { error: "Method not allowed" });
}

async function handleApiCms(
  req: http.IncomingMessage,
  res: http.ServerResponse,
  url: URL
): Promise<void> {
  if (req.method === "GET") {
    const mode = url.searchParams.get("mode");
    if (mode === "admin" || mode === "preview") {
      const session = await getSession(req);
      if (!session.authenticated) {
        sendJson(res, 401, { error: "Unauthorized" });
        return;
      }
      if (mode === "admin") {
        const envelope = await readCmsEnvelope();
        sendJson(res, 200, envelope);
        return;
      }
      const draft = await getDraftContent();
      sendJson(res, 200, draft);
      return;
    }

    const published = await getPublishedContent();
    sendJson(res, 200, published);
    return;
  }

  if (req.method === "POST") {
    const session = await getSession(req);
    if (!session.authenticated) {
      sendJson(res, 401, { error: "Unauthorized" });
      return;
    }

    const body = await readJsonBody<{
      action?: string;
      content?: Partial<SiteContent>;
    }>(req);

    if (body.action === "save-draft") {
      if (!body.content) {
        sendJson(res, 400, { error: "Missing content payload" });
        return;
      }
      const envelope = await saveDraftContent(body.content);
      sendJson(res, 200, envelope);
      return;
    }

    if (body.action === "publish") {
      const envelope = await publishDraftContent(body.content);
      sendJson(res, 200, envelope);
      return;
    }

    if (body.action === "discard") {
      const envelope = await discardDraftContent();
      sendJson(res, 200, envelope);
      return;
    }

    sendJson(res, 400, { error: "Unknown action" });
    return;
  }

  sendJson(res, 405, { error: "Method not allowed" });
}

async function handleApiUpload(
  req: http.IncomingMessage,
  res: http.ServerResponse
): Promise<void> {
  if (req.method !== "POST") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }

  const session = await getSession(req);
  if (!session.authenticated) {
    sendJson(res, 401, { error: "Unauthorized" });
    return;
  }

  const contentType = req.headers["content-type"] || "";
  if (!contentType.includes("multipart/form-data")) {
    sendJson(res, 400, { error: "Expected multipart/form-data" });
    return;
  }

  const body = await readBodyBuffer(req, 30 * 1024 * 1024);
  const file = parseMultipartFile(body, contentType);
  if (!file || !file.data.length) {
    sendJson(res, 400, { error: "No file uploaded" });
    return;
  }

  const saved = await saveUploadedMedia(file.filename, file.data, file.mimeType);
  sendJson(res, 200, saved);
}

async function serveStaticFile(
  res: http.ServerResponse,
  relPath: string
): Promise<void> {
  const safeRel = path.normalize(relPath).replace(/^(\.\.(\/|\\|$))+/, "");
  const fullPath = path.join(ROOT_DIR, safeRel);
  if (!fullPath.startsWith(ROOT_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  try {
    const stat = await fs.stat(fullPath);
    if (!stat.isFile()) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    const mime = MIME_TYPES[ext] || "application/octet-stream";
    const data = await fs.readFile(fullPath);
    res.writeHead(200, { "Content-Type": mime });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end("Not Found");
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    const pathname = decodeURIComponent(url.pathname);

    if (pathname === "/api/auth") {
      await handleApiAuth(req, res);
      return;
    }
    if (pathname === "/api/cms") {
      await handleApiCms(req, res, url);
      return;
    }
    if (pathname === "/api/upload") {
      await handleApiUpload(req, res);
      return;
    }
    if (pathname.startsWith("/api/media/")) {
      const filename = pathname.slice("/api/media/".length);
      const found = await readLocalMediaFile(filename);
      if (!found) {
        res.writeHead(404);
        res.end("Media not found");
        return;
      }
      const ext = path.extname(found.filePath).toLowerCase();
      res.writeHead(200, {
        "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
      });
      res.end(found.buffer);
      return;
    }

    if (pathname.startsWith("/vendor/shaders/")) {
      const subPath = pathname.slice("/vendor/shaders/".length);
      await serveStaticFile(res, path.join("node_modules", "shaders", "dist", subPath));
      return;
    }

    if (pathname === "/admin" || pathname === "/admin/") {
      await serveStaticFile(res, "admin.html");
      return;
    }
    if (pathname === "/" || pathname === "") {
      await serveStaticFile(res, "index.html");
      return;
    }

    await serveStaticFile(res, pathname.replace(/^\/+/, ""));
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal Server Error";
    sendJson(res, 500, { error: message });
  }
});

server.listen(PORT, () => {
  console.log(`Hemant Interior Website + Admin CMS running at http://localhost:${PORT}`);
  console.log(`Admin Dashboard: http://localhost:${PORT}/admin`);
});
