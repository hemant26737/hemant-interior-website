(function () {
  const state = {
    authenticated: false,
    username: "",
    envelope: null,
    draft: null,
    activeTab: "projects",
  };

  const loginScreen = document.getElementById("loginScreen");
  const dashboardShell = document.getElementById("dashboardShell");
  const loginForm = document.getElementById("loginForm");
  const loginError = document.getElementById("loginError");
  const signedInUser = document.getElementById("signedInUser");
  const statusBadge = document.getElementById("statusBadge");
  const timestampsInfo = document.getElementById("timestampsInfo");
  const editorMain = document.getElementById("editorMain");
  const toastEl = document.getElementById("toast");

  const previewModal = document.getElementById("previewModal");
  const previewFrame = document.getElementById("previewFrame");

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3000);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setDirtyBadge(isDirty) {
    if (isDirty) {
      statusBadge.textContent = "Unpublished Changes";
      statusBadge.className = "status-badge dirty";
    } else {
      statusBadge.textContent = "Live & Synced";
      statusBadge.className = "status-badge synced";
    }
  }

  function markLocalDirty() {
    if (!state.envelope || !state.draft) return;
    const dirty =
      JSON.stringify(state.draft) !== JSON.stringify(state.envelope.published);
    setDirtyBadge(dirty);
  }

  async function apiJson(url, options) {
    const res = await fetch(url, {
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  }

  async function checkAuthAndLoad() {
    try {
      const auth = await apiJson("/api/auth");
      if (auth.authenticated) {
        state.authenticated = true;
        state.username = auth.username || "admin";
        await loadAdminCms();
        showDashboard();
      } else {
        showLogin();
      }
    } catch {
      showLogin();
    }
  }

  function showLogin() {
    loginScreen.classList.remove("hidden");
    dashboardShell.classList.add("hidden");
  }

  function showDashboard() {
    loginScreen.classList.add("hidden");
    dashboardShell.classList.remove("hidden");
    signedInUser.textContent = state.username;
    renderCurrentTab();
  }

  async function loadAdminCms() {
    const envelope = await apiJson("/api/cms?mode=admin");
    state.envelope = envelope;
    state.draft = JSON.parse(JSON.stringify(envelope.draft));
    setDirtyBadge(envelope.hasUnpublishedChanges);
    if (timestampsInfo) {
      const pubDate = new Date(envelope.publishedAt).toLocaleString();
      timestampsInfo.textContent = `Last published: ${pubDate}`;
    }
  }

  function bindPasswordToggle(btn, input) {
    if (!btn || !input) return;
    btn.addEventListener("click", () => {
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      btn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
      btn.setAttribute("title", showing ? "Show password" : "Hide password");
      const openIcon = btn.querySelector(".eye-open");
      const closedIcon = btn.querySelector(".eye-closed");
      if (openIcon && closedIcon) {
        openIcon.classList.toggle("hidden", !showing);
        closedIcon.classList.toggle("hidden", showing);
      }
    });
  }

  function passwordToggleButtonHtml(id) {
    return `
      <button type="button" id="${id}" class="password-toggle" aria-label="Show password" title="Show password">
        <svg class="eye-open" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
          <circle cx="12" cy="12" r="3"></circle>
        </svg>
        <svg class="eye-closed hidden" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"></path>
          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path>
          <line x1="1" y1="1" x2="23" y2="23"></line>
        </svg>
      </button>
    `;
  }

  bindPasswordToggle(
    document.getElementById("toggleLoginPassword"),
    document.getElementById("loginPassword")
  );

  async function withButtonLoading(btn, loadingLabel, fn) {
    if (!btn || btn.disabled) return;
    const originalHtml = btn.innerHTML;
    btn.disabled = true;
    btn.classList.add("is-loading");
    btn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span>${escapeHtml(loadingLabel)}</span>`;
    try {
      return await fn();
    } finally {
      btn.disabled = false;
      btn.classList.remove("is-loading");
      btn.innerHTML = originalHtml;
    }
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.textContent = "";
    const submitBtn = loginForm.querySelector('button[type="submit"]');
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;
    await withButtonLoading(submitBtn, "Signing in...", async () => {
      try {
        const res = await apiJson("/api/auth", {
          method: "POST",
          body: JSON.stringify({ username, password }),
        });
        state.authenticated = true;
        state.username = res.username || username;
        await loadAdminCms();
        showDashboard();
      } catch (err) {
        loginError.textContent = err.message || "Login failed.";
      }
    });
  });

  document.getElementById("logoutBtn").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    await withButtonLoading(btn, "Logging out...", async () => {
      try {
        await apiJson("/api/auth", {
          method: "POST",
          body: JSON.stringify({ action: "logout" }),
        });
        state.authenticated = false;
        showLogin();
      } catch (err) {
        showToast(err.message || "Logout failed.");
      }
    });
  });

  document.getElementById("saveDraftBtn").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    await withButtonLoading(btn, "Saving...", async () => {
      try {
        const env = await apiJson("/api/cms", {
          method: "POST",
          body: JSON.stringify({ action: "save-draft", content: state.draft }),
        });
        state.envelope = env;
        setDirtyBadge(env.hasUnpublishedChanges);
        showToast("Draft saved! Click Preview to inspect before publishing.");
      } catch (err) {
        showToast(err.message);
      }
    });
  });

  document.getElementById("publishBtn").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    await withButtonLoading(btn, "Publishing...", async () => {
      try {
        const env = await apiJson("/api/cms", {
          method: "POST",
          body: JSON.stringify({ action: "publish", content: state.draft }),
        });
        state.envelope = env;
        state.draft = JSON.parse(JSON.stringify(env.draft));
        setDirtyBadge(false);
        timestampsInfo.textContent = `Last published: ${new Date(
          env.publishedAt
        ).toLocaleString()}`;
        showToast("Published to live website! Unused uploads cleaned up.");
      } catch (err) {
        showToast(err.message);
      }
    });
  });

  document.getElementById("discardBtn").addEventListener("click", async (e) => {
    if (!confirm("Discard all unpublished draft changes and revert to live?")) {
      return;
    }
    const btn = e.currentTarget;
    await withButtonLoading(btn, "Discarding...", async () => {
      try {
        const env = await apiJson("/api/cms", {
          method: "POST",
          body: JSON.stringify({ action: "discard" }),
        });
        state.envelope = env;
        state.draft = JSON.parse(JSON.stringify(env.draft));
        setDirtyBadge(false);
        renderCurrentTab();
        showToast("Draft discarded. Reverted to live published content.");
      } catch (err) {
        showToast(err.message);
      }
    });
  });

  document.getElementById("previewBtn").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    await withButtonLoading(btn, "Opening...", async () => {
      try {
        const env = await apiJson("/api/cms", {
          method: "POST",
          body: JSON.stringify({ action: "save-draft", content: state.draft }),
        });
        state.envelope = env;
        setDirtyBadge(env.hasUnpublishedChanges);
        previewFrame.src = `/?preview=1&t=${Date.now()}`;
        previewModal.classList.remove("hidden");
      } catch (err) {
        showToast(err.message);
      }
    });
  });

  document.getElementById("closePreviewBtn").addEventListener("click", () => {
    previewModal.classList.add("hidden");
    previewFrame.src = "about:blank";
  });

  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const hash = btn.getAttribute("data-jump");
      previewFrame.src = `/?preview=1&t=${Date.now()}${hash}`;
    });
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".tab-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.activeTab = btn.dataset.tab;
      renderCurrentTab();
    });
  });

  // Reusable MediaUploadField helper
  function renderMediaFieldHtml(id, label, value, accept, isVideo) {
    const safeVal = escapeHtml(value);
    const previewHtml = isVideo
      ? `<video class="media-thumb" src="${safeVal}" muted playsinline></video>`
      : `<img class="media-thumb" src="${safeVal}" alt="Preview" onerror="this.style.opacity='0.3'" />`;
    return `
      <div class="field">
        <label>${escapeHtml(label)}</label>
        <div class="media-field" data-media-id="${id}">
          <div class="media-row">
            ${previewHtml}
            <div class="media-controls">
              <input type="text" class="media-url-input" value="${safeVal}" placeholder="images/... or /api/media/..." />
              <div class="media-actions">
                <label class="btn btn-sm btn-outline">
                  Upload File
                  <input type="file" class="media-file-input hidden" accept="${accept}" />
                </label>
                <span class="upload-status"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function bindMediaField(container, id, onChange) {
    const wrap = container.querySelector(`[data-media-id="${id}"]`);
    if (!wrap) return;
    const urlInput = wrap.querySelector(".media-url-input");
    const fileInput = wrap.querySelector(".media-file-input");
    const thumb = wrap.querySelector(".media-thumb");
    const status = wrap.querySelector(".upload-status");

    urlInput.addEventListener("input", () => {
      const val = urlInput.value.trim();
      thumb.src = val;
      onChange(val);
      markLocalDirty();
    });

    fileInput.addEventListener("change", async () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      status.textContent = "Uploading...";
      const fd = new FormData();
      fd.append("file", file);
      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          credentials: "same-origin",
          body: fd,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");
        urlInput.value = data.url;
        thumb.src = data.url;
        onChange(data.url);
        markLocalDirty();
        status.textContent = `Uploaded (${Math.round(data.size / 1024)} KB)`;
      } catch (err) {
        status.textContent = err.message;
      }
    });
  }

  function renderCurrentTab() {
    if (!state.draft) return;
    switch (state.activeTab) {
      case "projects":
        renderProjectsTab();
        break;
      case "videos":
        renderVideosTab();
        break;
      case "home":
        renderHomeTab();
        break;
      case "about":
        renderAboutTab();
        break;
      case "contact":
        renderContactTab();
        break;
      case "settings":
        renderSettingsTab();
        break;
    }
  }

  function renderProjectsTab() {
    const sec = state.draft.portfolioSection;
    const categories = [
      { value: "kitchen", label: "Kitchen (Only Kitchen)" },
      { value: "wardrobe", label: "Wardrobe (Only Wardrobe)" },
      { value: "living", label: "Living Room (Only Living Room)" },
      { value: "workstation", label: "Workstation (Only Workstation)" },
      { value: "turnkey", label: "Turnkey (Only Turnkey)" },
    ];

    editorMain.innerHTML = `
      <div class="section-heading">
        <h2>Projects &amp; Isolated Categories</h2>
        <button type="button" id="addProjectBtn" class="btn btn-primary">+ Add Project</button>
      </div>
      <div class="card">
        <div class="grid-2">
          <div class="field">
            <label>Section Eyebrow</label>
            <input type="text" id="portEyebrow" value="${escapeHtml(sec.eyebrow)}" />
          </div>
          <div class="field">
            <label>Section Heading</label>
            <input type="text" id="portHeading" value="${escapeHtml(sec.heading)}" />
          </div>
        </div>
      </div>
      <div id="projectsList">
        ${sec.projects
          .map(
            (p, idx) => `
          <div class="card" data-proj-idx="${idx}">
            <div class="card-header">
              <h3>#${idx + 1} — ${escapeHtml(p.title)}</h3>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn btn-sm btn-outline move-up" data-idx="${idx}">↑</button>
                <button type="button" class="btn btn-sm btn-outline move-down" data-idx="${idx}">↓</button>
                <button type="button" class="btn btn-sm btn-danger-outline remove-proj" data-idx="${idx}">Remove</button>
              </div>
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Category (Strictly Isolated)</label>
                <select class="proj-cat" data-idx="${idx}">
                  ${categories
                    .map(
                      (c) =>
                        `<option value="${c.value}" ${
                          p.category === c.value ? "selected" : ""
                        }>${c.label}</option>`
                    )
                    .join("")}
                </select>
              </div>
              <div class="field">
                <label>Overlay Badge</label>
                <input type="text" class="proj-badge" data-idx="${idx}" value="${escapeHtml(p.badge)}" />
              </div>
              <div class="field">
                <label>Project Title</label>
                <input type="text" class="proj-title" data-idx="${idx}" value="${escapeHtml(p.title)}" />
              </div>
              <div class="field">
                <label>Short Summary (Card Overlay)</label>
                <input type="text" class="proj-summary" data-idx="${idx}" value="${escapeHtml(p.summary)}" />
              </div>
            </div>
            <div class="field">
              <label>Lightbox Scope Details</label>
              <input type="text" class="proj-scope" data-idx="${idx}" value="${escapeHtml(p.scope)}" />
            </div>
            ${renderMediaFieldHtml(`proj-img-${idx}`, "Project Photo", p.image, "image/*", false)}
          </div>
        `
          )
          .join("")}
      </div>
    `;

    document.getElementById("portEyebrow").addEventListener("input", (e) => {
      sec.eyebrow = e.target.value;
      markLocalDirty();
    });
    document.getElementById("portHeading").addEventListener("input", (e) => {
      sec.heading = e.target.value;
      markLocalDirty();
    });
    document.getElementById("addProjectBtn").addEventListener("click", () => {
      sec.projects.unshift({
        id: `proj-${Date.now()}`,
        category: "kitchen",
        badge: "Modular Kitchen",
        title: "New Project",
        summary: "BWR & BWP Ply • Custom Finish",
        scope: "BWR & BWP Marine Plywood, Soft-Close Hardware",
        image: "images/turnkey-3bhk-home.jpg",
      });
      markLocalDirty();
      renderProjectsTab();
    });

    sec.projects.forEach((p, idx) => {
      bindMediaField(editorMain, `proj-img-${idx}`, (url) => {
        p.image = url;
      });
    });

    editorMain.querySelectorAll(".proj-cat").forEach((el) =>
      el.addEventListener("change", (e) => {
        sec.projects[Number(e.target.dataset.idx)].category = e.target.value;
        markLocalDirty();
      })
    );
    editorMain.querySelectorAll(".proj-badge").forEach((el) =>
      el.addEventListener("input", (e) => {
        sec.projects[Number(e.target.dataset.idx)].badge = e.target.value;
        markLocalDirty();
      })
    );
    editorMain.querySelectorAll(".proj-title").forEach((el) =>
      el.addEventListener("input", (e) => {
        sec.projects[Number(e.target.dataset.idx)].title = e.target.value;
        markLocalDirty();
      })
    );
    editorMain.querySelectorAll(".proj-summary").forEach((el) =>
      el.addEventListener("input", (e) => {
        sec.projects[Number(e.target.dataset.idx)].summary = e.target.value;
        markLocalDirty();
      })
    );
    editorMain.querySelectorAll(".proj-scope").forEach((el) =>
      el.addEventListener("input", (e) => {
        sec.projects[Number(e.target.dataset.idx)].scope = e.target.value;
        markLocalDirty();
      })
    );
    editorMain.querySelectorAll(".remove-proj").forEach((el) =>
      el.addEventListener("click", (e) => {
        sec.projects.splice(Number(e.target.dataset.idx), 1);
        markLocalDirty();
        renderProjectsTab();
      })
    );
    editorMain.querySelectorAll(".move-up").forEach((el) =>
      el.addEventListener("click", (e) => {
        const i = Number(e.target.dataset.idx);
        if (i > 0) {
          [sec.projects[i - 1], sec.projects[i]] = [sec.projects[i], sec.projects[i - 1]];
          markLocalDirty();
          renderProjectsTab();
        }
      })
    );
    editorMain.querySelectorAll(".move-down").forEach((el) =>
      el.addEventListener("click", (e) => {
        const i = Number(e.target.dataset.idx);
        if (i < sec.projects.length - 1) {
          [sec.projects[i + 1], sec.projects[i]] = [sec.projects[i], sec.projects[i + 1]];
          markLocalDirty();
          renderProjectsTab();
        }
      })
    );
  }

  function renderVideosTab() {
    const vidSec = state.draft.videosSection;
    editorMain.innerHTML = `
      <div class="section-heading">
        <h2>Complete Site Video Walkthroughs</h2>
        <button type="button" id="addVideoBtn" class="btn btn-primary">+ Add Site Video</button>
      </div>
      <div class="card">
        <div class="grid-2">
          <div class="field">
            <label>Eyebrow</label>
            <input type="text" id="vidEyebrow" value="${escapeHtml(vidSec.eyebrow)}" />
          </div>
          <div class="field">
            <label>Heading</label>
            <input type="text" id="vidHeading" value="${escapeHtml(vidSec.heading)}" />
          </div>
        </div>
        <div class="field">
          <label>Subtitle</label>
          <input type="text" id="vidSubtitle" value="${escapeHtml(vidSec.subtitle)}" />
        </div>
      </div>
      ${vidSec.items
        .map(
          (v, idx) => `
        <div class="card">
          <div class="card-header">
            <h3>Video #${idx + 1} — ${escapeHtml(v.title)}</h3>
            <button type="button" class="btn btn-sm btn-danger-outline remove-vid" data-idx="${idx}">Remove</button>
          </div>
          <div class="grid-2">
            <div class="field">
              <label>Location / Category Tag</label>
              <input type="text" class="vid-tag" data-idx="${idx}" value="${escapeHtml(v.tag)}" />
            </div>
            <div class="field">
              <label>Video Title</label>
              <input type="text" class="vid-title" data-idx="${idx}" value="${escapeHtml(v.title)}" />
            </div>
          </div>
          <div class="field">
            <label>Description</label>
            <textarea rows="2" class="vid-desc" data-idx="${idx}">${escapeHtml(v.description)}</textarea>
          </div>
          <div class="grid-2">
            ${renderMediaFieldHtml(`vid-file-${idx}`, "MP4 / WebM Video File", v.videoUrl, "video/*", true)}
            ${renderMediaFieldHtml(`vid-poster-${idx}`, "Poster Thumbnail Image", v.posterUrl, "image/*", false)}
          </div>
        </div>
      `
        )
        .join("")}
    `;

    document.getElementById("vidEyebrow").addEventListener("input", (e) => {
      vidSec.eyebrow = e.target.value;
      markLocalDirty();
    });
    document.getElementById("vidHeading").addEventListener("input", (e) => {
      vidSec.heading = e.target.value;
      markLocalDirty();
    });
    document.getElementById("vidSubtitle").addEventListener("input", (e) => {
      vidSec.subtitle = e.target.value;
      markLocalDirty();
    });
    document.getElementById("addVideoBtn").addEventListener("click", () => {
      vidSec.items.push({
        id: `vid-${Date.now()}`,
        tag: "Turnkey Site • Mumbai / Pune",
        title: "New Site Walkthrough",
        description: "Complete turnkey interior handover with BWR & BWP plywood.",
        videoUrl: "videos/turnkey-3bhk-walkthrough.mp4",
        posterUrl: "images/turnkey-3bhk-home.jpg",
      });
      markLocalDirty();
      renderVideosTab();
    });

    vidSec.items.forEach((v, idx) => {
      bindMediaField(editorMain, `vid-file-${idx}`, (url) => {
        v.videoUrl = url;
      });
      bindMediaField(editorMain, `vid-poster-${idx}`, (url) => {
        v.posterUrl = url;
      });
    });

    editorMain.querySelectorAll(".vid-tag").forEach((el) =>
      el.addEventListener("input", (e) => {
        vidSec.items[Number(e.target.dataset.idx)].tag = e.target.value;
        markLocalDirty();
      })
    );
    editorMain.querySelectorAll(".vid-title").forEach((el) =>
      el.addEventListener("input", (e) => {
        vidSec.items[Number(e.target.dataset.idx)].title = e.target.value;
        markLocalDirty();
      })
    );
    editorMain.querySelectorAll(".vid-desc").forEach((el) =>
      el.addEventListener("input", (e) => {
        vidSec.items[Number(e.target.dataset.idx)].description = e.target.value;
        markLocalDirty();
      })
    );
    editorMain.querySelectorAll(".remove-vid").forEach((el) =>
      el.addEventListener("click", (e) => {
        vidSec.items.splice(Number(e.target.dataset.idx), 1);
        markLocalDirty();
        renderVideosTab();
      })
    );
  }

  function renderHomeTab() {
    const hero = state.draft.hero;
    editorMain.innerHTML = `
      <div class="section-heading">
        <h2>Home Hero &amp; Materials (BWR &amp; BWP)</h2>
      </div>
      <div class="card">
        <div class="grid-2">
          <div class="field">
            <label>Desktop Service Area Eyebrow</label>
            <input type="text" id="heroEyebrowD" value="${escapeHtml(hero.eyebrowDesktop)}" />
          </div>
          <div class="field">
            <label>Mobile Service Area Eyebrow</label>
            <input type="text" id="heroEyebrowM" value="${escapeHtml(hero.eyebrowMobile)}" />
          </div>
        </div>
        <div class="field">
          <label>Hero Headline (HTML allowed for emphasis)</label>
          <input type="text" id="heroHeadline" value="${escapeHtml(hero.headline)}" />
        </div>
        <div class="field">
          <label>Desktop Lead Copy (BWR &amp; BWP Materials)</label>
          <textarea rows="3" id="heroLeadD">${escapeHtml(hero.leadDesktop)}</textarea>
        </div>
        <div class="field">
          <label>Mobile Lead Copy</label>
          <textarea rows="2" id="heroLeadM">${escapeHtml(hero.leadMobile)}</textarea>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Trust Badges (3 Pillars)</h3></div>
        <div class="grid-2">
          ${hero.trustItems
            .map(
              (t, i) => `
            <div class="field">
              <label>Badge #${i + 1} Value &amp; Label</label>
              <div style="display:flex;gap:8px;">
                <input type="text" class="trust-val" data-idx="${i}" value="${escapeHtml(t.value)}" />
                <input type="text" class="trust-lbl" data-idx="${i}" value="${escapeHtml(t.label)}" />
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Hero Background Slides</h3></div>
        ${hero.slides
          .map(
            (s, i) => `
          <div style="margin-bottom:18px;">
            <div class="field">
              <label>Slide #${i + 1} Caption Title</label>
              <input type="text" class="slide-title" data-idx="${i}" value="${escapeHtml(s.title)}" />
            </div>
            ${renderMediaFieldHtml(`hero-slide-${i}`, `Slide #${i + 1} Image`, s.image, "image/*", false)}
          </div>
        `
          )
          .join("")}
      </div>
    `;

    document.getElementById("heroEyebrowD").addEventListener("input", (e) => {
      hero.eyebrowDesktop = e.target.value;
      markLocalDirty();
    });
    document.getElementById("heroEyebrowM").addEventListener("input", (e) => {
      hero.eyebrowMobile = e.target.value;
      markLocalDirty();
    });
    document.getElementById("heroHeadline").addEventListener("input", (e) => {
      hero.headline = e.target.value;
      markLocalDirty();
    });
    document.getElementById("heroLeadD").addEventListener("input", (e) => {
      hero.leadDesktop = e.target.value;
      markLocalDirty();
    });
    document.getElementById("heroLeadM").addEventListener("input", (e) => {
      hero.leadMobile = e.target.value;
      markLocalDirty();
    });
    editorMain.querySelectorAll(".trust-val").forEach((el) =>
      el.addEventListener("input", (e) => {
        hero.trustItems[Number(e.target.dataset.idx)].value = e.target.value;
        markLocalDirty();
      })
    );
    editorMain.querySelectorAll(".trust-lbl").forEach((el) =>
      el.addEventListener("input", (e) => {
        hero.trustItems[Number(e.target.dataset.idx)].label = e.target.value;
        markLocalDirty();
      })
    );
    editorMain.querySelectorAll(".slide-title").forEach((el) =>
      el.addEventListener("input", (e) => {
        hero.slides[Number(e.target.dataset.idx)].title = e.target.value;
        markLocalDirty();
      })
    );
    hero.slides.forEach((s, i) => {
      bindMediaField(editorMain, `hero-slide-${i}`, (url) => {
        s.image = url;
      });
    });
  }

  function renderAboutTab() {
    const about = state.draft.about;
    const services = state.draft.servicesSection;
    const why = state.draft.whyUsSection;
    editorMain.innerHTML = `
      <div class="section-heading">
        <h2>About, Services &amp; Quality Standards</h2>
      </div>
      <div class="card">
        <div class="card-header"><h3>About Section</h3></div>
        <div class="field">
          <label>Heading</label>
          <input type="text" id="aboutHeading" value="${escapeHtml(about.heading)}" />
        </div>
        <div class="field">
          <label>Main Description (Service Areas)</label>
          <textarea rows="3" id="aboutLead">${escapeHtml(about.lead)}</textarea>
        </div>
        <div class="field">
          <label>Highlight Quote (BWR &amp; BWP Plywood)</label>
          <textarea rows="2" id="aboutQuote">${escapeHtml(about.quote)}</textarea>
        </div>
        <div class="grid-2">
          ${renderMediaFieldHtml("about-img-1", "Primary About Photo", about.primaryImage, "image/*", false)}
          ${renderMediaFieldHtml("about-img-2", "Secondary About Photo", about.secondaryImage, "image/*", false)}
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>6 Turnkey Services</h3></div>
        <div class="grid-2">
          ${services.items
            .map(
              (s, i) => `
            <div class="field">
              <label>Service ${s.num} Title &amp; Description</label>
              <input type="text" class="srv-title" data-idx="${i}" value="${escapeHtml(s.title)}" style="margin-bottom:6px;" />
              <textarea rows="2" class="srv-desc" data-idx="${i}">${escapeHtml(s.description)}</textarea>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Why Choose Us (4 Pillars)</h3></div>
        <div class="grid-2">
          ${why.cards
            .map(
              (c, i) => `
            <div class="field">
              <label>Pillar #${i + 1}</label>
              <input type="text" class="why-title" data-idx="${i}" value="${escapeHtml(c.title)}" style="margin-bottom:6px;" />
              <textarea rows="2" class="why-desc" data-idx="${i}">${escapeHtml(c.description)}</textarea>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;

    document.getElementById("aboutHeading").addEventListener("input", (e) => {
      about.heading = e.target.value;
      markLocalDirty();
    });
    document.getElementById("aboutLead").addEventListener("input", (e) => {
      about.lead = e.target.value;
      markLocalDirty();
    });
    document.getElementById("aboutQuote").addEventListener("input", (e) => {
      about.quote = e.target.value;
      markLocalDirty();
    });
    bindMediaField(editorMain, "about-img-1", (url) => {
      about.primaryImage = url;
    });
    bindMediaField(editorMain, "about-img-2", (url) => {
      about.secondaryImage = url;
    });
    editorMain.querySelectorAll(".srv-title").forEach((el) =>
      el.addEventListener("input", (e) => {
        services.items[Number(e.target.dataset.idx)].title = e.target.value;
        markLocalDirty();
      })
    );
    editorMain.querySelectorAll(".srv-desc").forEach((el) =>
      el.addEventListener("input", (e) => {
        services.items[Number(e.target.dataset.idx)].description = e.target.value;
        markLocalDirty();
      })
    );
    editorMain.querySelectorAll(".why-title").forEach((el) =>
      el.addEventListener("input", (e) => {
        why.cards[Number(e.target.dataset.idx)].title = e.target.value;
        markLocalDirty();
      })
    );
    editorMain.querySelectorAll(".why-desc").forEach((el) =>
      el.addEventListener("input", (e) => {
        why.cards[Number(e.target.dataset.idx)].description = e.target.value;
        markLocalDirty();
      })
    );
  }

  function renderContactTab() {
    const biz = state.draft.business;
    const contact = state.draft.contactSection;
    editorMain.innerHTML = `
      <div class="section-heading">
        <h2>Business Info, Service Areas &amp; Contact</h2>
      </div>
      <div class="card">
        <div class="grid-2">
          <div class="field">
            <label>Brand Name</label>
            <input type="text" id="bizName" value="${escapeHtml(biz.brandName)}" />
          </div>
          <div class="field">
            <label>Header Subtitle (Cities)</label>
            <input type="text" id="bizSub" value="${escapeHtml(biz.brandSub)}" />
          </div>
          <div class="field">
            <label>Phone Display</label>
            <input type="text" id="bizPhone" value="${escapeHtml(biz.phoneDisplay)}" />
          </div>
          <div class="field">
            <label>WhatsApp Number (digits only, e.g. 919321149639)</label>
            <input type="text" id="bizWa" value="${escapeHtml(biz.whatsappNumber)}" />
          </div>
        </div>
        <div class="field">
          <label>Full Service Areas</label>
          <input type="text" id="bizAreasFull" value="${escapeHtml(biz.serviceAreasFull)}" />
        </div>
        <div class="field">
          <label>Working Hours</label>
          <input type="text" id="bizHours" value="${escapeHtml(biz.workingHours)}" />
        </div>
        <div class="field">
          <label>Contact Section Description</label>
          <textarea rows="2" id="contactDesc">${escapeHtml(contact.description)}</textarea>
        </div>
        <div class="field">
          <label>Footer Description</label>
          <textarea rows="2" id="bizFooter">${escapeHtml(biz.footerDescription)}</textarea>
        </div>
      </div>
    `;

    document.getElementById("bizName").addEventListener("input", (e) => {
      biz.brandName = e.target.value;
      markLocalDirty();
    });
    document.getElementById("bizSub").addEventListener("input", (e) => {
      biz.brandSub = e.target.value;
      markLocalDirty();
    });
    document.getElementById("bizPhone").addEventListener("input", (e) => {
      biz.phoneDisplay = e.target.value;
      markLocalDirty();
    });
    document.getElementById("bizWa").addEventListener("input", (e) => {
      biz.whatsappNumber = e.target.value.replace(/\D/g, "");
      markLocalDirty();
    });
    document.getElementById("bizAreasFull").addEventListener("input", (e) => {
      biz.serviceAreasFull = e.target.value;
      markLocalDirty();
    });
    document.getElementById("bizHours").addEventListener("input", (e) => {
      biz.workingHours = e.target.value;
      markLocalDirty();
    });
    document.getElementById("contactDesc").addEventListener("input", (e) => {
      contact.description = e.target.value;
      markLocalDirty();
    });
    document.getElementById("bizFooter").addEventListener("input", (e) => {
      biz.footerDescription = e.target.value;
      markLocalDirty();
    });
  }

  function renderSettingsTab() {
    editorMain.innerHTML = `
      <div class="section-heading">
        <h2>Admin Login Settings</h2>
      </div>
      <div class="card" style="max-width:520px;">
        <h3 style="margin-top:0;margin-bottom:14px;">Update Username & Password</h3>
        <form id="credsForm">
          <div class="field">
            <label for="curPass">Current Password *</label>
            <div class="password-input-wrap">
              <input type="password" id="curPass" required />
              ${passwordToggleButtonHtml("toggleCurPass")}
            </div>
          </div>
          <div class="field">
            <label for="newUser">New Username *</label>
            <input type="text" id="newUser" value="${escapeHtml(state.username)}" required />
          </div>
          <div class="field">
            <label for="newPass">New Password (min 6 chars) *</label>
            <div class="password-input-wrap">
              <input type="password" id="newPass" required minlength="6" />
              ${passwordToggleButtonHtml("toggleNewPass")}
            </div>
          </div>
          <p id="credsMsg" class="error-msg"></p>
          <button type="submit" class="btn btn-primary">Update Admin Credentials</button>
        </form>
      </div>
    `;

    bindPasswordToggle(
      document.getElementById("toggleCurPass"),
      document.getElementById("curPass")
    );
    bindPasswordToggle(
      document.getElementById("toggleNewPass"),
      document.getElementById("newPass")
    );

    document.getElementById("credsForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const submitBtn = form.querySelector('button[type="submit"]');
      const msgEl = document.getElementById("credsMsg");
      msgEl.textContent = "";
      await withButtonLoading(submitBtn, "Updating...", async () => {
        try {
          const res = await apiJson("/api/auth", {
            method: "POST",
            body: JSON.stringify({
              action: "update-credentials",
              currentPassword: document.getElementById("curPass").value,
              username: document.getElementById("newUser").value.trim(),
              password: document.getElementById("newPass").value,
            }),
          });
          state.username = res.username;
          signedInUser.textContent = res.username;
          document.getElementById("curPass").value = "";
          document.getElementById("newPass").value = "";
          showToast("Admin username & password updated!");
        } catch (err) {
          msgEl.textContent = err.message;
        }
      });
    });
  }

  checkAuthAndLoad();
})();
