// --- Host / Base-Path Compatibility (Vercel root `/` & GitHub Pages `/PawGram/`) ---
function getSiteBase() {
  if (
    typeof window !== "undefined" &&
    typeof window.__PAWGRAM_BASE__ === "string" &&
    window.__PAWGRAM_BASE__.trim()
  ) {
    const raw = window.__PAWGRAM_BASE__.trim();
    return raw.endsWith("/") ? raw : `${raw}/`;
  }
  return "/";
}

const SITE_BASE = getSiteBase();

function appHref(routePath = "/") {
  const clean = String(routePath || "/").replace(/^\/+/, "");
  if (SITE_BASE !== "/" && clean.startsWith(SITE_BASE.slice(1))) {
    return `/${clean}`;
  }
  return clean ? `${SITE_BASE}${clean}` : SITE_BASE;
}

function assetHref(relPath) {
  const clean = String(relPath || "").replace(/^\/+/, "");
  if (SITE_BASE !== "/" && clean.startsWith(SITE_BASE.slice(1))) {
    return `/${clean}`;
  }
  return `${SITE_BASE}${clean}`;
}

function isStaticGitHubPagesHost() {
  if (typeof window === "undefined") return false;
  const host = (window.location.hostname || "").toLowerCase();
  return host === "github.io" || host.endsWith(".github.io") || getSiteBase() !== "/";
}

// --- Application State & Data ---
function faIcon(iconClass, extraClass = "", extraStyle = "") {
  const cls = extraClass ? `${iconClass} ${extraClass}` : iconClass;
  const styleAttr = extraStyle ? ` style="${extraStyle}"` : "";
  return `<i class="${cls}" aria-hidden="true"${styleAttr}></i>`;
}

const navItems = [
  { id: "home", path: "/", icon: "fa-solid fa-house", label: "Home" },
  { id: "features", path: "/features", icon: "fa-solid fa-star", label: "Features" },
  { id: "wiki", path: "/wiki", icon: "fa-solid fa-book-open", label: "Wiki" },
  { id: "download", path: "/download", icon: "fa-solid fa-download", label: "Download" },
];

function renderReleaseTracksSection(compact = false) {
  return `
    <div class="tracks-grid">
      <article class="track-card fade-up">
        <div class="track-head">
          <div class="track-title-row">
            <h3>${faIcon("fa-solid fa-paw")} Unclone</h3>
          </div>
          <div class="track-tags">
            <span class="track-tag track-tag-accent">com.instagram.android</span>
            <span class="track-tag">Replaces Stock</span>
          </div>
        </div>
        <ul class="track-list">
          <li>${faIcon("fa-solid fa-circle-check")}<span>AMOLED dark theme, ad removal, and snooze warning removal</span></li>
          <li>${faIcon("fa-solid fa-circle-check")}<span>Unlocked Developer Options and bundled MobileConfig overrides</span></li>
          <li>${faIcon("fa-solid fa-circle-check")}<span>Built-in PawGram menu (config backup, mapping tools, crash logs, build info)</span></li>
          <li>${faIcon("fa-solid fa-circle-check")}<span>Split APKs for <code>arm64-v8a</code> and <code>armeabi-v7a</code> (Android 9.0+)</span></li>
        </ul>
        ${
          compact
            ? `<div class="track-actions">
                <button type="button" class="btn btn-primary" data-scroll-to="downloadNotice">${faIcon("fa-solid fa-arrow-up")} View Releases Above</button>
                <a href="${appHref("/wiki/guides/config-guide")}" class="btn btn-secondary">${faIcon("fa-solid fa-file-lines")} Config Guide</a>
              </div>`
            : `<div class="ci-changelog-mount" data-ci-changelog="preview">
                <p class="notice-loading">Loading recent releases...</p>
              </div>
              <div class="track-actions">
                <a href="${appHref("/download")}" class="btn btn-primary">${faIcon("fa-solid fa-download")} Download Releases</a>
                <a href="${appHref("/wiki/guides/config-guide")}" class="btn btn-secondary">${faIcon("fa-solid fa-file-lines")} Config Guide</a>
              </div>`
        }
      </article>

      <article class="track-card track-card-featured fade-up">
        <div class="track-head">
          <div class="track-title-row">
            <h3>${faIcon("fa-solid fa-copy")} Clone</h3>
          </div>
          <div class="track-tags">
            <span class="track-tag track-tag-accent">paw.instagram.android</span>
            <span class="track-tag">Side-by-Side</span>
          </div>
        </div>
        <ul class="track-list">
          <li>${faIcon("fa-solid fa-circle-check")}<span>Installs alongside stock Instagram or Unclone</span></li>
          <li>${faIcon("fa-solid fa-circle-check")}<span>Launcher label <strong>PawGram</strong> with custom adaptive icon</span></li>
          <li>${faIcon("fa-solid fa-circle-check")}<span>Isolated login sessions, cache, and MobileConfig storage</span></li>
          <li>${faIcon("fa-solid fa-circle-check")}<span>Same core patches for <code>arm64-v8a</code> and <code>armeabi-v7a</code></span></li>
        </ul>
        ${
          compact
            ? `<div class="track-actions">
                <button type="button" class="btn btn-primary" data-scroll-to="downloadNotice">${faIcon("fa-solid fa-arrow-up")} View Releases Above</button>
                <a href="${appHref("/wiki/comparison/matrix")}" class="btn btn-secondary">${faIcon("fa-solid fa-arrows-left-right")} Compare</a>
              </div>`
            : `<div class="track-actions">
                <a href="${appHref("/download")}" class="btn btn-primary">${faIcon("fa-solid fa-download")} Download Clone</a>
                <a href="${appHref("/wiki/comparison/matrix")}" class="btn btn-secondary">${faIcon("fa-solid fa-arrows-left-right")} Compare Variants</a>
              </div>`
        }
      </article>
    </div>
  `;
}

const pages = {
  home: `
        <header class="hero fade-up">
            <h1>Clean Instagram for Android.<br><span>Built-in Tools</span> &amp; AMOLED.</h1>
            <div class="btn-group">
                <a href="${appHref("/download")}" class="btn btn-primary">${faIcon("fa-solid fa-download")} Download Builds</a>
                <a href="${appHref("/features")}" class="btn btn-secondary">${faIcon("fa-solid fa-sliders")} View Features</a>
            </div>
        </header>
        <section class="features previews-section" id="previews">
            <h2 class="section-title fade-up">Previews</h2>
            <div class="previews-strip fade-up">
                <button type="button" class="preview-thumb" data-lightbox-src="${assetHref("preview1.png")}" data-lightbox-alt="PawGram Home Feed" aria-label="View PawGram Home Feed screenshot">
                    <img src="${assetHref("preview1.png")}" alt="PawGram Home Feed" loading="lazy" width="1080" height="2408" />
                </button>
                <button type="button" class="preview-thumb" data-lightbox-src="${assetHref("preview2.png")}" data-lightbox-alt="PawGram Developer Options" aria-label="View PawGram Developer Options screenshot">
                    <img src="${assetHref("preview2.png")}" alt="PawGram Developer Options" loading="lazy" width="1080" height="2408" />
                </button>
            </div>
        </section>
        <section class="features" id="release-tracks">
            <h2 class="section-title fade-up">Package Variants</h2>
            ${renderReleaseTracksSection(false)}
        </section>
        <section class="community fade-up">
            <h2>Community &amp; PawDownloader</h2>
            <div class="btn-group">
                <a href="https://t.me/pawgramapp" target="_blank" rel="noopener" class="btn btn-primary">${faIcon("fa-brands fa-telegram")} Join @pawgramapp</a>
                <a href="https://t.me/PawDownloaderRobot" target="_blank" rel="noopener" class="btn btn-secondary">${faIcon("fa-brands fa-telegram")} PawDownloader (@PawDownloaderRobot)</a>
                <a href="https://github.com/pawjects/PawGram" target="_blank" rel="noopener" class="btn btn-secondary">${faIcon("fa-brands fa-github")} GitHub</a>
            </div>
        </section>
    `,
  features: `
        <header class="hero fade-up">
            <h1>Features</h1>
        </header>
        <section class="features">
            <h2 class="section-title fade-up">Core Capabilities</h2>
            <div class="grid">
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-solid fa-moon")}</div>
                    <h3>AMOLED Theme</h3>
                    <p>Forces Instagram dark mode surfaces to pure black for OLED displays.</p>
                </div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-solid fa-ban")}</div>
                    <h3>Ad Removal</h3>
                    <p>Stops Instagram's ad pod flow directly at the client level without VPNs or root.</p>
                </div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-solid fa-bell-slash")}</div>
                    <h3>No Snooze Warning</h3>
                    <p>Removes the alpha &ldquo;build expired&rdquo; snooze prompt.</p>
                </div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-solid fa-terminal")}</div>
                    <h3>Developer Options</h3>
                    <p>Unlocks internal employee options and writes the bundled MobileConfig overrides file.</p>
                </div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-solid fa-sliders")}</div>
                    <h3>PawGram Menu</h3>
                    <p>Long-press the Home tab for Developer options, Config File Settings, Crash logs, Build info, diagnostics export, and About.</p>
                </div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-brands fa-android")}</div>
                    <h3>Unclone &amp; Clone Builds</h3>
                    <p>Ships for Android 9.0+ (<code>arm64-v8a</code> and <code>armeabi-v7a</code>) as Unclone (<code>com.instagram.android</code>) or side-by-side Clone (<code>paw.instagram.android</code>).</p>
                </div>
            </div>
        </section>
        <section class="community fade-up">
            <h2>Downloads &amp; Source</h2>
            <div class="btn-group">
                <a href="${appHref("/download")}" class="btn btn-primary">${faIcon("fa-solid fa-download")} Open Download Hub</a>
                <a href="https://github.com/pawjects/PawGram" target="_blank" rel="noopener" class="btn btn-secondary">${faIcon("fa-brands fa-github")} View Source</a>
            </div>
        </section>
    `,
  get wiki() {
    return renderWikiHub();
  },
  download: `
        <section class="download-top-section" aria-label="GitHub Releases">
            <div class="dl-page-head fade-up">
                <div class="dl-page-title-group">
                    <h1>Download PawGram</h1>
                </div>
                <a href="https://github.com/pawjects/PawGram/releases" target="_blank" rel="noopener" class="btn btn-secondary">${faIcon("fa-brands fa-github")} All Releases</a>
            </div>
            <div id="downloadNotice" aria-live="polite">
                <div class="dl-releases-stack">
                    <div class="dl-release-card dl-release-card-latest" aria-busy="true">
                        <div class="dl-release-head">
                            <div class="dl-release-title-row">
                                <span class="dl-skeleton-bar dl-skeleton-title"></span>
                                <span class="dl-skeleton-bar dl-skeleton-pill"></span>
                            </div>
                            <span class="dl-skeleton-bar dl-skeleton-pill"></span>
                        </div>
                        <div class="dl-release-body dl-skeleton-body">
                            <span class="dl-skeleton-bar dl-skeleton-line-short"></span>
                            <span class="dl-skeleton-bar dl-skeleton-line"></span>
                            <span class="dl-skeleton-bar dl-skeleton-line"></span>
                            <span class="dl-skeleton-bar dl-skeleton-line-short"></span>
                        </div>
                        <div class="dl-release-actions">
                            <span class="dl-skeleton-bar dl-skeleton-btn"></span>
                            <span class="dl-skeleton-bar dl-skeleton-btn"></span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <section class="features">
            <h2 class="section-title fade-up">Package Variants</h2>
            ${renderReleaseTracksSection(true)}
        </section>
        <section class="features">
            <h2 class="section-title fade-up">Archive &amp; Community</h2>
            <div class="grid">
                <div class="version-history-container fade-up" id="versionHistory"></div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-brands fa-telegram")}</div>
                    <h3>Telegram Channel (@pawgramapp)</h3>
                    <p>Release announcements, config presets, and support.</p>
                    <div class="btn-group">
                        <a href="https://t.me/pawgramapp" target="_blank" rel="noopener" class="btn btn-secondary">${faIcon("fa-brands fa-telegram")} Open @pawgramapp</a>
                    </div>
                </div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-brands fa-telegram")}</div>
                    <h3>PawDownloader (@PawDownloaderRobot)</h3>
                    <p>Companion Telegram bot for saving Instagram media.</p>
                    <div class="btn-group">
                        <a href="https://t.me/PawDownloaderRobot" target="_blank" rel="noopener" class="btn btn-secondary">${faIcon("fa-brands fa-telegram")} Open @PawDownloaderRobot</a>
                    </div>
                </div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-brands fa-github")}</div>
                    <h3>GitHub Repository</h3>
                    <p>Unified source for patches, extensions, website, and automated release workflow.</p>
                    <div class="btn-group">
                        <a href="https://github.com/pawjects/PawGram" target="_blank" rel="noopener" class="btn btn-secondary">${faIcon("fa-solid fa-terminal")} View Repository</a>
                    </div>
                </div>
            </div>
        </section>
        <section class="community fade-up">
            <h2>Before you install</h2>
            <p>Requires <strong>Android 9.0+</strong> (<code>minSdkVersion 28</code>). Back up your custom <code>mc_overrides.json</code> first. Unified CI releases (such as <code>pawgram-ci-v1.0.0</code> onward) are signed with the dedicated PawGram certificate (<code>SHA-256: bf717ea6646025e2941ae8f214fa0e308291d4679f01ed4d575c1f6da7fa6ae3</code>) &mdash; if you are upgrading from <code>v8.0</code> or an older build signed with a different key, uninstall it once before installing. Later releases update in place.</p>
            <div class="btn-group">
                <a href="${appHref("/wiki/guides/config-guide")}" class="btn btn-primary">${faIcon("fa-solid fa-file-lines")} Config Apply Guide</a>
                <a href="${appHref("/features")}" class="btn btn-secondary">${faIcon("fa-solid fa-sliders")} Review Features</a>
            </div>
        </section>
    `,
};

// --- UI Components Generation ---
function renderNav(activeId) {
  const desktopLinks = navItems
    .map((item) => {
      const isActive = item.id === activeId;
      return `
        <a href="${appHref(item.path)}" class="nav-link${isActive ? " active" : ""}"${isActive ? ' aria-current="page"' : ""}>
            ${item.label}
        </a>`;
    })
    .join("");

  const mobileLinks = navItems
    .map((item) => {
      const isActive = item.id === activeId;
      return `
        <a href="${appHref(item.path)}" class="nav-link${isActive ? " active" : ""}"${isActive ? ' aria-current="page"' : ""}>
            ${faIcon(item.icon)}
            <span>${item.label}</span>
        </a>`;
    })
    .join("");

  return `
    <header class="top-nav">
        <div class="top-nav-inner">
            <a class="logo" href="${appHref("/")}" aria-label="PawGram Home">
                <img src="${assetHref("pawgram-icon.png")}" alt="PawGram" class="logo-icon" width="30" height="30" />
                <span>PawGram</span>
            </a>
            <nav class="nav-links" aria-label="Primary navigation">
                ${desktopLinks}
            </nav>
            <button
                type="button"
                class="nav-toggle"
                id="navToggle"
                aria-label="Open navigation menu"
                aria-expanded="false"
                aria-controls="mobileDrawer"
            >
                ${faIcon("fa-solid fa-bars")}
            </button>
        </div>
    </header>
    <div class="mobile-drawer-backdrop" id="mobileDrawerBackdrop" aria-hidden="true"></div>
    <aside class="mobile-drawer" id="mobileDrawer" aria-label="Mobile navigation" aria-hidden="true">
        <div class="mobile-drawer-head">
            <span class="mobile-drawer-title">Menu</span>
            <button type="button" class="mobile-drawer-close" id="mobileDrawerClose" aria-label="Close navigation menu">
                ${faIcon("fa-solid fa-xmark")}
            </button>
        </div>
        <nav class="mobile-drawer-nav">
            ${mobileLinks}
        </nav>
    </aside>
    `;
}

function renderFooter() {
  return `
    <footer class="fade-up">
        <div class="footer-copy">
            <p>Maintained by <a href="https://pawjects.github.io/" target="_blank" rel="noopener">pawjects</a>.</p>
            <p>© 2026 pawjects. PawGram is an independent community project and is not affiliated with Instagram or Meta Platforms, Inc.</p>
            <p class="footer-credits">Credits: <a href="https://github.com/mamiiblt/instafel" target="_blank" rel="noopener">Instafel</a></p>
        </div>
    </footer>
    `;
}

// --- Data Fetching Logic (Retained from original) ---
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function parseVersionScore(version) {
  const match = String(version || "").match(/(\d+(?:\.\d+)*)/);
  if (!match) return null;
  return match[1].split(".").map((n) => parseInt(n, 10));
}

function isPreRelease(version) {
  return /-(alpha|beta|rc)\b/i.test(String(version || ""));
}

function compareReleasesDesc(a, b) {
  if (Boolean(a.latest) !== Boolean(b.latest)) {
    return a.latest ? -1 : 1;
  }
  const partsA = parseVersionScore(a.version);
  const partsB = parseVersionScore(b.version);
  if (partsA && partsB) {
    const len = Math.max(partsA.length, partsB.length);
    for (let i = 0; i < len; i++) {
      const diff = (partsB[i] || 0) - (partsA[i] || 0);
      if (diff !== 0) return diff;
    }
    const preA = isPreRelease(a.version);
    const preB = isPreRelease(b.version);
    if (preA !== preB) return preA ? 1 : -1;
  }
  return 0;
}

const CONSTANT_RELEASE_META = Object.freeze({
  title: "Archived Release",
  architecture: "armv7a + armv8a",
  changelogs: Object.freeze([
    "Ads Removed",
    "Clone Package Build",
    "Config Folder Unlocked",
    "Developer Options Enabled",
    "Build Expired Popup Removed",
  ]),
});

function inferArchitecture(downloads) {
  if (!downloads || typeof downloads !== "object" || Array.isArray(downloads)) {
    return CONSTANT_RELEASE_META.architecture;
  }
  const keys = Object.keys(downloads).map((k) => k.toLowerCase());
  const hasV7a = keys.includes("v7a") || keys.includes("armv7a");
  const hasV8a = keys.includes("v8a") || keys.includes("armv8a");
  if (hasV7a && hasV8a) return "armv7a + armv8a";
  if (hasV7a) return "armv7a";
  if (hasV8a) return "armv8a";
  return CONSTANT_RELEASE_META.architecture;
}

function normalizeReleases(data) {
  const jsonDefaults =
    data && typeof data === "object" && !Array.isArray(data) && data.defaults
      ? data.defaults
      : {};

  let list = [];
  if (Array.isArray(data)) {
    list = data;
  } else if (Array.isArray(data?.releases)) {
    list = data.releases;
  } else if (data && typeof data === "object" && data.version) {
    list = [data];
  }

  return list
    .filter((item) => item && typeof item === "object")
    .map((item) => ({
      ...CONSTANT_RELEASE_META,
      ...jsonDefaults,
      ...item,
      architecture:
        item.architecture ||
        jsonDefaults.architecture ||
        inferArchitecture(item.downloads),
      base: item.base || item.versionCode || "",
      changelogs: CONSTANT_RELEASE_META.changelogs,
    }))
    .sort(compareReleasesDesc);
}

function getDownloadEntries(downloads) {
  if (!downloads) return [];
  if (Array.isArray(downloads)) {
    return downloads
      .map((item, idx) =>
        typeof item === "string"
          ? { label: `Download ${idx + 1}`, url: item, file: "" }
          : {
              label: item.label || `Download ${idx + 1}`,
              url: item.url,
              file: item.file || item.filename || "",
            },
      )
      .filter((item) => item && item.url);
  }
  if (typeof downloads === "object") {
    return Object.entries(downloads)
      .filter(([, value]) =>
        typeof value === "string" ? Boolean(value) : Boolean(value && value.url),
      )
      .map(([key, value]) =>
        typeof value === "string"
          ? { label: key, url: value, file: "" }
          : {
              label: value.label || key,
              url: value.url,
              file: value.file || value.filename || "",
            },
      );
  }
  return [];
}

function renderLatestReleaseCard(release) {
  const changelogs = Array.isArray(release.changelogs)
    ? release.changelogs
    : [];
  const downloads = getDownloadEntries(release.downloads);
  const releaseDate = release.date || release.releaseDate;

  return `
            <div class="notice-head">
                <div class="notice-head-top">
                    <h3>PawGram ${escapeHtml(release.version || "")}</h3>
                    <span class="release-badge release-badge-latest">${faIcon("fa-solid fa-star")} Latest Release</span>
                </div>
                ${release.title ? `<p>${escapeHtml(release.title)}</p>` : ""}
                ${releaseDate ? `<span class="release-date">${faIcon("fa-solid fa-calendar")} ${escapeHtml(releaseDate)}</span>` : ""}
            </div>
            ${
              release.base
                ? `<div class="notice-chip">
                <span>Base: ${escapeHtml(release.base)}</span>
            </div>`
                : ""
            }
            ${release.architecture ? `<p class="notice-arch">Architecture: ${escapeHtml(release.architecture)}</p>` : ""}
            ${
              changelogs.length
                ? `<h4>Changelogs:</h4>
            <ul class="notice-changelogs">
                ${changelogs.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>`
                : ""
            }
            ${
              downloads.length
                ? `<div class="notice-actions">
                ${downloads
                  .map(
                    (dl) =>
                      `<a class="btn btn-primary" href="${escapeHtml(dl.url)}" target="_blank" rel="noopener"${dl.file ? ` title="${escapeHtml(dl.file)}"` : ""}>${faIcon("fa-solid fa-arrow-up-right-from-square")} <span class="download-btn-text"><span>${escapeHtml(dl.label)}</span>${dl.file ? `<small class="download-btn-file">${escapeHtml(dl.file)}</small>` : ""}</span></a>`,
                  )
                  .join("")}
            </div>`
                : ""
            }
        `;
}

function renderOlderReleaseItem(release) {
  const changelogs = Array.isArray(release.changelogs)
    ? release.changelogs
    : [];
  const downloads = getDownloadEntries(release.downloads);
  const releaseDate = release.date || release.releaseDate;

  return `
            <article class="card version-item">
                <div class="version-item-header">
                    <div class="version-item-title-group">
                        <div class="version-item-top">
                            <h3>PawGram ${escapeHtml(release.version || "")}</h3>
                            <span class="release-badge">Archived</span>
                        </div>
                        ${release.title ? `<p class="version-item-subtitle">${escapeHtml(release.title)}</p>` : ""}
                    </div>
                    <div class="version-item-meta">
                        ${release.base ? `<span class="version-meta-chip">${faIcon("fa-solid fa-layer-group")} Base: ${escapeHtml(release.base)}</span>` : ""}
                        ${release.architecture ? `<span class="version-meta-chip">${faIcon("fa-solid fa-microchip")} ${escapeHtml(release.architecture)}</span>` : ""}
                        ${releaseDate ? `<span class="version-meta-chip">${faIcon("fa-solid fa-calendar")} ${escapeHtml(releaseDate)}</span>` : ""}
                    </div>
                </div>
                ${
                  changelogs.length
                    ? `<details class="version-changelog-details">
                    <summary>${faIcon("fa-solid fa-list-ul")} Changelog (${changelogs.length} ${changelogs.length === 1 ? "item" : "items"})</summary>
                    <ul class="version-changelog-list">
                        ${changelogs.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                    </ul>
                </details>`
                    : ""
                }
                ${
                  downloads.length
                    ? `<div class="version-item-actions">
                    ${downloads
                      .map(
                        (dl) =>
                          `<a class="btn btn-secondary" href="${escapeHtml(dl.url)}" target="_blank" rel="noopener"${dl.file ? ` title="${escapeHtml(dl.file)}"` : ""}>${faIcon("fa-solid fa-download")} <span class="download-btn-text"><span>${escapeHtml(dl.label)}</span>${dl.file ? `<small class="download-btn-file">${escapeHtml(dl.file)}</small>` : ""}</span></a>`,
                      )
                      .join("")}
                </div>`
                    : ""
                }
            </article>
        `;
}

const OLDER_VERSIONS_INITIAL_LIMIT = 5;
const OLDER_VERSIONS_STEP = 10;

let versionHistoryState = {
  releases: [],
  query: "",
  visibleLimit: OLDER_VERSIONS_INITIAL_LIMIT,
};

function getFilteredOlderReleases() {
  const q = versionHistoryState.query.trim().toLowerCase();
  if (!q) return versionHistoryState.releases;
  return versionHistoryState.releases.filter((release) => {
    const downloadText = getDownloadEntries(release.downloads)
      .map((dl) => `${dl.label} ${dl.file}`)
      .join(" ");
    const haystack = [
      release.version,
      release.title,
      release.base,
      release.architecture,
      release.date || release.releaseDate,
      downloadText,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

function renderVersionHistoryListMarkup() {
  const filtered = getFilteredOlderReleases();
  const isSearching = Boolean(versionHistoryState.query.trim());
  const visible = isSearching
    ? filtered
    : filtered.slice(0, versionHistoryState.visibleLimit);

  if (!filtered.length) {
    return `
        <div class="card version-history-empty">
            <p>No archived releases match "${escapeHtml(versionHistoryState.query.trim())}".</p>
        </div>
    `;
  }

  const remaining = filtered.length - visible.length;
  const controlsHtml =
    !isSearching && filtered.length > OLDER_VERSIONS_INITIAL_LIMIT
      ? `<div class="version-history-controls">
            ${
              remaining > 0
                ? `<button type="button" class="btn btn-secondary" id="showMoreVersionsBtn">
                    ${faIcon("fa-solid fa-chevron-down")} Show ${Math.min(remaining, OLDER_VERSIONS_STEP)} More (${remaining} remaining)
                </button>
                <button type="button" class="btn btn-secondary" id="showAllVersionsBtn">
                    ${faIcon("fa-solid fa-layer-group")} Show All (${filtered.length})
                </button>`
                : `<button type="button" class="btn btn-secondary" id="collapseVersionsBtn">
                    ${faIcon("fa-solid fa-chevron-up")} Show Less
                </button>`
            }
        </div>`
      : "";

  return `
        <div class="version-history-list">
            ${visible.map((release) => renderOlderReleaseItem(release)).join("")}
        </div>
        ${controlsHtml}
    `;
}

function bindVersionHistoryEvents() {
  const searchInput = document.getElementById("versionSearchInput");
  const listContainer = document.getElementById("versionHistoryListWrap");

  const updateList = () => {
    if (!listContainer) return;
    listContainer.innerHTML = renderVersionHistoryListMarkup();
    bindListButtons();
  };

  const bindListButtons = () => {
    const showMoreBtn = document.getElementById("showMoreVersionsBtn");
    const showAllBtn = document.getElementById("showAllVersionsBtn");
    const collapseBtn = document.getElementById("collapseVersionsBtn");

    if (showMoreBtn) {
      showMoreBtn.addEventListener("click", () => {
        versionHistoryState.visibleLimit += OLDER_VERSIONS_STEP;
        updateList();
      });
    }
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        versionHistoryState.visibleLimit = versionHistoryState.releases.length;
        updateList();
      });
    }
    if (collapseBtn) {
      collapseBtn.addEventListener("click", () => {
        versionHistoryState.visibleLimit = OLDER_VERSIONS_INITIAL_LIMIT;
        updateList();
      });
    }
  };

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      versionHistoryState.query = e.target.value;
      updateList();
    });
  }

  bindListButtons();
}

function renderVersionHistory(olderReleases) {
  versionHistoryState = {
    releases: olderReleases,
    query: "",
    visibleLimit: OLDER_VERSIONS_INITIAL_LIMIT,
  };

  const countLabel = `${olderReleases.length} ${olderReleases.length === 1 ? "release" : "releases"}`;

  if (!olderReleases.length) {
    return `
            <div class="version-history-header">
                <h3>${faIcon("fa-solid fa-clock-rotate-left")} Older Versions</h3>
                <span class="version-count-pill">${escapeHtml(countLabel)}</span>
            </div>
            <div class="card version-history-empty">
                <p>No older versions are archived yet.</p>
            </div>
        `;
  }

  const searchBarHtml =
    olderReleases.length > 3
      ? `<div class="version-history-search">
            ${faIcon("fa-solid fa-magnifying-glass")}
            <input
              type="search"
              id="versionSearchInput"
              placeholder="Filter older versions by version or base (e.g. v24, 440)..."
              aria-label="Filter older versions"
            />
        </div>`
      : "";

  return `
        <div class="version-history-header">
            <h3>${faIcon("fa-solid fa-clock-rotate-left")} Older Versions</h3>
            <span class="version-count-pill">${escapeHtml(countLabel)}</span>
        </div>
        ${searchBarHtml}
        <div id="versionHistoryListWrap">
            ${renderVersionHistoryListMarkup()}
        </div>
    `;
}

// --- Live GitHub Releases ---
const RELEASES_PROXY_URL = assetHref("api/releases");
const GITHUB_RELEASES_API_URL =
  "https://api.github.com/repos/pawjects/PawGram/releases?per_page=15";
const GITHUB_RELEASES_FALLBACK_PAGE =
  "https://github.com/pawjects/PawGram/releases";
const GITHUB_RELEASES_CACHE_KEY = "pawgram_gh_releases_v4";
const GITHUB_RELEASES_CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

let ciReleasesInFlight = null;

function isSafeHttpsUrl(url) {
  return typeof url === "string" && /^https:\/\//i.test(url.trim());
}

function formatFileSizeMb(bytes) {
  const num = Number(bytes);
  if (!Number.isFinite(num) || num <= 0) return "";
  const mb = num / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function formatPublishedDate(isoString) {
  if (!isoString) return "";
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) return String(isoString);
  try {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(parsed);
  } catch {
    return parsed.toISOString().slice(0, 10);
  }
}

function parseBaseVersionFromBody(body) {
  const trimmed = String(body || "").trim();
  if (!trimmed) return "";
  const versionMatch = trimmed.match(/\d+(?:\.\d+)+/);
  if (versionMatch) return versionMatch[0];
  const firstLine = trimmed
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find(Boolean);
  return firstLine || "";
}

function extractInternalBuildVersion(filename) {
  if (!filename) return "";
  const suffixMatch = String(filename).match(
    /_(v\d+\.\d+(?:\.\d+)*(?:-[a-z0-9.]+)?)(?=\.apk$)/i,
  );
  if (suffixMatch) return suffixMatch[1];
  const genericMatch = String(filename).match(
    /(v\d+\.\d+\.\d+(?:-[a-z0-9.]+)?)/i,
  );
  return genericMatch ? genericMatch[1] : "";
}

function mapGitHubReleaseAssets(rawAssets) {
  const assets = Array.isArray(rawAssets) ? rawAssets : [];
  let arm64Unclone = null;
  let arm64Clone = null;
  let arm32Unclone = null;
  let arm32Clone = null;
  let checksums = null;
  const others = [];

  for (const asset of assets) {
    if (!asset || typeof asset !== "object") continue;
    const name = String(asset.name || "").trim();
    const url = String(asset.browser_download_url || "").trim();
    if (!isSafeHttpsUrl(url)) continue;

    if (/^sha256sums\.txt$/i.test(name)) {
      checksums = {
        name,
        url,
        sizeBytes: Number(asset.size) || 0,
        sizeFormatted: formatFileSizeMb(asset.size),
        arch: "checksums",
        variant: "checksums",
        shortLabel: "SHA256SUMS.txt",
      };
      continue;
    }

    if (!name.toLowerCase().endsWith(".apk")) continue;

    const isClone = /(?:^|[-_.])clone(?:[-_.]|$)/i.test(name);
    const isArm64 = /(?:arm64[-_]?v8a|armv8a|\bv8a\b)/i.test(name);
    const isArm32 = /(?:armeabi[-_]?v7a|armabi[-_]?v7a|armv7a|\bv7a\b)/i.test(
      name,
    );

    const entry = {
      name,
      url,
      sizeBytes: Number(asset.size) || 0,
      sizeFormatted: formatFileSizeMb(asset.size),
      buildVersion: extractInternalBuildVersion(name),
      variant: isClone ? "clone" : "unclone",
    };

    if (isArm64 && !isClone && !arm64Unclone) {
      arm64Unclone = {
        ...entry,
        arch: "arm64-v8a",
        shortLabel: "arm64-v8a",
      };
    } else if (isArm64 && isClone && !arm64Clone) {
      arm64Clone = {
        ...entry,
        arch: "arm64-v8a",
        shortLabel: "arm64-v8a Clone",
      };
    } else if (isArm32 && !isClone && !arm32Unclone) {
      arm32Unclone = {
        ...entry,
        arch: "armeabi-v7a",
        shortLabel: "armeabi-v7a",
      };
    } else if (isArm32 && isClone && !arm32Clone) {
      arm32Clone = {
        ...entry,
        arch: "armeabi-v7a",
        shortLabel: "armeabi-v7a Clone",
      };
    } else {
      others.push({
        ...entry,
        arch: "apk",
        shortLabel: name,
      });
    }
  }

  const all = [
    arm64Unclone,
    arm64Clone,
    arm32Unclone,
    arm32Clone,
    ...others,
    checksums,
  ].filter(Boolean);
  const internalVersion =
    (arm64Unclone && arm64Unclone.buildVersion) ||
    (arm32Unclone && arm32Unclone.buildVersion) ||
    (arm64Clone && arm64Clone.buildVersion) ||
    (arm32Clone && arm32Clone.buildVersion) ||
    (others[0] && others[0].buildVersion) ||
    "";

  return {
    arm64: arm64Unclone,
    arm64Clone,
    arm32: arm32Unclone,
    arm32Clone,
    checksums,
    others,
    all,
    internalVersion,
  };
}

function parseGitHubRelease(raw) {
  if (!raw || typeof raw !== "object") return null;
  const tagName = String(raw.tag_name || "").trim();
  if (!tagName) return null;
  const body = String(raw.body || "").trim();
  const baseVersion = parseBaseVersionFromBody(body);
  const mapped = mapGitHubReleaseAssets(raw.assets);
  const htmlUrl = isSafeHttpsUrl(raw.html_url)
    ? raw.html_url
    : GITHUB_RELEASES_FALLBACK_PAGE;

  return {
    tagName,
    name: String(raw.name || tagName).trim(),
    body,
    baseVersion,
    publishedAt: String(raw.published_at || raw.created_at || "").trim(),
    htmlUrl,
    prerelease: Boolean(raw.prerelease),
    internalVersion: mapped.internalVersion,
    arm64: mapped.arm64,
    arm64Clone: mapped.arm64Clone,
    arm32: mapped.arm32,
    arm32Clone: mapped.arm32Clone,
    checksums: mapped.checksums,
    assets: mapped.all,
  };
}

function resolveReleaseBaseVersions(releases) {
  const list = Array.isArray(releases) ? releases : [];
  return list.map((rel, idx) => {
    if (rel.baseVersion) return rel;
    const inherited = list
      .slice(idx + 1)
      .find((older) => Boolean(older && older.baseVersion));
    return {
      ...rel,
      baseVersion: inherited ? inherited.baseVersion : "",
    };
  });
}

function readCachedCiReleases(allowExpired = false) {
  try {
    const raw = window.localStorage.getItem(GITHUB_RELEASES_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      !Array.isArray(parsed.data) ||
      typeof parsed.timestamp !== "number"
    ) {
      return null;
    }
    const age = Date.now() - parsed.timestamp;
    if (!allowExpired && age > GITHUB_RELEASES_CACHE_TTL_MS) {
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCachedCiReleases(releases) {
  try {
    window.localStorage.setItem(
      GITHUB_RELEASES_CACHE_KEY,
      JSON.stringify({ timestamp: Date.now(), data: releases }),
    );
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

async function fetchReleasesFromEndpoint(url, headers = {}) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`Releases HTTP ${res.status}`);
  }
  const rawList = await res.json();
  if (!Array.isArray(rawList)) {
    throw new Error("Unexpected releases payload");
  }
  return resolveReleaseBaseVersions(
    rawList
      .filter((item) => item && !item.draft)
      .map(parseGitHubRelease)
      .filter(Boolean),
  );
}

async function fetchCiReleasesInternal() {
  const cached = readCachedCiReleases(false);
  if (cached && cached.length > 0) {
    return { releases: cached, source: "cache" };
  }

  if (!isStaticGitHubPagesHost()) {
    try {
      const proxyReleases = await fetchReleasesFromEndpoint(RELEASES_PROXY_URL, {
        Accept: "application/json",
      });
      if (proxyReleases.length > 0) {
        writeCachedCiReleases(proxyReleases);
        return { releases: proxyReleases, source: "proxy" };
      }
    } catch {
      // Fall back to direct GitHub API when running on static-only hosts
    }
  }

  try {
    const directReleases = await fetchReleasesFromEndpoint(
      GITHUB_RELEASES_API_URL,
      { Accept: "application/vnd.github+json" },
    );
    if (directReleases.length > 0) {
      writeCachedCiReleases(directReleases);
      return { releases: directReleases, source: "live" };
    }
  } catch (err) {
    const stale = readCachedCiReleases(true);
    if (stale && stale.length > 0) {
      return { releases: stale, source: "stale-cache" };
    }
    return { releases: [], source: "fallback", error: err };
  }

  const stale = readCachedCiReleases(true);
  if (stale && stale.length > 0) {
    return { releases: stale, source: "stale-cache" };
  }
  return { releases: [], source: "fallback" };
}

function fetchCiReleases() {
  const cached = readCachedCiReleases(false);
  if (cached && cached.length > 0) {
    return Promise.resolve({ releases: cached, source: "cache" });
  }
  if (!ciReleasesInFlight) {
    ciReleasesInFlight = fetchCiReleasesInternal().finally(() => {
      ciReleasesInFlight = null;
    });
  }
  return ciReleasesInFlight;
}

function renderCiReleaseRow(release, isLatest) {
  const formattedDate = formatPublishedDate(release.publishedAt);
  const assets = Array.isArray(release.assets) ? release.assets : [];

  const downloadLinks = assets.length
    ? assets
        .map((asset, idx) => {
          const isPrimary = isLatest && idx === 0;
          return `<a class="ci-dl-link${isPrimary ? " ci-dl-link-primary" : ""}" href="${escapeHtml(asset.url)}" target="_blank" rel="noopener" title="${escapeHtml(asset.name)}">${faIcon("fa-solid fa-download")}<span>${escapeHtml(asset.shortLabel || asset.arch)}</span>${asset.sizeFormatted ? `<span class="ci-dl-size">${escapeHtml(asset.sizeFormatted)}</span>` : ""}</a>`;
        })
        .join("")
    : `<a class="ci-dl-link" href="${escapeHtml(release.htmlUrl)}" target="_blank" rel="noopener">${faIcon("fa-brands fa-github")}<span>View Release</span></a>`;

  return `
    <div class="ci-release-row${isLatest ? " ci-release-row-latest" : ""}">
      <div class="ci-release-info">
        <div class="ci-release-primary">
          <a class="ci-release-tag" href="${escapeHtml(release.htmlUrl)}" target="_blank" rel="noopener">${escapeHtml(release.tagName)}</a>
          ${isLatest ? '<span class="ci-release-latest-pill">Latest</span>' : ""}
          ${release.baseVersion ? `<span class="ci-release-base">Base ${escapeHtml(release.baseVersion)}</span>` : ""}
        </div>
        ${formattedDate ? `<span class="ci-release-date">${escapeHtml(formattedDate)}</span>` : ""}
      </div>
      <div class="ci-release-downloads">
        ${downloadLinks}
      </div>
    </div>
  `;
}

function renderCiChangelogListHtml(releases, limit = 10) {
  const list = Array.isArray(releases) ? releases.slice(0, limit) : [];
  if (!list.length) {
    return `
      <div class="ci-changelog-list">
        <div class="ci-changelog-empty">
          <span>Unable to reach GitHub Releases right now. Download APKs directly on GitHub.</span>
          <a class="ci-dl-link" href="${GITHUB_RELEASES_FALLBACK_PAGE}" target="_blank" rel="noopener">${faIcon("fa-brands fa-github")}<span>GitHub Releases</span></a>
        </div>
      </div>
    `;
  }

  return `
    <div class="ci-changelog-list">
      ${list.map((rel, idx) => renderCiReleaseRow(rel, idx === 0)).join("")}
    </div>
  `;
}

function createReleaseMdTokenFactory(source) {
  let prefix = "\uE000PGRM";
  while (source.includes(prefix)) {
    prefix += "X";
  }
  const suffix = "\uE001";
  const entries = [];
  return {
    save(html) {
      const token = `${prefix}${entries.length}${suffix}`;
      entries.push(html);
      return token;
    },
    restore(text) {
      let out = text;
      for (let i = entries.length - 1; i >= 0; i -= 1) {
        const token = `${prefix}${i}${suffix}`;
        out = out.split(token).join(entries[i]);
      }
      return out;
    },
  };
}

function decodeMinimalHtmlEntities(str) {
  return String(str)
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

function sanitizeReleaseUrl(rawUrl, options = {}) {
  const allowMailto = !options.image;
  const allowHash = !options.image;
  const candidate = String(rawUrl || "").trim();
  if (!candidate) return null;
  if (/[\u0000-\u001f\u007f\s]/.test(candidate)) return null;
  if (
    candidate.startsWith("//") ||
    candidate.startsWith("/\\") ||
    candidate.startsWith("\\/")
  ) {
    return null;
  }
  if (allowHash && candidate.startsWith("#")) {
    return { href: candidate, external: false };
  }
  if (candidate.startsWith("./")) {
    return { href: candidate, external: false };
  }
  if (allowMailto && /^mailto:/i.test(candidate)) {
    if (/^mailto:$/i.test(candidate)) return null;
    return { href: candidate, external: false };
  }
  if (/^https?:\/\//i.test(candidate)) {
    try {
      const parsed = new URL(candidate);
      if (
        (parsed.protocol === "http:" || parsed.protocol === "https:") &&
        parsed.hostname
      ) {
        return { href: candidate, external: true };
      }
    } catch {
      return null;
    }
  }
  return null;
}

function parseReleaseInlineCodeSpans(rawText, tokens) {
  let out = "";
  let i = 0;
  while (i < rawText.length) {
    if (rawText[i] !== "`") {
      out += rawText[i];
      i += 1;
      continue;
    }
    let tickCount = 0;
    while (i + tickCount < rawText.length && rawText[i + tickCount] === "`") {
      tickCount += 1;
    }
    const fence = rawText.slice(i, i + tickCount);
    let searchFrom = i + tickCount;
    let closeIdx = -1;
    while (searchFrom < rawText.length) {
      const idx = rawText.indexOf(fence, searchFrom);
      if (idx === -1) break;
      const beforeChar = idx > 0 ? rawText[idx - 1] : "";
      const afterChar =
        idx + tickCount < rawText.length ? rawText[idx + tickCount] : "";
      if (beforeChar !== "`" && afterChar !== "`") {
        closeIdx = idx;
        break;
      }
      searchFrom = idx + 1;
    }
    if (closeIdx === -1) {
      out += fence;
      i += tickCount;
      continue;
    }
    let code = rawText.slice(i + tickCount, closeIdx);
    if (
      code.length >= 2 &&
      code.startsWith(" ") &&
      code.endsWith(" ") &&
      code.trim().length > 0
    ) {
      code = code.slice(1, -1);
    }
    out += tokens.save(`<code>${escapeHtml(code)}</code>`);
    i = closeIdx + tickCount;
  }
  return out;
}

function extractReleaseLinkDest(text, openParenIdx) {
  let i = openParenIdx + 1;
  while (i < text.length && (text[i] === " " || text[i] === "\t")) i += 1;
  if (i >= text.length) return null;

  // Optional angle-bracket destination: <https://...> (escaped as &lt;...&gt;)
  if (text.startsWith("&lt;", i)) {
    const endAngle = text.indexOf("&gt;", i + 4);
    if (endAngle === -1) return null;
    const rawDest = text.slice(i + 4, endAngle);
    let j = endAngle + 4;
    while (j < text.length && (text[j] === " " || text[j] === "\t")) j += 1;
    if (text.startsWith("&quot;", j) || text.startsWith("&#39;", j)) {
      const quote = text.startsWith("&quot;", j) ? "&quot;" : "&#39;";
      const endQuote = text.indexOf(quote, j + quote.length);
      if (endQuote === -1) return null;
      j = endQuote + quote.length;
      while (j < text.length && (text[j] === " " || text[j] === "\t")) j += 1;
    }
    if (text[j] !== ")") return null;
    return { url: rawDest, endIndex: j + 1 };
  }

  let depth = 0;
  let urlStart = i;
  while (i < text.length) {
    const ch = text[i];
    if (ch === "\\" && i + 1 < text.length) {
      i += 2;
      continue;
    }
    if (ch === "(") {
      depth += 1;
      i += 1;
      continue;
    }
    if (ch === ")") {
      if (depth === 0) {
        return { url: text.slice(urlStart, i), endIndex: i + 1 };
      }
      depth -= 1;
      i += 1;
      continue;
    }
    if (ch === " " || ch === "\t") {
      const rawDest = text.slice(urlStart, i);
      let j = i;
      while (j < text.length && (text[j] === " " || text[j] === "\t")) j += 1;
      if (text.startsWith("&quot;", j) || text.startsWith("&#39;", j)) {
        const quote = text.startsWith("&quot;", j) ? "&quot;" : "&#39;";
        const endQuote = text.indexOf(quote, j + quote.length);
        if (endQuote === -1) return null;
        j = endQuote + quote.length;
        while (j < text.length && (text[j] === " " || text[j] === "\t")) j += 1;
      }
      if (text[j] === ")") {
        return { url: rawDest, endIndex: j + 1 };
      }
      return null;
    }
    i += 1;
  }
  return null;
}

function findMatchingCloseBracket(text, openBracketIdx) {
  let depth = 0;
  for (let i = openBracketIdx; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === "\\" && i + 1 < text.length) {
      i += 1;
      continue;
    }
    if (ch === "[") depth += 1;
    else if (ch === "]") {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function parseReleaseLinksAndImages(escapedText, tokens) {
  let out = "";
  let i = 0;
  while (i < escapedText.length) {
    const isImage =
      escapedText[i] === "!" && escapedText[i + 1] === "[";
    const isLink = escapedText[i] === "[";
    if (!isImage && !isLink) {
      out += escapedText[i];
      i += 1;
      continue;
    }
    const openBracket = isImage ? i + 1 : i;
    const closeBracket = findMatchingCloseBracket(escapedText, openBracket);
    if (closeBracket === -1 || escapedText[closeBracket + 1] !== "(") {
      out += escapedText[i];
      i += 1;
      continue;
    }
    const dest = extractReleaseLinkDest(escapedText, closeBracket + 1);
    if (!dest) {
      out += escapedText[i];
      i += 1;
      continue;
    }
    const rawLabel = escapedText.slice(openBracket + 1, closeBracket);
    const decodedUrl = decodeMinimalHtmlEntities(dest.url).replace(
      /\\([()])/g,
      "$1",
    );
    if (isImage) {
      const safeImg = sanitizeReleaseUrl(decodedUrl, { image: true });
      if (safeImg) {
        out += tokens.save(
          `<img src="${escapeHtml(safeImg.href)}" alt="${rawLabel}" loading="lazy" />`,
        );
      } else {
        out += rawLabel;
      }
      i = dest.endIndex;
      continue;
    }
    const safeLink = sanitizeReleaseUrl(decodedUrl);
    if (safeLink) {
      const attrs = safeLink.external
        ? ' target="_blank" rel="noopener noreferrer"'
        : "";
      const openTok = tokens.save(
        `<a href="${escapeHtml(safeLink.href)}"${attrs}>`,
      );
      const closeTok = tokens.save("</a>");
      const inner = parseReleaseLinksAndImages(rawLabel, tokens);
      out += `${openTok}${inner}${closeTok}`;
    } else {
      out += parseReleaseLinksAndImages(rawLabel, tokens);
    }
    i = dest.endIndex;
  }
  return out;
}

function parseReleaseBareAutolinks(text, tokens) {
  return text.replace(
    /(^|[\s(>[;\uE000-\uE001])(https?:\/\/[^\s<\uE000\uE001]+)/g,
    (fullMatch, lead, rawCandidate) => {
      let url = rawCandidate;
      let trailing = "";
      const trailingEntities = ["&quot;", "&#39;", "&lt;", "&gt;"];
      let trimmed = true;
      while (trimmed && url.length > 0) {
        trimmed = false;
        for (const ent of trailingEntities) {
          if (url.endsWith(ent)) {
            url = url.slice(0, -ent.length);
            trailing = ent + trailing;
            trimmed = true;
            break;
          }
        }
        if (trimmed) continue;
        const last = url[url.length - 1];
        if (".,;:!?".includes(last)) {
          url = url.slice(0, -1);
          trailing = last + trailing;
          trimmed = true;
          continue;
        }
        if (last === ")") {
          const opens = (url.match(/\(/g) || []).length;
          const closes = (url.match(/\)/g) || []).length;
          if (closes > opens) {
            url = url.slice(0, -1);
            trailing = ")" + trailing;
            trimmed = true;
            continue;
          }
        }
        if (last === "]") {
          const opens = (url.match(/\[/g) || []).length;
          const closes = (url.match(/\]/g) || []).length;
          if (closes > opens) {
            url = url.slice(0, -1);
            trailing = "]" + trailing;
            trimmed = true;
          }
        }
      }
      const decoded = decodeMinimalHtmlEntities(url);
      const safe = sanitizeReleaseUrl(decoded);
      if (!safe) return fullMatch;
      const tok = tokens.save(
        `<a href="${escapeHtml(safe.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(decoded)}</a>`,
      );
      return `${lead}${tok}${trailing}`;
    },
  );
}

function isReleaseWordOrUnderscore(ch) {
  return Boolean(ch && /[A-Za-z0-9_]/.test(ch));
}

function replaceDelimitedEmphasis(text, marker, openTag, closeTag, wordSafe) {
  const len = marker.length;
  let out = "";
  let i = 0;
  while (i < text.length) {
    if (!text.startsWith(marker, i)) {
      out += text[i];
      i += 1;
      continue;
    }
    const prevCh = i > 0 ? text[i - 1] : "";
    const afterOpen = text[i + len] || "";
    if (
      !afterOpen ||
      /\s/.test(afterOpen) ||
      (wordSafe && isReleaseWordOrUnderscore(prevCh)) ||
      (len === 1 && text[i + 1] === marker)
    ) {
      out += marker;
      i += len;
      continue;
    }
    let searchFrom = i + len;
    let closeIdx = -1;
    while (searchFrom < text.length) {
      const idx = text.indexOf(marker, searchFrom);
      if (idx === -1) break;
      const beforeClose = text[idx - 1] || "";
      const afterClose = text[idx + len] || "";
      const validMarkerBoundary =
        len !== 1 || (beforeClose !== marker && afterClose !== marker);
      if (
        validMarkerBoundary &&
        beforeClose &&
        !/\s/.test(beforeClose) &&
        (!wordSafe || !isReleaseWordOrUnderscore(afterClose))
      ) {
        closeIdx = idx;
        break;
      }
      searchFrom = idx + 1;
    }
    if (closeIdx === -1) {
      out += marker;
      i += len;
      continue;
    }
    const inner = text.slice(i + len, closeIdx);
    out += `${openTag}${inner}${closeTag}`;
    i = closeIdx + len;
  }
  return out;
}

function renderReleaseInlineMarkdown(rawText) {
  const input = String(rawText || "");
  if (!input) return "";
  const tokens = createReleaseMdTokenFactory(input);

  // 1. Protect inline code spans first (escaped, untouched by emphasis/links)
  let out = parseReleaseInlineCodeSpans(input, tokens);

  // 2. Escape all remaining raw HTML before any Markdown syntax conversion
  out = escapeHtml(out);

  // 3. Links and images (strict URL scheme allowlist, tokens protect hrefs)
  out = parseReleaseLinksAndImages(out, tokens);

  // 4. Bare http:// and https:// autolinks
  out = parseReleaseBareAutolinks(out, tokens);

  // 5. Strikethrough & emphasis (underscore rules preserve APK filenames)
  out = replaceDelimitedEmphasis(out, "~~", "<del>", "</del>", false);
  out = replaceDelimitedEmphasis(out, "***", "<strong><em>", "</em></strong>", false);
  out = replaceDelimitedEmphasis(out, "___", "<strong><em>", "</em></strong>", true);
  out = replaceDelimitedEmphasis(out, "**", "<strong>", "</strong>", false);
  out = replaceDelimitedEmphasis(out, "__", "<strong>", "</strong>", true);
  out = replaceDelimitedEmphasis(out, "*", "<em>", "</em>", false);
  out = replaceDelimitedEmphasis(out, "_", "<em>", "</em>", true);

  // 6. Restore protected tokens
  return tokens.restore(out);
}

function splitGfmTableRow(line) {
  const cells = [];
  let current = "";
  let inBackticks = 0;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === "\\" && i + 1 < line.length && line[i + 1] === "|") {
      current += "|";
      i += 1;
      continue;
    }
    if (ch === "`") {
      let run = 1;
      while (i + run < line.length && line[i + run] === "`") run += 1;
      if (inBackticks === 0) inBackticks = run;
      else if (inBackticks === run) inBackticks = 0;
      current += line.slice(i, i + run);
      i += run - 1;
      continue;
    }
    if (ch === "|" && inBackticks === 0) {
      cells.push(current);
      current = "";
      continue;
    }
    current += ch;
  }
  cells.push(current);
  if (cells.length > 0 && cells[0].trim() === "" && line.trimStart().startsWith("|")) {
    cells.shift();
  }
  if (
    cells.length > 0 &&
    cells[cells.length - 1].trim() === "" &&
    /(^|[^\\])\|\s*$/.test(line)
  ) {
    cells.pop();
  }
  return cells.map((c) => c.trim());
}

function parseGfmTableAlignments(separatorLine, expectedCols) {
  if (!separatorLine || !separatorLine.includes("|")) return null;
  const cells = splitGfmTableRow(separatorLine);
  if (!cells.length || cells.length !== expectedCols) return null;
  const alignments = [];
  for (const cell of cells) {
    if (!/^:?-{1,}:?$/.test(cell)) return null;
    const left = cell.startsWith(":");
    const right = cell.endsWith(":");
    if (left && right) alignments.push("center");
    else if (right) alignments.push("right");
    else if (left) alignments.push("left");
    else alignments.push("");
  }
  return alignments;
}

function isReleaseHorizontalRule(line) {
  return /^ {0,3}(?:(\*[ \t]*){3,}|(-[ \t]*){3,}|(_[ \t]*){3,})$/.test(line);
}

function matchReleaseListItem(line) {
  const ulMatch = line.match(/^([ \t]*)([-*+])[ \t]+(.*)$/);
  const olMatch = !ulMatch ? line.match(/^([ \t]*)(\d+)[.)][ \t]+(.*)$/) : null;
  const match = ulMatch || olMatch;
  if (!match) return null;
  const indent = match[1].replace(/\t/g, "  ").length;
  const ordered = Boolean(olMatch);
  const start = ordered ? Math.max(0, parseInt(match[2], 10) || 1) : 1;
  let content = match[3];
  let task = null;
  const taskMatch = content.match(/^\[([ xX])\][ \t]+(.*)$/);
  if (taskMatch) {
    task = { checked: taskMatch[1].toLowerCase() === "x" };
    content = taskMatch[2];
  }
  return { indent, ordered, start, content, task };
}

function isReleaseBlockStart(lines, idx) {
  const line = lines[idx];
  if (!line || !line.trim()) return true;
  if (/^ {0,3}(`{3,}|~{3,})/.test(line)) return true;
  if (/^ {0,3}#{1,6}(?:[ \t]+|$)/.test(line)) return true;
  if (isReleaseHorizontalRule(line)) return true;
  if (/^ {0,3}>/.test(line)) return true;
  if (matchReleaseListItem(line)) return true;
  if (line.includes("|") && idx + 1 < lines.length) {
    const headerCells = splitGfmTableRow(line);
    if (
      headerCells.length > 0 &&
      parseGfmTableAlignments(lines[idx + 1], headerCells.length)
    ) {
      return true;
    }
  }
  return false;
}

function parseReleaseList(lines, startIdx, baseIndent) {
  const first = matchReleaseListItem(lines[startIdx]);
  const tag = first.ordered ? "ol" : "ul";
  const startAttr =
    first.ordered && first.start !== 1 ? ` start="${first.start}"` : "";
  const items = [];
  let i = startIdx;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      let nextIdx = i + 1;
      while (nextIdx < lines.length && !lines[nextIdx].trim()) nextIdx += 1;
      const nextItem =
        nextIdx < lines.length ? matchReleaseListItem(lines[nextIdx]) : null;
      if (
        nextItem &&
        nextItem.indent === baseIndent &&
        nextItem.ordered === first.ordered
      ) {
        i = nextIdx;
        continue;
      }
      break;
    }

    const item = matchReleaseListItem(line);
    if (!item || item.indent !== baseIndent || item.ordered !== first.ordered) {
      break;
    }

    const contentLines = [item.content];
    const nestedBlocks = [];
    i += 1;

    while (i < lines.length) {
      const next = lines[i];
      if (!next.trim()) break;
      const nextItem = matchReleaseListItem(next);
      if (nextItem) {
        if (nextItem.indent > baseIndent) {
          const nested = parseReleaseList(lines, i, nextItem.indent);
          nestedBlocks.push(nested.html);
          i = nested.nextIndex;
          continue;
        }
        break;
      }
      if (
        /^ {0,3}(`{3,}|~{3,})/.test(next) ||
        /^ {0,3}#{1,6}(?:[ \t]+|$)/.test(next) ||
        isReleaseHorizontalRule(next) ||
        /^ {0,3}>/.test(next)
      ) {
        break;
      }
      const nextIndent = next.match(/^[ \t]*/)[0].replace(/\t/g, "  ").length;
      if (nextIndent > baseIndent && nestedBlocks.length === 0) {
        contentLines.push(next.trim());
        i += 1;
        continue;
      }
      break;
    }

    const renderedText = contentLines
      .map((l) => renderReleaseInlineMarkdown(l))
      .join("<br>");
    const nestedHtml = nestedBlocks.join("");
    if (item.task) {
      const checkedAttr = item.task.checked ? " checked" : "";
      items.push(
        `<li class="dl-md-task-item"><input type="checkbox" disabled${checkedAttr} /><span>${renderedText}</span>${nestedHtml}</li>`,
      );
    } else {
      items.push(`<li>${renderedText}${nestedHtml}</li>`);
    }
  }

  return {
    html: `<${tag}${startAttr}>${items.join("")}</${tag}>`,
    nextIndex: i,
  };
}

function renderReleaseMarkdownBlocks(text) {
  const lines = text.split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i += 1;
      continue;
    }

    // Fenced code block (``` or ~~~)
    const fenceMatch = line.match(/^ {0,3}(`{3,}|~{3,})([^\n]*)$/);
    if (fenceMatch) {
      const fenceChar = fenceMatch[1][0];
      const fenceLen = fenceMatch[1].length;
      const langRaw = (fenceMatch[2] || "").trim().split(/\s+/)[0] || "";
      const langAttr = /^[a-zA-Z0-9_+-]+$/.test(langRaw)
        ? ` class="language-${escapeHtml(langRaw)}"`
        : "";
      const codeLines = [];
      i += 1;
      const closeRe = new RegExp(`^ {0,3}${fenceChar}{${fenceLen},}[ \\t]*$`);
      while (i < lines.length && !closeRe.test(lines[i])) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      blocks.push(`<pre><code${langAttr}>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
      continue;
    }

    // Horizontal rule
    if (isReleaseHorizontalRule(line)) {
      blocks.push("<hr />");
      i += 1;
      continue;
    }

    // ATX heading (# to ######)
    const headingMatch = line.match(/^ {0,3}(#{1,6})(?:[ \t]+(.*?))?[ \t]*$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = (headingMatch[2] || "").replace(/[ \t]+#+$/, "");
      blocks.push(`<h${level}>${renderReleaseInlineMarkdown(content)}</h${level}>`);
      i += 1;
      continue;
    }

    // Blockquote (> ...)
    if (/^ {0,3}>/.test(line)) {
      const quoteLines = [];
      while (i < lines.length && /^ {0,3}>/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^ {0,3}> ?/, ""));
        i += 1;
      }
      blocks.push(`<blockquote>${renderReleaseMarkdownBlocks(quoteLines.join("\n"))}</blockquote>`);
      continue;
    }

    // GFM Table
    if (line.includes("|") && i + 1 < lines.length) {
      const headerCells = splitGfmTableRow(line);
      const alignments = parseGfmTableAlignments(lines[i + 1], headerCells.length);
      if (headerCells.length > 0 && alignments) {
        const theadCells = headerCells
          .map((cell, colIdx) => {
            const alignClass = alignments[colIdx]
              ? ` class="dl-md-align-${alignments[colIdx]}"`
              : "";
            return `<th${alignClass}>${renderReleaseInlineMarkdown(cell)}</th>`;
          })
          .join("");
        const bodyRows = [];
        i += 2;
        while (i < lines.length) {
          const rowLine = lines[i];
          if (!rowLine.trim() || !rowLine.includes("|")) break;
          if (
            /^ {0,3}(`{3,}|~{3,})/.test(rowLine) ||
            /^ {0,3}#{1,6}(?:[ \t]+|$)/.test(rowLine) ||
            /^ {0,3}>/.test(rowLine)
          ) {
            break;
          }
          const rawCells = splitGfmTableRow(rowLine);
          const tds = headerCells
            .map((_, colIdx) => {
              const alignClass = alignments[colIdx]
                ? ` class="dl-md-align-${alignments[colIdx]}"`
                : "";
              const val = colIdx < rawCells.length ? rawCells[colIdx] : "";
              return `<td${alignClass}>${renderReleaseInlineMarkdown(val)}</td>`;
            })
            .join("");
          bodyRows.push(`<tr>${tds}</tr>`);
          i += 1;
        }
        const tbodyHtml = bodyRows.length ? `<tbody>${bodyRows.join("")}</tbody>` : "";
        blocks.push(
          `<div class="dl-md-table-scroll"><table><thead><tr>${theadCells}</tr></thead>${tbodyHtml}</table></div>`,
        );
        continue;
      }
    }

    // Ordered / unordered / task lists
    const listItem = matchReleaseListItem(line);
    if (listItem) {
      const list = parseReleaseList(lines, i, listItem.indent);
      blocks.push(list.html);
      i = list.nextIndex;
      continue;
    }

    // Paragraph (preserve single line breaks cleanly)
    const paraLines = [];
    while (i < lines.length) {
      if (paraLines.length > 0 && isReleaseBlockStart(lines, i)) break;
      paraLines.push(lines[i]);
      i += 1;
    }
    blocks.push(
      `<p>${paraLines.map((l) => renderReleaseInlineMarkdown(l)).join("<br>")}</p>`,
    );
  }

  return blocks.join("");
}

function formatGitHubReleaseBody(rawBody) {
  const normalized = String(rawBody || "")
    .replace(/\r\n?/g, "\n")
    .trim();
  if (!normalized) {
    return '<span class="dl-release-body-empty">No release notes provided for this build.</span>';
  }
  return renderReleaseMarkdownBlocks(normalized);
}

function getDownloadAssetDisplayLabel(asset) {
  if (asset.arch === "checksums") return "SHA-256 Checksums";
  const variantLabel = asset.variant === "clone" ? "Clone" : "Unclone";
  if (asset.arch === "arm64-v8a") return `${variantLabel} arm64-v8a (64-bit)`;
  if (asset.arch === "armeabi-v7a" || asset.arch === "armabi-v7a") {
    return `${variantLabel} armeabi-v7a (32-bit)`;
  }
  return `Download ${asset.shortLabel || asset.name}`;
}

function renderDownloadAssetButtons(release, isLatest) {
  const assets = Array.isArray(release.assets) ? release.assets : [];
  if (!assets.length) {
    return `
      <div class="dl-release-actions">
        <a class="btn ${isLatest ? "btn-primary" : "btn-secondary"}" href="${escapeHtml(release.htmlUrl)}" target="_blank" rel="noopener">
          ${faIcon("fa-brands fa-github")}
          <span>Open Release on GitHub</span>
        </a>
      </div>
    `;
  }

  return `
    <div class="dl-release-actions">
      ${assets
        .map((asset, idx) => {
          const btnClass =
            isLatest && idx === 0 ? "btn btn-primary" : "btn btn-secondary";
          const metaLine = asset.sizeFormatted
            ? `${asset.name} · ${asset.sizeFormatted}`
            : asset.name;
          return `<a class="${btnClass}" href="${escapeHtml(asset.url)}" target="_blank" rel="noopener" title="${escapeHtml(asset.name)}">${faIcon("fa-solid fa-download")} <span class="download-btn-text"><span>${escapeHtml(getDownloadAssetDisplayLabel(asset))}</span><small class="download-btn-file">${escapeHtml(metaLine)}</small></span></a>`;
        })
        .join("")}
    </div>
  `;
}

function renderDownloadLatestReleaseCard(release) {
  const formattedDate = formatPublishedDate(release.publishedAt);
  const displayTitle = release.name || release.tagName;
  const showTagChip =
    release.tagName &&
    release.name &&
    release.name.toLowerCase() !== release.tagName.toLowerCase();

  return `
    <article class="dl-release-card dl-release-card-latest">
      <div class="dl-release-head">
        <div class="dl-release-title-wrap">
          <div class="dl-release-title-row">
            <h2>${escapeHtml(displayTitle)}</h2>
            ${showTagChip ? `<span class="track-tag">${escapeHtml(release.tagName)}</span>` : ""}
            <span class="ci-release-latest-pill">${release.prerelease ? "Latest Pre-release" : "Latest"}</span>
            ${release.baseVersion ? `<span class="ci-release-base">Base ${escapeHtml(release.baseVersion)}</span>` : ""}
          </div>
          ${formattedDate ? `<span class="dl-release-date">${faIcon("fa-solid fa-calendar")} Published ${escapeHtml(formattedDate)}</span>` : ""}
        </div>
        <a class="dl-gh-link" href="${escapeHtml(release.htmlUrl)}" target="_blank" rel="noopener">
          ${faIcon("fa-brands fa-github")} View on GitHub
        </a>
      </div>
      <div class="dl-release-body">${formatGitHubReleaseBody(release.body)}</div>
      ${renderDownloadAssetButtons(release, true)}
    </article>
  `;
}

function renderDownloadOlderReleaseAccordion(release) {
  const formattedDate = formatPublishedDate(release.publishedAt);
  const displayTitle = release.name || release.tagName;
  const apkCount = Array.isArray(release.assets)
    ? release.assets.filter((a) => a && a.arch !== "checksums").length
    : 0;

  return `
    <details class="dl-release-accordion">
      <summary>
        <div class="ci-release-primary">
          <span class="ci-release-tag">${escapeHtml(displayTitle)}</span>
          ${release.baseVersion ? `<span class="ci-release-base">Base ${escapeHtml(release.baseVersion)}</span>` : ""}
          ${release.prerelease ? '<span class="track-tag">Pre-release</span>' : ""}
        </div>
        <div class="dl-accordion-meta">
          ${formattedDate ? `<span>${escapeHtml(formattedDate)}</span>` : ""}
          ${apkCount ? `<span>${apkCount} APK${apkCount === 1 ? "" : "s"}</span>` : ""}
          ${faIcon("fa-solid fa-chevron-down", "dl-accordion-chevron")}
        </div>
      </summary>
      <div class="dl-accordion-content">
        <div class="dl-release-body">${formatGitHubReleaseBody(release.body)}</div>
        ${renderDownloadAssetButtons(release, false)}
        <div class="dl-accordion-footer">
          <a class="dl-gh-link" href="${escapeHtml(release.htmlUrl)}" target="_blank" rel="noopener">
            ${faIcon("fa-brands fa-github")} View ${escapeHtml(release.tagName)} on GitHub
          </a>
        </div>
      </div>
    </details>
  `;
}

function renderDownloadReleasesSkeleton() {
  return `
    <div class="dl-releases-stack">
      <div class="dl-release-card dl-release-card-latest" aria-busy="true">
        <div class="dl-release-head">
          <div class="dl-release-title-row">
            <span class="dl-skeleton-bar dl-skeleton-title"></span>
            <span class="dl-skeleton-bar dl-skeleton-pill"></span>
          </div>
          <span class="dl-skeleton-bar dl-skeleton-pill"></span>
        </div>
        <div class="dl-release-body dl-skeleton-body">
          <span class="dl-skeleton-bar dl-skeleton-line-short"></span>
          <span class="dl-skeleton-bar dl-skeleton-line"></span>
          <span class="dl-skeleton-bar dl-skeleton-line"></span>
          <span class="dl-skeleton-bar dl-skeleton-line-short"></span>
        </div>
        <div class="dl-release-actions">
          <span class="dl-skeleton-bar dl-skeleton-btn"></span>
          <span class="dl-skeleton-bar dl-skeleton-btn"></span>
        </div>
      </div>
    </div>
  `;
}

function renderDownloadReleasesError() {
  return `
    <div class="dl-error-card" role="alert">
      <div class="dl-error-head">
        ${faIcon("fa-solid fa-triangle-exclamation")}
        <span>Unable to load GitHub Releases right now</span>
      </div>
      <p>The GitHub API may be temporarily rate-limited or unreachable from your network. You can retry or download the latest APKs directly from GitHub Releases.</p>
      <div class="btn-group">
        <a class="btn btn-primary" href="${GITHUB_RELEASES_FALLBACK_PAGE}" target="_blank" rel="noopener">
          ${faIcon("fa-brands fa-github")} Open GitHub Releases
        </a>
        <button type="button" class="btn btn-secondary" id="retryReleasesBtn">
          ${faIcon("fa-solid fa-rotate-right")} Retry
        </button>
      </div>
    </div>
  `;
}

function renderDownloadReleasesView(releases, source) {
  const list = Array.isArray(releases) ? releases : [];
  if (!list.length) {
    return renderDownloadReleasesError();
  }

  const [latest, ...older] = list;
  const statusNote =
    source === "stale-cache"
      ? "Showing cached releases (GitHub API temporarily rate-limited)."
      : `Synced from GitHub Releases · ${list.length} release${list.length === 1 ? "" : "s"} loaded`;

  return `
    <div class="dl-releases-stack">
      ${renderDownloadLatestReleaseCard(latest)}
      ${
        older.length
          ? `<div class="dl-older-heading">
              <span>Previous Releases (${older.length})</span>
              <span>Tap to expand changelog &amp; APKs</span>
            </div>
            ${older.map(renderDownloadOlderReleaseAccordion).join("")}`
          : ""
      }
      <div class="dl-sync-note">
        <span>${escapeHtml(statusNote)}</span>
        <a href="${GITHUB_RELEASES_FALLBACK_PAGE}" target="_blank" rel="noopener">View full release history on GitHub &rarr;</a>
      </div>
    </div>
  `;
}

async function syncCiChangelogMounts() {
  const mounts = document.querySelectorAll("[data-ci-changelog]");
  if (!mounts.length) return;

  const result = await fetchCiReleases();
  mounts.forEach((mount) => {
    const mode = mount.getAttribute("data-ci-changelog");
    const limit = mode === "preview" ? 3 : 10;
    mount.innerHTML = renderCiChangelogListHtml(result.releases, limit);
  });
}

async function loadDownloadNotice(forceRefresh = false) {
  const el = document.getElementById("downloadNotice");
  const historyEl = document.getElementById("versionHistory");
  if (!el) return;

  if (forceRefresh) {
    try {
      window.localStorage.removeItem(GITHUB_RELEASES_CACHE_KEY);
    } catch {
      // Ignore storage errors
    }
    el.innerHTML = renderDownloadReleasesSkeleton();
  }

  const [ghResult, archiveResult] = await Promise.allSettled([
    fetchCiReleases(),
    fetch(assetHref("release-config.json"), { cache: "no-store" }).then((res) => {
      if (!res.ok) throw new Error("Failed to load release-config.json");
      return res.json();
    }),
  ]);

  if (ghResult.status === "fulfilled" && ghResult.value) {
    el.innerHTML = renderDownloadReleasesView(
      ghResult.value.releases,
      ghResult.value.source,
    );
  } else {
    el.innerHTML = renderDownloadReleasesError();
  }

  const retryBtn = document.getElementById("retryReleasesBtn");
  if (retryBtn) {
    retryBtn.addEventListener("click", () => loadDownloadNotice(true));
  }

  if (historyEl && !forceRefresh) {
    if (archiveResult.status === "fulfilled") {
      const archivedReleases = normalizeReleases(archiveResult.value);
      historyEl.innerHTML = renderVersionHistory(archivedReleases);
      bindVersionHistoryEvents();
    } else {
      historyEl.innerHTML = "";
    }
  }

  initPageInteractions();
}

// --- PawGram Wiki Documentation ---
const wikiCategories = {
  ci: {
    id: "ci",
    name: "Getting Started",
    icon: "fa-solid fa-bolt",
    badge: "Setup & Builds",
    color: "var(--ig-orange)",
    tagline:
      "Unified repository overview, requirements, signing key migration, and build pipeline.",
    description:
      "Everything in PawGram now lives in pawjects/PawGram: patch source, runtime extensions, website, and automated APK releases for Android 9.0+.",
    articles: [
      {
        id: "overview",
        title: "PawGram Overview & Requirements",
        icon: "fa-solid fa-bolt",
        readTime: "2 min read",
        shortDesc:
          "Unified repository layout, supported architectures, and Android version requirements.",
        content: `
          <h2>Unified Repository</h2>
          <p>PawGram is maintained in a single repository (<a href="https://github.com/pawjects/PawGram" target="_blank" rel="noopener">pawjects/PawGram</a>) containing the patch source (<code>patchset/</code>), this website (<code>website/</code>), and the automated build workflow (<code>.github/workflows/build-pawgram-ci.yml</code>).</p>

          <h2>Requirements &amp; Variants</h2>
          <ul>
            <li><strong>Android Version:</strong> Android 9.0 or higher (<code>minSdkVersion 28</code>).</li>
            <li><strong>Architectures:</strong> <code>arm64-v8a</code> (64-bit, most modern devices) and <code>armeabi-v7a</code> (32-bit).</li>
            <li><strong>Unclone (<code>com.instagram.android</code>):</strong> Replaces official Instagram so system links open directly in PawGram.</li>
            <li><strong>Clone (<code>paw.instagram.android</code>):</strong> Installs side by side with official Instagram under the launcher label <strong>PawGram</strong> with a custom adaptive icon.</li>
          </ul>

          <h2>Automated Releases</h2>
          <p>Builds are triggered manually via GitHub Actions (<code>.github/workflows/build-pawgram-ci.yml</code>) using the repository-tracked signing key and GitHub's built-in <code>GITHUB_TOKEN</code> &mdash; no custom secrets or variables are required.</p>
        `,
      },
      {
        id: "developer-options",
        title: "Developer Options & PawGram Menu",
        icon: "fa-solid fa-terminal",
        readTime: "3 min read",
        shortDesc:
          "Exact in-app screens available from the Home long-press menu.",
        content: `
          <h2>Opening the PawGram Menu</h2>
          <p>Long-press the <strong>Home icon</strong> in the bottom navigation bar to open the PawGram quick sheet and Settings menu.</p>

          <h2>Screens Included</h2>
          <ul>
            <li><strong>Developer options:</strong> Opens Instagram's internal employee options menu unlocked by the patchset and bundled MobileConfig overrides.</li>
            <li><strong>Crash logs:</strong> View, inspect, share, or delete locally saved crash reports.</li>
            <li><strong>Config File Settings:</strong> Check override counts, import/export backups, restore bundled overrides, run MobileConfig mapping file tools (<code>id_name_mapping.json</code> extract, import, clear, share), and restart the app.</li>
            <li><strong>Build info:</strong> Shows Build Tag, Patch Version, Installation Type, Package Name, and Instagram version, plus privacy-safe diagnostic JSON export and summary sharing.</li>
            <li><strong>About PawGram:</strong> Community links, update check against <code>pawjects/PawGram</code> releases, Copy Debug Info, and Instafel credit.</li>
          </ul>
        `,
      },
      {
        id: "document-provider",
        title: "Document Provider & Config Access",
        icon: "fa-solid fa-folder-open",
        readTime: "2 min read",
        shortDesc:
          "Browse data/files/mobileconfig directly without root access.",
        content: `
          <h2>Rootless Internal File Access</h2>
          <p>Modern Android versions restrict direct access to <code>/data/data/</code>. PawGram preserves a system <strong>Document Provider</strong> so standard file managers can open PawGram's internal directory directly.</p>

          <div class="wiki-callout info">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-folder-open")}</div>
            <p><strong>Supported File Managers:</strong> Use Android's built-in <strong>Files</strong> app or <strong>Material Files</strong> and pick the PawGram / Instagram storage provider from the sidebar.</p>
          </div>

          <h2>Primary Use Cases</h2>
          <ul>
            <li>Backing up your active <code>mc_overrides.json</code> before reinstalling</li>
            <li>Importing custom MobileConfig presets into <code>data/files/mobileconfig/</code></li>
            <li>Managing <code>id_name_mapping.json</code> without ADB or root</li>
          </ul>
        `,
      },
      {
        id: "unclone-install",
        title: "Install & Signing Key Migration",
        icon: "fa-brands fa-android",
        readTime: "2 min read",
        shortDesc:
          "One-time uninstall notice when upgrading from v8.0 or older builds.",
        content: `
          <h2>Dedicated PawGram Certificate</h2>
          <p>Builds starting with the unified releases (such as <code>pawgram-ci-v1.0.0</code> onward) are signed with the dedicated PawGram certificate:</p>
          <div class="wiki-code-block">SHA-256: bf717ea6646025e2941ae8f214fa0e308291d4679f01ed4d575c1f6da7fa6ae3</div>

          <div class="wiki-callout orange">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-triangle-exclamation")}</div>
            <p><strong>Upgrading from v8.0 or Older / Stock:</strong> Back up any custom <code>mc_overrides.json</code> or config files first, <strong>uninstall the old app once</strong>, and then install the matching <code>arm64-v8a</code> or <code>armeabi-v7a</code> APK. Subsequent releases signed with this certificate update in place normally.</p>
          </div>

          <h2>Choosing Your File</h2>
          <ul>
            <li><code>arm64-v8a</code>: 64-bit devices (most phones from 2018 onward).</li>
            <li><code>armeabi-v7a</code>: 32-bit legacy hardware only.</li>
            <li>Verify downloads against the release's <code>SHA256SUMS.txt</code> file when needed.</li>
          </ul>
        `,
      },
    ],
  },
  x: {
    id: "x",
    name: "Patches & Features",
    icon: "fa-solid fa-paw",
    badge: "Active Patchset",
    color: "var(--accent)",
    tagline:
      "Every active patch currently built from patchset/patches/src/main/kotlin/.",
    description:
      "Verified list of default and optional patches included in unified PawGram releases.",
    articles: [
      {
        id: "overview",
        title: "Active Patch Overview",
        icon: "fa-solid fa-paw",
        readTime: "2 min read",
        shortDesc:
          "Summary of the 5 default patches and 2 optional patches in the repository.",
        content: `
          <h2>Default Patches</h2>
          <ul>
            <li><strong>Add PawGram menu:</strong> Long-press the home feed to open quick actions and PawGram Settings.</li>
            <li><strong>AMOLED theme:</strong> Forces Instagram dark theme surfaces to pure black.</li>
            <li><strong>Remove ads:</strong> Stops the ad pod flow natively on-device.</li>
            <li><strong>Remove snooze warning:</strong> Disables the alpha &ldquo;build expired&rdquo; snooze dialog.</li>
            <li><strong>Unlock developer options:</strong> Writes bundled MobileConfig overrides and enables the employee options gate.</li>
          </ul>

          <h2>Optional Patches</h2>
          <ul>
            <li><strong>Clone app:</strong> Builds side-by-side package <code>paw.instagram.android</code> with launcher label <strong>PawGram</strong> and adaptive icon.</li>
            <li><strong>Change channel name:</strong> Replaces the release channel label (<code>NONE</code>, <code>ALPHA</code>, <code>BETA</code>, <code>PROD</code>) shown in developer options (disabled by default).</li>
          </ul>
        `,
      },
      {
        id: "ad-blocking",
        title: "Remove Ads & Snooze Warning",
        icon: "fa-solid fa-ban",
        readTime: "2 min read",
        shortDesc:
          "Client-side ad pod suppression and alpha expiration dialog removal.",
        content: `
          <h2>Ad Removal</h2>
          <p>The <strong>Remove ads</strong> patch stops Instagram's ad pod registration flow client-side &mdash; no VPN, private DNS, or root module is required.</p>

          <h2>No Snooze Warning</h2>
          <p>The <strong>Remove snooze warning</strong> patch suppresses the dogfooding &ldquo;build expired&rdquo; dialog shown on alpha base builds so older builds keep opening cleanly.</p>
        `,
      },
      {
        id: "amoled-theme",
        title: "AMOLED Pure Black Theme",
        icon: "fa-solid fa-moon",
        readTime: "1 min read",
        shortDesc:
          "Pure black dark mode overrides for OLED screens.",
        content: `
          <h2>True Black Dark Mode</h2>
          <p>The <strong>AMOLED theme</strong> patch forces Instagram dark mode background resources and Compose Prism dark surface constants to pure black (<code>#000000</code>).</p>
          <p>Switch Instagram to dark mode (or follow system dark theme) to see the effect.</p>
        `,
      },
      {
        id: "clone-builds",
        title: "Clone & Unclone Packaging",
        icon: "fa-solid fa-copy",
        readTime: "2 min read",
        shortDesc:
          "Run PawGram alongside official Instagram or replace it directly.",
        content: `
          <h2>Side-by-Side or Direct Install</h2>
          <p>Unified releases provide both <strong>Unclone</strong> (<code>com.instagram.android</code>) and <strong>Clone</strong> (<code>paw.instagram.android</code>) APKs for both supported ABIs.</p>

          <div class="wiki-callout tip">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-circle-check")}</div>
            <p><strong>Clone Identity:</strong> Clone builds use launcher label <strong>PawGram</strong>, a custom adaptive icon, and isolated login sessions, cache, and <code>mc_overrides.json</code> data.</p>
          </div>

          <h2>Choosing a Variant</h2>
          <ul>
            <li><strong>Clone:</strong> Best if you want to keep Play Store Instagram or an Unclone build installed side by side.</li>
            <li><strong>Unclone:</strong> Best if you want external Instagram links to open directly in PawGram.</li>
          </ul>
        `,
      },
    ],
  },
  comparison: {
    id: "comparison",
    name: "Variant Comparison",
    icon: "fa-solid fa-arrows-left-right",
    badge: "Unclone vs Clone",
    color: "var(--ig-pink)",
    tagline:
      "Side-by-side comparison of Unclone and Clone packages.",
    description:
      "Compare package names, launcher labels, link handling, and storage isolation.",
    articles: [
      {
        id: "matrix",
        title: "Unclone vs Clone Matrix",
        icon: "fa-solid fa-arrows-left-right",
        readTime: "2 min read",
        shortDesc:
          "Side-by-side breakdown of Unclone and Clone APK variants.",
        content: `
          <h2>Choosing Your Variant</h2>
          <p>Both variants include the same active patches and require Android 9.0+ (<code>minSdkVersion 28</code>). Pick the package type that matches how you want it installed.</p>

          <div style="margin: 2rem 0;">
            ${renderComparisonTableHtml()}
          </div>
        `,
      },
    ],
  },
  guides: {
    id: "guides",
    name: "Guides & FAQ",
    icon: "fa-solid fa-compass",
    badge: "Help & Documentation",
    color: "var(--ig-blue)",
    tagline: "Config import steps and frequently asked questions.",
    description:
      "Learn how to back up and apply mc_overrides.json configs and resolve common install questions.",
    articles: [
      {
        id: "config-guide",
        title: "Apply Config File (mc_overrides.json)",
        icon: "fa-solid fa-file-lines",
        readTime: "3 min read",
        shortDesc:
          "Step-by-step guide to importing mc_overrides.json via Document Provider or in-app settings.",
        content: `
          <h2>Using the PawGram Menu</h2>
          <p>Long-press the <strong>Home icon</strong>, open <strong>PawGram &rarr; Config File Settings &rarr; Import / export backup</strong>, select your JSON file, and tap <strong>Restart app</strong>. You can also restore bundled defaults from the same screen.</p>

          <h2>Using Document Provider</h2>
          <p>Open Android's built-in <strong>Files</strong> app (or <strong>Material Files</strong>) and select the <strong>PawGram / Instagram</strong> storage provider in the sidebar, then navigate to:</p>
          <div class="wiki-code-block">data &rarr; files &rarr; mobileconfig &rarr; mc_overrides.json</div>

          <div class="wiki-callout orange">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-triangle-exclamation")}</div>
            <p><strong>Backup Tip:</strong> Always export your active <code>mc_overrides.json</code> before uninstalling an older build signed with a previous certificate.</p>
          </div>

          <p>After replacing the file manually, open Android App Info for PawGram, tap <strong>Force Stop</strong>, and reopen the app.</p>
        `,
      },
      {
        id: "faq",
        title: "Frequently Asked Questions (FAQ)",
        icon: "fa-solid fa-circle-question",
        readTime: "3 min read",
        shortDesc:
          "Answers about signing key migration, Clone vs Unclone, requirements, and builds.",
        content: `
          <h2>Common Questions</h2>

          <h3>Why do I need to uninstall v8.0 before installing the new release?</h3>
          <p>Unified releases (such as <code>pawgram-ci-v1.0.0</code> onward) are signed with the dedicated PawGram certificate (<code>SHA-256: bf717ea6646025e2941ae8f214fa0e308291d4679f01ed4d575c1f6da7fa6ae3</code>). Back up your custom <code>mc_overrides.json</code>, uninstall the older build once, and install the new APK. Future releases signed with this certificate update in place.</p>

          <h3>Which Android version and ABI do I need?</h3>
          <p>PawGram requires <strong>Android 9.0+</strong> (<code>minSdkVersion 28</code>). Choose <code>arm64-v8a</code> on most modern 64-bit phones, or <code>armeabi-v7a</code> only on 32-bit devices.</p>

          <h3>What is the difference between Unclone and Clone?</h3>
          <p><strong>Unclone</strong> (<code>com.instagram.android</code>) replaces official Instagram so system links open directly in PawGram. <strong>Clone</strong> (<code>paw.instagram.android</code>) installs side by side with launcher label <strong>PawGram</strong> and isolated data.</p>

          <h3>How do I open the PawGram menu and Developer Options?</h3>
          <p>Long-press the <strong>Home icon</strong> in the bottom navigation bar to open the quick sheet, PawGram Settings, and Developer Options.</p>

          <h3>Where are releases built?</h3>
          <p>Releases are built inside <a href="https://github.com/pawjects/PawGram" target="_blank" rel="noopener">pawjects/PawGram</a> via manual dispatch of <code>.github/workflows/build-pawgram-ci.yml</code> using the repository-tracked signing key and built-in <code>GITHUB_TOKEN</code>.</p>
        `,
      },
    ],
  },
};

// --- Breadcrumb Navigation Component ---
function renderBreadcrumbs(crumbs, backLink = null, backLabel = null) {
  const listItems = crumbs
    .map((crumb, idx) => {
      const isLast = idx === crumbs.length - 1;
      const iconHtml = crumb.icon ? `${faIcon(crumb.icon)} ` : "";
      if (isLast) {
        return `<li class="breadcrumb-item current" aria-current="page">${iconHtml}${escapeHtml(crumb.label)}</li>`;
      }
      return `
        <li class="breadcrumb-item">
          <a href="${appHref(crumb.href || "/")}">${iconHtml}${escapeHtml(crumb.label)}</a>
        </li>
        <li class="breadcrumb-separator" aria-hidden="true">${faIcon("fa-solid fa-chevron-right")}</li>
      `;
    })
    .join("");

  const backHtml = backLink
    ? `<a href="${appHref(backLink)}" class="breadcrumb-back-pill" title="${escapeHtml(backLabel || "Back")}">
         ${faIcon("fa-solid fa-arrow-left")} <span>${escapeHtml(backLabel || "Back")}</span>
       </a>`
    : "";

  return `
    <div class="wiki-breadcrumbs-container">
      <nav class="wiki-breadcrumbs fade-up" aria-label="Breadcrumb">
        <ol class="breadcrumb-list">
          ${listItems}
        </ol>
        ${backHtml}
      </nav>
    </div>
  `;
}

function renderComparisonTableHtml() {
  return `
    <div class="card fade-up" style="overflow-x: auto; padding: 0; border-radius: var(--r-card);">
        <table style="width: 100%; min-width: 560px; border-collapse: collapse; text-align: center;">
            <thead style="background: var(--bg); border-bottom: 1px solid var(--border);">
                <tr>
                    <th style="padding: 14px 18px; text-align: left; font-size: 0.9rem; color: var(--text);">Property</th>
                    <th style="padding: 14px 18px; font-size: 0.9rem; color: var(--text);">${faIcon("fa-solid fa-paw", "", "color: var(--accent); font-size: 15px;")} Unclone</th>
                    <th style="padding: 14px 18px; font-size: 0.9rem; color: var(--text);">${faIcon("fa-solid fa-copy", "", "color: var(--accent); font-size: 15px;")} Clone</th>
                </tr>
            </thead>
            <tbody style="font-size: 0.88rem;">
                <tr style="border-bottom: 1px solid var(--border);">
                    <td style="padding: 13px 18px; text-align: left; color: var(--muted); font-weight: 500;">Package Name</td>
                    <td style="padding: 13px 18px; color: var(--text); font-weight: 600;"><code>com.instagram.android</code></td>
                    <td style="padding: 13px 18px; color: var(--text); font-weight: 600;"><code>paw.instagram.android</code></td>
                </tr>
                <tr style="border-bottom: 1px solid var(--border);">
                    <td style="padding: 13px 18px; text-align: left; color: var(--muted); font-weight: 500;">Launcher Label</td>
                    <td style="padding: 13px 18px; color: var(--text);">Instagram</td>
                    <td style="padding: 13px 18px; color: var(--text); font-weight: 600;">PawGram (adaptive icon)</td>
                </tr>
                <tr style="border-bottom: 1px solid var(--border);">
                    <td style="padding: 13px 18px; text-align: left; color: var(--muted); font-weight: 500;">Side-by-Side with Stock</td>
                    <td style="padding: 13px 18px; color: var(--muted);">Replaces stock</td>
                    <td style="padding: 13px 18px; color: var(--success);">${faIcon("fa-solid fa-check", "", "font-size: 15px;")}</td>
                </tr>
                <tr style="border-bottom: 1px solid var(--border);">
                    <td style="padding: 13px 18px; text-align: left; color: var(--muted); font-weight: 500;">Core Patches (AMOLED, Ads, Snooze, Dev, Menu)</td>
                    <td style="padding: 13px 18px; color: var(--success);">${faIcon("fa-solid fa-check", "", "font-size: 15px;")}</td>
                    <td style="padding: 13px 18px; color: var(--success);">${faIcon("fa-solid fa-check", "", "font-size: 15px;")}</td>
                </tr>
                <tr style="border-bottom: 1px solid var(--border);">
                    <td style="padding: 13px 18px; text-align: left; color: var(--muted); font-weight: 500;">Architectures</td>
                    <td style="padding: 13px 18px; color: var(--text);"><code>arm64-v8a</code> / <code>armeabi-v7a</code></td>
                    <td style="padding: 13px 18px; color: var(--text);"><code>arm64-v8a</code> / <code>armeabi-v7a</code></td>
                </tr>
                <tr>
                    <td style="padding: 13px 18px; text-align: left; color: var(--muted); font-weight: 500;">Minimum Android</td>
                    <td style="padding: 13px 18px; color: var(--text);">Android 9.0+ (SDK 28)</td>
                    <td style="padding: 13px 18px; color: var(--text);">Android 9.0+ (SDK 28)</td>
                </tr>
            </tbody>
        </table>
    </div>
  `;
}

// --- Wiki View Renderers ---
function renderWikiArticle(catId, artId) {
  const cat = wikiCategories[catId];
  if (!cat) return renderWikiHub();
  const artIndex = cat.articles.findIndex((a) => a.id === artId);
  const art = cat.articles[artIndex];
  if (!art) return renderWikiCategory(catId);

  const prevArt = artIndex > 0 ? cat.articles[artIndex - 1] : null;
  const nextArt =
    artIndex < cat.articles.length - 1 ? cat.articles[artIndex + 1] : null;

  const breadcrumbs = renderBreadcrumbs(
    [
      { label: "Wiki", href: "/wiki", icon: "fa-solid fa-book-open" },
      { label: cat.name, href: `/wiki/${cat.id}`, icon: cat.icon },
      { label: art.title, icon: art.icon },
    ],
    `/wiki/${cat.id}`,
    `Back to ${cat.name}`,
  );

  return `
    ${breadcrumbs}
    <article class="features" style="max-width: 980px; margin: 0 auto 3rem;">
      <div class="wiki-article-card fade-up">
        <header class="wiki-article-header">
          <h1>${escapeHtml(art.title)}</h1>
          <div class="wiki-article-meta">
            <span>${faIcon("fa-solid fa-clock")} ${escapeHtml(art.readTime)}</span>
            <span>${faIcon("fa-solid fa-layer-group")} ${escapeHtml(cat.badge)}</span>
            <span>${faIcon("fa-brands fa-android")} Android</span>
          </div>
        </header>

        <div class="wiki-prose">
          ${art.content}
        </div>

        <footer class="wiki-nav-bar">
          <div style="display: flex; gap: 12px; flex-wrap: wrap;">
            <a href="${appHref(`/wiki/${cat.id}`)}" class="btn btn-secondary">
              ${faIcon("fa-solid fa-arrow-left")} Back to ${escapeHtml(cat.name)}
            </a>
            <a href="${appHref("/wiki")}" class="btn btn-secondary">
              ${faIcon("fa-solid fa-book-open")} Wiki Index
            </a>
          </div>
          <div style="display: flex; gap: 12px; flex-wrap: wrap;">
            ${
              prevArt
                ? `<a href="${appHref(`/wiki/${cat.id}/${prevArt.id}`)}" class="btn btn-secondary" title="${escapeHtml(prevArt.title)}">
                     ${faIcon("fa-solid fa-chevron-left")} Previous
                   </a>`
                : ""
            }
            ${
              nextArt
                ? `<a href="${appHref(`/wiki/${cat.id}/${nextArt.id}`)}" class="btn btn-primary" title="${escapeHtml(nextArt.title)}">
                     Next ${faIcon("fa-solid fa-chevron-right")}
                   </a>`
                : ""
            }
          </div>
        </footer>
      </div>
    </article>
  `;
}

function renderWikiCategory(catId) {
  const cat = wikiCategories[catId];
  if (!cat) return renderWikiHub();

  const breadcrumbs = renderBreadcrumbs(
    [
      { label: "Wiki", href: "/wiki", icon: "fa-solid fa-book-open" },
      { label: cat.name, icon: cat.icon },
    ],
    "/wiki",
    "Back to Wiki Index",
  );

  const articleCards = cat.articles
    .map(
      (art, index) => `
        <a href="${appHref(`/wiki/${cat.id}/${art.id}`)}" class="card article-card-link fade-up" style="transition-delay: ${0.05 * (index + 1)}s">
          <div>
            <div class="card-icon" style="color: ${cat.color}; background: rgba(255, 255, 255, 0.05);">
              ${faIcon(art.icon)}
            </div>
            <h3>${escapeHtml(art.title)}</h3>
            <p>${escapeHtml(art.shortDesc)}</p>
          </div>
          <div style="margin-top: 20px; display: flex; align-items: center; justify-content: space-between; font-size: 0.86rem; color: var(--muted); border-top: 1px solid var(--border); padding-top: 14px;">
            <span style="display: inline-flex; align-items: center; gap: 5px;">${faIcon("fa-solid fa-clock", "", "font-size: 13px;")} ${escapeHtml(art.readTime)}</span>
            <span style="color: #fff; font-weight: 600; display: inline-flex; align-items: center; gap: 6px;">
              Read Article ${faIcon("fa-solid fa-arrow-right", "", "font-size: 13px;")}
            </span>
          </div>
        </a>
      `,
    )
    .join("");

  return `
    ${breadcrumbs}
    <header class="hero category-hero fade-up">
      <h1>${escapeHtml(cat.name)}</h1>
      <div class="category-stat-badge">
        ${faIcon("fa-solid fa-file-lines")} ${cat.articles.length} Articles
      </div>
    </header>

    <section class="features">
      <h2 class="section-title fade-up">Browse Articles in ${escapeHtml(cat.name)}</h2>
      <div class="grid">
        ${articleCards}
      </div>
      <div class="btn-group fade-up" style="margin-top: 3rem;">
        <a href="${appHref("/wiki")}" class="btn btn-secondary">${faIcon("fa-solid fa-book-open")} Back to Wiki Index</a>
        <a href="${appHref("/download")}" class="btn btn-primary">${faIcon("fa-solid fa-download")} Get PawGram</a>
      </div>
    </section>
  `;
}

function renderWikiHub() {
  const breadcrumbs = renderBreadcrumbs([
    { label: "Home", href: "/", icon: "fa-solid fa-house" },
    { label: "Wiki", icon: "fa-solid fa-book-open" },
  ]);

  const categoryCards = Object.values(wikiCategories)
    .map(
      (cat, index) => `
        <a href="${appHref(`/wiki/${cat.id}`)}" class="card category-card fade-up" style="transition-delay: ${0.05 * (index + 1)}s">
          <div class="card-icon" style="color: ${cat.color}; background: rgba(255, 255, 255, 0.05);">
            ${faIcon(cat.icon)}
          </div>
          <div style="display: inline-block; font-size: 0.76rem; text-transform: uppercase; font-weight: 700; letter-spacing: 0.8px; color: ${cat.color}; margin-bottom: 6px;">
            ${escapeHtml(cat.badge)}
          </div>
          <h3>${escapeHtml(cat.name)}</h3>
          <p>${escapeHtml(cat.tagline)}</p>
          <div style="margin-top: auto; padding-top: 18px; display: flex; align-items: center; justify-content: space-between; font-size: 0.86rem; color: var(--muted); border-top: 1px solid var(--border);">
            <span style="display: inline-flex; align-items: center; gap: 5px;">${faIcon("fa-solid fa-file-lines", "", "font-size: 13px;")} ${cat.articles.length} Articles</span>
            <span style="color: #fff; font-weight: 600; display: inline-flex; align-items: center; gap: 6px;">
              Explore ${faIcon("fa-solid fa-arrow-right", "", "font-size: 13px;")}
            </span>
          </div>
        </a>
      `,
    )
    .join("");

  const ciArticles = wikiCategories.ci.articles
    .map(
      (art, index) => `
        <a href="${appHref(`/wiki/ci/${art.id}`)}" class="card article-card-link fade-up" style="transition-delay: ${0.05 * (index + 1)}s">
          <div>
            <div class="card-icon">${faIcon(art.icon)}</div>
            <h3>${escapeHtml(art.title)}</h3>
            <p>${escapeHtml(art.shortDesc)}</p>
          </div>
          <div style="margin-top: 18px; font-size: 0.85rem; color: #fff; font-weight: 600; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 12px;">
            <span style="color: var(--muted); display: inline-flex; align-items: center; gap: 5px;">${faIcon("fa-solid fa-clock", "", "font-size: 13px;")} ${escapeHtml(art.readTime)}</span>
            <span style="display: inline-flex; align-items: center; gap: 4px;">Read ${faIcon("fa-solid fa-chevron-right", "", "font-size: 12px;")}</span>
          </div>
        </a>
      `,
    )
    .join("");

  const xArticles = wikiCategories.x.articles
    .map(
      (art, index) => `
        <a href="${appHref(`/wiki/x/${art.id}`)}" class="card article-card-link fade-up" style="transition-delay: ${0.05 * (index + 1)}s">
          <div>
            <div class="card-icon">${faIcon(art.icon)}</div>
            <h3>${escapeHtml(art.title)}</h3>
            <p>${escapeHtml(art.shortDesc)}</p>
          </div>
          <div style="margin-top: 18px; font-size: 0.85rem; color: #fff; font-weight: 600; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 12px;">
            <span style="color: var(--muted); display: inline-flex; align-items: center; gap: 5px;">${faIcon("fa-solid fa-clock", "", "font-size: 13px;")} ${escapeHtml(art.readTime)}</span>
            <span style="display: inline-flex; align-items: center; gap: 4px;">Read ${faIcon("fa-solid fa-chevron-right", "", "font-size: 12px;")}</span>
          </div>
        </a>
      `,
    )
    .join("");

  return `
    ${breadcrumbs}
    <header class="hero fade-up">
        <h1>Wiki</h1>
    </header>

    <section class="features">
        <h2 class="section-title fade-up">Wiki Categories</h2>
        <div class="grid">
            ${categoryCards}
        </div>
    </section>

    <section class="features">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; flex-wrap: wrap; gap: 12px;">
          <h2 class="section-title fade-up" style="margin-bottom: 0;">Getting Started</h2>
          <a href="${appHref("/wiki/ci")}" class="btn btn-secondary fade-up" style="font-size: 0.88rem; padding: 10px 18px;">
            View All Setup Guides ${faIcon("fa-solid fa-arrow-right")}
          </a>
        </div>
        <div class="grid">
            ${ciArticles}
        </div>
    </section>

    <section class="features">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; flex-wrap: wrap; gap: 12px;">
          <h2 class="section-title fade-up" style="margin-bottom: 0;">Patches &amp; Features</h2>
          <a href="${appHref("/wiki/x")}" class="btn btn-secondary fade-up" style="font-size: 0.88rem; padding: 10px 18px;">
            View All Patch Docs ${faIcon("fa-solid fa-arrow-right")}
          </a>
        </div>
        <div class="grid">
            ${xArticles}
        </div>
    </section>

    <section class="features">
        <h2 class="section-title fade-up">Variant Comparison</h2>
        ${renderComparisonTableHtml()}
    </section>

    <section class="community fade-up">
        <h2>Downloads &amp; FAQ</h2>
        <div class="btn-group">
            <a href="${appHref("/download")}" class="btn btn-primary">${faIcon("fa-solid fa-download")} Open Download Hub</a>
            <a href="${appHref("/wiki/guides/faq")}" class="btn btn-secondary">${faIcon("fa-solid fa-circle-question")} Read FAQ</a>
        </div>
    </section>
  `;
}

// --- Event Initialization & Observers ---
function setMobileDrawerOpen(open) {
  const drawer = document.getElementById("mobileDrawer");
  const backdrop = document.getElementById("mobileDrawerBackdrop");
  const toggle = document.getElementById("navToggle");
  if (!drawer || !backdrop || !toggle) return;

  drawer.classList.toggle("open", open);
  backdrop.classList.toggle("open", open);
  document.body.classList.toggle("drawer-open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  backdrop.setAttribute("aria-hidden", String(!open));
  toggle.setAttribute("aria-expanded", String(open));
}

function initGlobalEvents() {
  const progressBar = document.getElementById("scrollProgress");
  const scrollTopBtn = document.getElementById("scrollTop");
  const navToggle = document.getElementById("navToggle");
  const drawerClose = document.getElementById("mobileDrawerClose");
  const drawerBackdrop = document.getElementById("mobileDrawerBackdrop");
  const drawer = document.getElementById("mobileDrawer");

  // Mobile Hamburger Menu Logic
  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const isOpen = drawer && drawer.classList.contains("open");
      setMobileDrawerOpen(!isOpen);
    });
  }
  if (drawerClose) {
    drawerClose.addEventListener("click", () => setMobileDrawerOpen(false));
  }
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener("click", () => setMobileDrawerOpen(false));
  }
  if (drawer) {
    drawer.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => setMobileDrawerOpen(false));
    });
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setMobileDrawerOpen(false);
      closePreviewLightbox();
    } else if (e.key === "ArrowLeft") {
      stepPreviewLightbox(-1);
    } else if (e.key === "ArrowRight") {
      stepPreviewLightbox(1);
    }
  });

  const lightbox = document.getElementById("previewLightbox");
  const lightboxClose = document.getElementById("previewLightboxClose");
  const lightboxPrev = document.getElementById("previewLightboxPrev");
  const lightboxNext = document.getElementById("previewLightboxNext");
  if (lightboxClose) {
    lightboxClose.addEventListener("click", closePreviewLightbox);
  }
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => stepPreviewLightbox(-1));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => stepPreviewLightbox(1));
  }
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closePreviewLightbox();
    });
  }

  // Intercept internal clean path links for SPA navigation
  document.addEventListener("click", (e) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    const anchor = e.target.closest("a[href]");
    if (!anchor) return;
    if (anchor.target && anchor.target !== "_self") return;
    if (anchor.hasAttribute("download")) return;

    const rawHref = anchor.getAttribute("href") || "";
    if (!rawHref || rawHref.startsWith("#")) return;

    let targetUrl;
    try {
      targetUrl = new URL(anchor.href, window.location.href);
    } catch {
      return;
    }
    if (targetUrl.origin !== window.location.origin) return;
    if (SITE_BASE !== "/" && !targetUrl.pathname.startsWith(SITE_BASE)) return;

    e.preventDefault();
    if (targetUrl.pathname !== window.location.pathname || window.location.hash) {
      window.history.pushState({}, "", targetUrl.pathname);
      router();
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  // Scroll Logic
  window.addEventListener(
    "scroll",
    () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;

      if (progressBar)
        progressBar.style.width =
          (total > 0 ? ((scrolled / total) * 100).toFixed(1) : 0) + "%";
      if (scrollTopBtn)
        scrollTopBtn.classList.toggle("visible", scrolled > 400);
    },
    { passive: true },
  );

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" }),
    );
  }
}

let previewLightboxItems = [];
let previewLightboxIndex = 0;
let previewLightboxReturnFocus = null;

function collectPreviewLightboxItems() {
  previewLightboxItems = Array.from(
    document.querySelectorAll("[data-lightbox-src]"),
  ).map((el) => ({
    src: el.getAttribute("data-lightbox-src"),
    alt: el.getAttribute("data-lightbox-alt") || "PawGram preview",
  }));
}

function renderPreviewLightboxFrame() {
  const img = document.getElementById("previewLightboxImg");
  const prevBtn = document.getElementById("previewLightboxPrev");
  const nextBtn = document.getElementById("previewLightboxNext");
  const item = previewLightboxItems[previewLightboxIndex];
  if (!img || !item) return;

  img.src = item.src;
  img.alt = item.alt;

  const hasMultiple = previewLightboxItems.length > 1;
  if (prevBtn) prevBtn.hidden = !hasMultiple;
  if (nextBtn) nextBtn.hidden = !hasMultiple;
}

function openPreviewLightbox(src, alt, triggerEl = null) {
  const lightbox = document.getElementById("previewLightbox");
  const img = document.getElementById("previewLightboxImg");
  if (!lightbox || !img || !src) return;

  collectPreviewLightboxItems();
  const idx = previewLightboxItems.findIndex((item) => item.src === src);
  previewLightboxIndex = idx >= 0 ? idx : 0;
  if (idx < 0) {
    previewLightboxItems = [{ src, alt: alt || "PawGram preview" }];
  }
  previewLightboxReturnFocus = triggerEl || document.activeElement;

  renderPreviewLightboxFrame();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");

  const closeBtn = document.getElementById("previewLightboxClose");
  if (closeBtn) closeBtn.focus();
}

function stepPreviewLightbox(delta) {
  const lightbox = document.getElementById("previewLightbox");
  if (
    !lightbox ||
    !lightbox.classList.contains("open") ||
    previewLightboxItems.length <= 1
  ) {
    return;
  }
  const len = previewLightboxItems.length;
  previewLightboxIndex = (previewLightboxIndex + delta + len) % len;
  renderPreviewLightboxFrame();
}

function closePreviewLightbox() {
  const lightbox = document.getElementById("previewLightbox");
  const img = document.getElementById("previewLightboxImg");
  if (!lightbox || !lightbox.classList.contains("open")) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  if (img) img.removeAttribute("src");
  if (
    previewLightboxReturnFocus &&
    typeof previewLightboxReturnFocus.focus === "function"
  ) {
    previewLightboxReturnFocus.focus();
  }
  previewLightboxReturnFocus = null;
}

function initPageInteractions() {
  const fadeEls = document.querySelectorAll(".fade-up");
  if (fadeEls.length) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px", threshold: 0.08 },
    );

    fadeEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add("visible");
      } else {
        io.observe(el);
      }
    });
  }

  document.querySelectorAll("[data-scroll-to]").forEach((btn) => {
    if (btn.dataset.scrollBound === "1") return;
    btn.dataset.scrollBound = "1";
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-scroll-to");
      const target = targetId ? document.getElementById(targetId) : null;
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
    if (btn.dataset.lightboxBound === "1") return;
    btn.dataset.lightboxBound = "1";
    btn.addEventListener("click", () => {
      openPreviewLightbox(
        btn.getAttribute("data-lightbox-src"),
        btn.getAttribute("data-lightbox-alt"),
        btn,
      );
    });
  });
}

// --- Routing Engine (Clean Path URLs + #hash fallback) ---
function normalizeWikiCategoryId(catId) {
  if (catId === "core") return "ci";
  return catId;
}

function stripSiteBase(pathname) {
  const raw = pathname || "/";
  if (SITE_BASE !== "/" && raw.startsWith(SITE_BASE)) {
    return raw.slice(SITE_BASE.length);
  }
  const baseNoTrailing = SITE_BASE.replace(/\/+$/, "");
  if (baseNoTrailing && raw === baseNoTrailing) {
    return "";
  }
  return raw;
}

function getRouteFromLocation() {
  const rawHash = (window.location.hash || "").replace(/^#\/?/, "").trim();
  if (rawHash) {
    const normalized = rawHash === "home" ? "" : rawHash;
    const cleanTarget = appHref(normalized ? `/${normalized}` : "/");
    if (window.history && typeof window.history.replaceState === "function") {
      window.history.replaceState({}, "", cleanTarget);
    }
    return normalized || "home";
  }

  const params = new URLSearchParams(window.location.search || "");
  const restored = params.get("r");
  if (restored) {
    const normalized = restored.replace(/^\/+|\/+$/g, "").trim();
    const cleanTarget = appHref(normalized ? `/${normalized}` : "/");
    if (window.history && typeof window.history.replaceState === "function") {
      window.history.replaceState({}, "", cleanTarget);
    }
    return !normalized || normalized === "home" || normalized === "index.html"
      ? "home"
      : normalized;
  }

  const rawPath = stripSiteBase(window.location.pathname || "/")
    .replace(/^\/+|\/+$/g, "")
    .trim();
  if (!rawPath || rawPath === "home" || rawPath === "index.html") {
    return "home";
  }
  return rawPath;
}

function updateCanonicalMetadata(fullRoute) {
  const pathPart = fullRoute === "home" ? "/" : `/${fullRoute}`;
  const fullUrl = `https://pawgram-meow.vercel.app${pathPart}`;
  const canonicalEl = document.querySelector('link[rel="canonical"]');
  const ogUrlEl = document.querySelector('meta[property="og:url"]');
  if (canonicalEl) canonicalEl.setAttribute("href", fullUrl);
  if (ogUrlEl) ogUrlEl.setAttribute("content", fullUrl);
}

function updateNavActiveState(fullRoute) {
  const parts = fullRoute.split("/").filter(Boolean);
  const root = parts[0] || "home";

  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    const targetPath = appHref(root === "home" ? "/" : `/${root}`);
    const exactPath = appHref(`/${fullRoute}`);
    const isActive = href === targetPath || href === exactPath;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (root === "wiki") {
    const catId = normalizeWikiCategoryId(parts[1]);
    if (parts.length >= 3 && wikiCategories[catId]) {
      const art = wikiCategories[catId].articles.find(
        (a) => a.id === parts[2],
      );
      if (art) {
        document.title = `PawGram – ${art.title} | Wiki`;
        return;
      }
    }
    if (parts.length >= 2 && wikiCategories[catId]) {
      document.title = `PawGram – ${wikiCategories[catId].name} | Wiki`;
      return;
    }
    document.title = "PawGram – Wiki";
    return;
  }

  const titleMap = {
    home: "Modified Instagram Client for Android",
    features: "Features",
    download: "Download",
  };
  document.title = `PawGram – ${titleMap[root] || titleMap.home}`;
}

function router() {
  const fullRoute = getRouteFromLocation();
  const parts = fullRoute.split("/").filter(Boolean);
  const root = parts[0] || "home";

  // Boot shell if empty
  if (!document.getElementById("nav-container").innerHTML) {
    document.getElementById("nav-container").innerHTML = renderNav(root);
    document.getElementById("footer-container").innerHTML = renderFooter();
    initGlobalEvents();
  }
  updateNavActiveState(fullRoute);
  updateCanonicalMetadata(fullRoute);
  setMobileDrawerOpen(false);
  closePreviewLightbox();

  // Determine active view content
  let content = "";
  if (root === "wiki") {
    if (parts.length === 1) {
      content = renderWikiHub();
    } else if (parts.length === 2) {
      const catId = normalizeWikiCategoryId(parts[1]);
      if (wikiCategories[catId]) {
        content = renderWikiCategory(catId);
      } else {
        content = renderWikiHub();
      }
    } else if (parts.length >= 3) {
      const catId = normalizeWikiCategoryId(parts[1]);
      const artId = parts[2];
      if (wikiCategories[catId]) {
        const article = wikiCategories[catId].articles.find(
          (a) => a.id === artId,
        );
        if (article) {
          content = renderWikiArticle(catId, artId);
        } else {
          content = renderWikiCategory(catId);
        }
      } else {
        content = renderWikiHub();
      }
    }
  } else if (pages[root]) {
    content = pages[root];
  } else {
    content = pages.home;
  }

  // Inject active page view
  document.getElementById("app-content").innerHTML = content;

  // Cleanup & Post-Render hooks
  window.scrollTo(0, 0);

  // Defer observation slightly to ensure DOM paints first
  setTimeout(() => {
    initPageInteractions();
    syncCiChangelogMounts();
    if (root === "download") loadDownloadNotice();
  }, 0);
}

// --- Application Boot ---
window.addEventListener("popstate", router);
window.addEventListener("hashchange", router);
document.addEventListener("DOMContentLoaded", router);
