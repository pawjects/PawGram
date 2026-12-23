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
  return host === "github.io" || host.endsWith(".github.io");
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
            <h3>${faIcon("fa-solid fa-bolt")} PawGram CI (Unclone)</h3>
          </div>
          <div class="track-tags">
            <span class="track-tag track-tag-accent">Frequent CI Updates</span>
            <span class="track-tag">Unclone Only</span>
          </div>
        </div>
        <ul class="track-list">
          <li>${faIcon("fa-solid fa-circle-check")}<span>Regular automated Instagram base updates (<code>armeabi-v7a</code> &amp; <code>arm64-v8a</code>)</span></li>
          <li>${faIcon("fa-solid fa-circle-check")}<span>Unlocked Developer Options &amp; Latest Metaconfig Flags</span></li>
          <li>${faIcon("fa-solid fa-circle-check")}<span>Injected Document Provider (unlocked config import/export folder)</span></li>
        </ul>
        <div class="track-note" role="note">
          ${faIcon("fa-solid fa-circle-info")}
          <span>iOS emojis and Clone builds are temporarily paused in CI builds until patcher stability is restored.</span>
        </div>
        ${
          compact
            ? `<div class="track-actions">
                <button type="button" class="btn btn-primary" data-scroll-to="downloadNotice">${faIcon("fa-solid fa-list-ul")} CI Release Changelog</button>
              </div>`
            : `<div class="ci-changelog-mount" data-ci-changelog="preview">
                <p class="notice-loading">Loading recent CI releases...</p>
              </div>
              <div class="track-actions">
                <a href="${appHref("/download")}" class="btn btn-primary">${faIcon("fa-solid fa-download")} Full CI Changelog</a>
                <a href="${appHref("/wiki/guides/config-guide")}" class="btn btn-secondary">${faIcon("fa-solid fa-file-lines")} Config Guide</a>
              </div>`
        }
      </article>

      <article class="track-card track-card-featured fade-up">
        <div class="track-head">
          <div class="track-title-row">
            <h3>${faIcon("fa-solid fa-paw")} PawGram X</h3>
          </div>
          <div class="track-tags">
            <span class="track-tag track-tag-accent">Full Feature Build</span>
            <span class="track-tag">Clone &amp; Unclone</span>
          </div>
        </div>
        <ul class="track-list">
          <li>${faIcon("fa-solid fa-circle-check")}<span>Ad removal across feed, stories, and reels</span></li>
          <li>${faIcon("fa-solid fa-circle-check")}<span>Ghost Mode (private story views, DMs, and typing status)</span></li>
          <li>${faIcon("fa-solid fa-circle-check")}<span>Material icons and native iOS emojis</span></li>
          <li>${faIcon("fa-solid fa-circle-check")}<span>Clone and Unclone package options</span></li>
        </ul>
        ${
          compact
            ? `<div class="track-actions">
                <button type="button" class="btn btn-primary" data-scroll-to="downloadNotice">${faIcon("fa-solid fa-arrow-up")} View Releases Above</button>
                <a href="${appHref("/wiki/comparison/matrix")}" class="btn btn-secondary">${faIcon("fa-solid fa-arrows-left-right")} Compare</a>
              </div>`
            : `<div class="track-actions">
                <a href="${appHref("/download")}" class="btn btn-primary">${faIcon("fa-solid fa-download")} Download PawGram X</a>
                <a href="${appHref("/wiki/comparison/matrix")}" class="btn btn-secondary">${faIcon("fa-solid fa-arrows-left-right")} Compare Tracks</a>
              </div>`
        }
      </article>
    </div>
  `;
}

const pages = {
  home: `
        <header class="hero fade-up">
            <h1>Clean Instagram for Android.<br><span>PawGram CI</span> &amp; PawGram X.</h1>
            <div class="btn-group">
                <a href="${appHref("/download")}" class="btn btn-primary">${faIcon("fa-solid fa-download")} Download Builds</a>
                <a href="${appHref("/features")}" class="btn btn-secondary">${faIcon("fa-solid fa-sliders")} Compare Features</a>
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
            <h2 class="section-title fade-up">Release Tracks</h2>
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
                    <div class="card-icon">${faIcon("fa-solid fa-ban")}</div>
                    <h3>Ad-Free Browsing (PawGram X)</h3>
                    <p>Strips sponsored feed cards, interrupting story ads, and promoted reels natively.</p>
                </div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-solid fa-eye-slash")}</div>
                    <h3>Ghost Mode (PawGram X)</h3>
                    <p>Watch stories, read DMs, and hide typing status privately without sending receipts.</p>
                </div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-solid fa-face-smile")}</div>
                    <h3>iOS Emojis &amp; Material Icons</h3>
                    <p>Apple Color Emoji rendering and clean Material icons on PawGram X (temporarily paused on CI while the patcher stabilizes).</p>
                </div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-solid fa-folder-open")}</div>
                    <h3>Developer Options &amp; Config Access</h3>
                    <p>Unlocked Developer Options and Document Provider support for importing and exporting MobileConfig backups on both CI and X.</p>
                </div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-brands fa-android")}</div>
                    <h3>Clone &amp; Unclone Packaging</h3>
                    <p>PawGram CI ships as Unclone only for fast automated builds; PawGram X supports both Clone and Unclone installs.</p>
                </div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-brands fa-telegram")}</div>
                    <h3>PawDownloader Integration</h3>
                    <p>Save posts, carousels, and reels via the companion PawDownloader bot (<strong>@PawDownloaderRobot</strong>).</p>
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
            <h2 class="section-title fade-up">Release Tracks</h2>
            ${renderReleaseTracksSection(true)}
        </section>
        <section class="features">
            <h2 class="section-title fade-up">Archive &amp; Community</h2>
            <div class="grid">
                <div class="version-history-container fade-up" id="versionHistory"></div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-brands fa-telegram")}</div>
                    <h3>Telegram Channel (@pawgramapp)</h3>
                    <p>CI build drops, PawGram X release notes, and support.</p>
                    <div class="btn-group">
                        <a href="https://t.me/pawgramapp" target="_blank" rel="noopener" class="btn btn-secondary">${faIcon("fa-brands fa-telegram")} Open @pawgramapp</a>
                    </div>
                </div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-brands fa-telegram")}</div>
                    <h3>PawDownloader (@PawDownloaderRobot)</h3>
                    <p>Save Instagram reels, stories, and posts via Telegram.</p>
                    <div class="btn-group">
                        <a href="https://t.me/PawDownloaderRobot" target="_blank" rel="noopener" class="btn btn-secondary">${faIcon("fa-brands fa-telegram")} Open @PawDownloaderRobot</a>
                    </div>
                </div>
                <div class="card fade-up">
                    <div class="card-icon">${faIcon("fa-brands fa-github")}</div>
                    <h3>GitHub Repository</h3>
                    <p>Patch references, CI workflows, and config documentation.</p>
                    <div class="btn-group">
                        <a href="https://github.com/pawjects/PawGram" target="_blank" rel="noopener" class="btn btn-secondary">${faIcon("fa-solid fa-terminal")} View Repository</a>
                    </div>
                </div>
            </div>
        </section>
        <section class="community fade-up">
            <h2>Before you install</h2>
            <p>Back up <code>mc_overrides.json</code> before switching tracks. Uninstall stock Instagram before installing <strong>PawGram CI (Unclone)</strong> to avoid signature conflicts.</p>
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
  title: "Base Update + iOS Emojis",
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

// --- Live GitHub Releases CI Changelog (PawGram CI) ---
const RELEASES_PROXY_URL = assetHref("api/releases");
const GITHUB_RELEASES_API_URL =
  "https://api.github.com/repos/pawjects/PawGram/releases?per_page=15";
const GITHUB_RELEASES_FALLBACK_PAGE =
  "https://github.com/pawjects/PawGram/releases";
const GITHUB_RELEASES_CACHE_KEY = "pawgram_gh_ci_releases_v3";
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
  let arm64 = null;
  let arm32 = null;
  const others = [];

  for (const asset of assets) {
    if (!asset || typeof asset !== "object") continue;
    const name = String(asset.name || "").trim();
    const url = String(asset.browser_download_url || "").trim();
    if (!name.toLowerCase().endsWith(".apk") || !isSafeHttpsUrl(url)) continue;

    const entry = {
      name,
      url,
      sizeBytes: Number(asset.size) || 0,
      sizeFormatted: formatFileSizeMb(asset.size),
      buildVersion: extractInternalBuildVersion(name),
    };

    if (/(?:arm64[-_]?v8a|armv8a|\bv8a\b)/i.test(name) && !arm64) {
      arm64 = {
        ...entry,
        arch: "arm64-v8a",
        shortLabel: "arm64-v8a",
      };
    } else if (
      /(?:armabi[-_]?v7a|armeabi[-_]?v7a|armv7a|\bv7a\b)/i.test(name) &&
      !arm32
    ) {
      arm32 = {
        ...entry,
        arch: "armabi-v7a",
        shortLabel: "armabi-v7a",
      };
    } else {
      others.push({
        ...entry,
        arch: "apk",
        shortLabel: name,
      });
    }
  }

  const all = [arm64, arm32, ...others].filter(Boolean);
  const internalVersion =
    (arm64 && arm64.buildVersion) ||
    (arm32 && arm32.buildVersion) ||
    (others[0] && others[0].buildVersion) ||
    "";

  return { arm64, arm32, others, all, internalVersion };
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
    arm32: mapped.arm32,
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
          <span>Unable to reach GitHub Releases right now. Download CI APKs directly on GitHub.</span>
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

function formatGitHubReleaseBody(rawBody) {
  const normalized = String(rawBody || "")
    .replace(/\r\n?/g, "\n")
    .trim();
  if (!normalized) {
    return '<span class="dl-release-body-empty">No release notes provided for this build.</span>';
  }
  const escaped = escapeHtml(normalized);
  return escaped
    .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`\n]+)`/g, "<code>$1</code>")
    .replace(/\n/g, "<br>");
}

function getDownloadAssetDisplayLabel(asset) {
  if (asset.arch === "arm64-v8a") return "Download arm64-v8a (64-bit)";
  if (asset.arch === "armabi-v7a") return "Download armeabi-v7a (32-bit)";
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
  const assetCount = Array.isArray(release.assets) ? release.assets.length : 0;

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
          ${assetCount ? `<span>${assetCount} APK${assetCount === 1 ? "" : "s"}</span>` : ""}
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

// --- PawGram CI & PawGram X Wiki Documentation ---
const wikiCategories = {
  ci: {
    id: "ci",
    name: "PawGram CI",
    icon: "fa-solid fa-bolt",
    badge: "Automated Track",
    color: "var(--ig-orange)",
    tagline:
      "Frequent automated Unclone builds with Developer Options and Document Provider.",
    description:
      "PawGram CI provides frequent automated Instagram Alpha builds (arm64-v8a and armeabi-v7a) synced to GitHub Releases with unlocked Developer Options, latest Metaconfig flags, and Document Provider support.",
    articles: [
      {
        id: "overview",
        title: "PawGram CI Overview",
        icon: "fa-solid fa-bolt",
        readTime: "2 min read",
        shortDesc:
          "Automated Unclone build pipeline, architecture splits, and current status.",
        content: `
          <h2>Automated Unclone Track</h2>
          <p>PawGram CI ships frequent automated Instagram Alpha builds for Android (<code>arm64-v8a</code> and <code>armeabi-v7a</code>), synced automatically to GitHub Releases and the Download hub.</p>

          <div class="wiki-callout info">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-circle-info")}</div>
            <p><strong>Current Pipeline Status:</strong> Native iOS emojis and Clone builds are temporarily paused on CI builds while the patcher pipeline is stabilized. PawGram CI ships as <strong>Unclone</strong> (<code>com.instagram.android</code>).</p>
          </div>

          <h2>What Is Included in CI Builds</h2>
          <ul>
            <li><strong>Frequent Base Updates:</strong> Tracked directly against upstream Instagram Alpha builds without waiting for manual monthly releases.</li>
            <li><strong>Developer Options Unlocked:</strong> Long-press the bottom Home tab to open Meta's internal settings and Metaconfig flags.</li>
            <li><strong>Document Provider Injected:</strong> Access <code>data/files/mobileconfig/</code> directly from your Android Files app without root.</li>
            <li><strong>Split Architectures:</strong> Dedicated <code>arm64-v8a</code> (64-bit) and <code>armeabi-v7a</code> (32-bit) APKs.</li>
          </ul>
        `,
      },
      {
        id: "developer-options",
        title: "Developer Options & MetaConfig",
        icon: "fa-solid fa-terminal",
        readTime: "3 min read",
        shortDesc:
          "Open internal Alpha switches and override Metaconfig experiment flags.",
        content: `
          <h2>Unlocking Hidden Alpha Settings</h2>
          <p>Both PawGram CI and PawGram X unlock Instagram's hidden Developer Options panel, giving you direct access to internal switches and MobileConfig experiment flags.</p>

          <div class="wiki-callout tip">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-lightbulb")}</div>
            <p><strong>How to Open:</strong> Long-press the <strong>Home icon</strong> in PawGram's bottom navigation bar to launch Developer Options immediately.</p>
          </div>

          <h2>What You Can Adjust</h2>
          <ul>
            <li><strong>MetaConfig Overrides:</strong> Toggle unreleased features, UI layouts, and quality experiments.</li>
            <li><strong>Media &amp; Upload Settings:</strong> Inspect media bitrate, resolution, and prefetch parameters.</li>
            <li><strong>Debug &amp; Telemetry Views:</strong> View build timestamps, version info, and experiment states.</li>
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
          <p>Modern Android versions restrict direct access to <code>/data/data/</code>. PawGram injects a system <strong>Document Provider</strong> so standard file managers can open PawGram's internal directory directly.</p>

          <div class="wiki-callout info">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-folder-open")}</div>
            <p><strong>Supported File Managers:</strong> Use Android's built-in <strong>Files</strong> app, <strong>MT Manager</strong>, or <strong>Material Files</strong> and pick the PawGram / Instagram storage provider from the sidebar.</p>
          </div>

          <h2>Primary Use Cases</h2>
          <ul>
            <li>Exporting your active <code>mc_overrides.json</code> preset before updating tracks</li>
            <li>Importing community Metaconfig presets into <code>data/files/mobileconfig/</code></li>
            <li>Clearing stale overrides quickly without ADB or root</li>
          </ul>
        `,
      },
      {
        id: "unclone-install",
        title: "Unclone Installation & Signatures",
        icon: "fa-brands fa-android",
        readTime: "2 min read",
        shortDesc:
          "Avoid signature conflicts when installing PawGram CI over stock Instagram.",
        content: `
          <h2>Package Identifier Behavior</h2>
          <p>PawGram CI uses the standard Instagram package name (<code>com.instagram.android</code>) so system links and Android integrations route cleanly. Because PawGram APKs use a community signing key, Android will reject installing CI over official Play Store Instagram.</p>

          <div class="wiki-callout orange">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-triangle-exclamation")}</div>
            <p><strong>Before Updating from Stock:</strong> Back up any <code>mc_overrides.json</code> file, uninstall stock Instagram completely, and then install the matching <code>arm64-v8a</code> or <code>armeabi-v7a</code> PawGram CI APK.</p>
          </div>

          <h2>Upgrading Existing CI Builds</h2>
          <ul>
            <li>Once PawGram CI is installed, newer CI builds share the same signing certificate and install cleanly as in-place updates.</li>
            <li>Most modern Android phones (2018+) use <code>arm64-v8a</code>; choose <code>armeabi-v7a</code> only for legacy 32-bit hardware.</li>
          </ul>
        `,
      },
    ],
  },
  x: {
    id: "x",
    name: "PawGram X",
    icon: "fa-solid fa-paw",
    badge: "Full Feature Track",
    color: "var(--accent)",
    tagline:
      "Full-featured builds with Ad Removal, Ghost Mode, Material icons, iOS emojis, and Clone support.",
    description:
      "PawGram X is the full-feature release track featuring ad removal, Ghost Mode privacy controls, Material icons, native iOS emojis, and both Clone and Unclone packages.",
    articles: [
      {
        id: "overview",
        title: "PawGram X Overview",
        icon: "fa-solid fa-paw",
        readTime: "2 min read",
        shortDesc:
          "Full-featured track scope, Clone support, and privacy tools.",
        content: `
          <h2>The Complete Patch Set</h2>
          <p>PawGram X pairs Instagram Alpha with the full PawGram patch suite—including ad blocking, Ghost Mode privacy controls, Material UI icons, native iOS emojis, and side-by-side Clone packaging.</p>

          <div class="wiki-callout purple">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-paw")}</div>
            <p><strong>Clone &amp; Unclone Options:</strong> Unlike the Unclone-only CI track, PawGram X supports both Clone (<code>paw.instagram.android</code>) and Unclone (<code>com.instagram.android</code>) builds.</p>
          </div>

          <h2>Included in PawGram X</h2>
          <ul>
            <li><strong>Ad Removal:</strong> Removes sponsored posts, story ads, and promoted reels natively.</li>
            <li><strong>Ghost Mode:</strong> Watch stories, read DMs, and hide typing indicators privately.</li>
            <li><strong>iOS Emojis &amp; Material Icons:</strong> Native Apple Color Emoji rendering and Material icon styling.</li>
            <li><strong>Developer Options &amp; Document Provider:</strong> Full Metaconfig access and <code>mc_overrides.json</code> support.</li>
          </ul>
        `,
      },
      {
        id: "ad-blocking",
        title: "Ad-Free Browsing",
        icon: "fa-solid fa-ban",
        readTime: "2 min read",
        shortDesc:
          "Native suppression of sponsored feed cards, story ads, and promoted reels.",
        content: `
          <h2>Distraction-Free Feed, Stories &amp; Reels</h2>
          <p>PawGram X strips sponsored injections natively at the client level before feed units or story ads are instantiated.</p>

          <div class="wiki-callout tip">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-shield-halved")}</div>
            <p><strong>Native Filtering:</strong> No external VPNs, private DNS lists, or root hooks are needed.</p>
          </div>

          <h2>What Is Filtered</h2>
          <ul>
            <li><strong>Sponsored Feed Posts:</strong> Marketing posts and carousel ads in the home timeline.</li>
            <li><strong>Story Ads:</strong> Ad cards injected between followed stories.</li>
            <li><strong>Promoted Reels:</strong> Sponsored reels units across the Reels feed.</li>
          </ul>
        `,
      },
      {
        id: "ghost-mode",
        title: "Ghost Mode (Stories, DMs & Typing)",
        icon: "fa-solid fa-eye-slash",
        readTime: "2 min read",
        shortDesc:
          "Private story views, suppressed DM read receipts, and hidden typing status.",
        content: `
          <h2>Client-Side Stealth Controls</h2>
          <p>Ghost Mode in PawGram X blocks outgoing read-receipt and activity signals while letting you browse normally.</p>

          <div class="wiki-callout purple">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-eye-slash")}</div>
            <p><strong>Local Signal Suppression:</strong> Read receipts and typing indicators are withheld client-side before leaving the app.</p>
          </div>

          <h2>Stealth Features</h2>
          <ul>
            <li><strong>Ghost Story Views:</strong> View stories without showing up in the viewer list.</li>
            <li><strong>Ghost DM Reading:</strong> Read incoming direct messages without triggering a Seen receipt.</li>
            <li><strong>Hidden Typing Status:</strong> Suppress the live typing indicator while composing replies.</li>
          </ul>
        `,
      },
      {
        id: "ios-emojis",
        title: "iOS Emojis & Material Icons",
        icon: "fa-solid fa-face-smile",
        readTime: "2 min read",
        shortDesc:
          "Apple Color Emoji rendering and Material icon styling without root.",
        content: `
          <h2>Consistent Typography Without Root</h2>
          <p>PawGram X injects Apple Color Emoji glyphs directly into the APK's font assets (<code>IGBetaUIv9_Regular.ttf</code>) alongside clean Material icons—no Magisk modules or system font changes required.</p>

          <div class="wiki-callout info">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-font")}</div>
            <p><strong>Note on CI vs X:</strong> Native iOS emojis are active on PawGram X and temporarily paused on PawGram CI while the automated patcher is updated.</p>
          </div>

          <h2>Where Emojis Apply</h2>
          <ul>
            <li>Direct Message chats, reactions, and notes</li>
            <li>Story text overlays, captions, and interactive stickers</li>
            <li>Comments, bios, and profile names</li>
          </ul>
        `,
      },
      {
        id: "clone-builds",
        title: "Clone & Unclone Packaging",
        icon: "fa-solid fa-copy",
        readTime: "2 min read",
        shortDesc:
          "Run PawGram X alongside official Instagram or replace it directly.",
        content: `
          <h2>Side-by-Side or Direct Install</h2>
          <p>PawGram X offers both <strong>Clone</strong> (<code>paw.instagram.android</code>) and <strong>Unclone</strong> (<code>com.instagram.android</code>) packages.</p>

          <div class="wiki-callout tip">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-circle-check")}</div>
            <p><strong>Isolated Clone Storage:</strong> Clone installs keep separate login sessions, cache, and <code>mc_overrides.json</code> data from official Instagram.</p>
          </div>

          <h2>Choosing a Variant</h2>
          <ul>
            <li><strong>Clone:</strong> Best if you want to keep Play Store Instagram installed side-by-side.</li>
            <li><strong>Unclone:</strong> Best if you want external Instagram links to open directly in PawGram X.</li>
          </ul>
        `,
      },
    ],
  },
  comparison: {
    id: "comparison",
    name: "Track Comparison",
    icon: "fa-solid fa-arrows-left-right",
    badge: "Matrix & Breakdown",
    color: "var(--ig-pink)",
    tagline:
      "Side-by-side breakdown of PawGram CI (Unclone) and PawGram X.",
    description:
      "Compare release cadence, Developer Options, Ghost Mode, Ad Removal, iOS emojis, and Clone support across both tracks.",
    articles: [
      {
        id: "matrix",
        title: "PawGram CI vs PawGram X Matrix",
        icon: "fa-solid fa-arrows-left-right",
        readTime: "2 min read",
        shortDesc:
          "Side-by-side breakdown of features, update cycles, and packaging.",
        content: `
          <h2>Choosing Your Track</h2>
          <p>Both tracks share unlocked Developer Options and Document Provider config access. Pick the track that matches what you prioritize.</p>

          <div class="wiki-callout info">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-paw")}</div>
            <p><strong>Summary:</strong> Use <strong>PawGram CI</strong> for the newest automated Instagram bases and fast CI drops. Use <strong>PawGram X</strong> for Ad Removal, Ghost Mode, Material icons, iOS emojis, and Clone support.</p>
          </div>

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
    tagline: "Config installation steps and frequently asked questions.",
    description:
      "Learn how to back up and apply mc_overrides.json configs and resolve common installation questions.",
    articles: [
      {
        id: "config-guide",
        title: "Apply Config File (mc_overrides.json)",
        icon: "fa-solid fa-file-lines",
        readTime: "3 min read",
        shortDesc:
          "Step-by-step guide to importing mc_overrides.json via Document Provider.",
        content: `
          <h2>Step-by-Step Instructions</h2>
          <p>Follow these steps to apply a custom Metaconfig overrides file on PawGram CI or PawGram X.</p>

          <h3>1. Download Your Preset</h3>
          <p>Save your desired config JSON file to your device (typically inside <em>Downloads</em>).</p>

          <h3>2. Open Document Provider</h3>
          <p>Open Android's built-in <strong>Files</strong> app (or <strong>MT Manager</strong> / <strong>Material Files</strong>) and select the <strong>PawGram / Instagram</strong> storage provider in the sidebar.</p>

          <h3>3. Navigate to the MobileConfig Folder</h3>
          <div class="wiki-code-block">data &rarr; files &rarr; mobileconfig</div>

          <h3>4. Replace &amp; Rename</h3>
          <p>Delete or back up any existing file in that folder, paste your preset, and rename it to:</p>
          <div class="wiki-code-block">mc_overrides.json</div>

          <div class="wiki-callout orange">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-triangle-exclamation")}</div>
            <p><strong>Backup Tip:</strong> Always copy out your existing <code>mc_overrides.json</code> before switching between PawGram CI and PawGram X.</p>
          </div>

          <h3>5. Force Stop &amp; Reopen</h3>
          <p>Open Android App Info for PawGram, tap <strong>Force Stop</strong>, and launch PawGram again to load the updated flags.</p>
        `,
      },
      {
        id: "faq",
        title: "Frequently Asked Questions (FAQ)",
        icon: "fa-solid fa-circle-question",
        readTime: "3 min read",
        shortDesc:
          "Answers about CI vs X, Unclone installs, Developer Options, and safety.",
        content: `
          <h2>Common Questions</h2>

          <h3>What is the difference between PawGram CI and PawGram X?</h3>
          <p><strong>PawGram CI</strong> delivers frequent automated Unclone builds with Developer Options and Document Provider unlocked. <strong>PawGram X</strong> adds Ad Removal, Ghost Mode, Material icons, native iOS emojis, and Clone + Unclone packaging.</p>

          <h3>Why did PawGram CI fail to install over Play Store Instagram?</h3>
          <p>Because PawGram CI ships as an Unclone build (<code>com.instagram.android</code>) signed with a different key. Back up your config and uninstall official Instagram before installing CI.</p>

          <h3>Why are iOS emojis and Clone builds missing from recent CI releases?</h3>
          <p>Both features are temporarily paused on the automated CI track while patcher stability is restored. Use PawGram X if you rely on iOS emojis or Clone builds.</p>

          <h3>How do I open Developer Options?</h3>
          <p>Long-press the <strong>Home icon</strong> on the bottom navigation bar to open Developer Options and Metaconfig settings.</p>

          <h3>Will using PawGram get my account banned?</h3>
          <p>PawGram focuses strictly on client-side UI, privacy, and configuration patches (ad suppression, Ghost Mode, iOS emojis, Developer Options). It does not automate follows, likes, or scraping.</p>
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
                    <th style="padding: 14px 18px; text-align: left; font-size: 0.9rem; color: var(--text);">Capability</th>
                    <th style="padding: 14px 18px; font-size: 0.9rem; color: var(--text);">${faIcon("fa-solid fa-bolt", "", "color: var(--accent); font-size: 15px;")} PawGram CI (Unclone)</th>
                    <th style="padding: 14px 18px; font-size: 0.9rem; color: var(--text);">${faIcon("fa-solid fa-paw", "", "color: var(--accent); font-size: 15px;")} PawGram X</th>
                </tr>
            </thead>
            <tbody style="font-size: 0.88rem;">
                <tr style="border-bottom: 1px solid var(--border);">
                    <td style="padding: 13px 18px; text-align: left; color: var(--muted); font-weight: 500;">Update Track</td>
                    <td style="padding: 13px 18px; color: var(--text); font-weight: 600;">Frequent CI Updates</td>
                    <td style="padding: 13px 18px; color: var(--text); font-weight: 600;">Regular Full Releases</td>
                </tr>
                <tr style="border-bottom: 1px solid var(--border);">
                    <td style="padding: 13px 18px; text-align: left; color: var(--muted); font-weight: 500;">Developer Options Unlocked</td>
                    <td style="padding: 13px 18px; color: var(--success);">${faIcon("fa-solid fa-check", "", "font-size: 15px;")}</td>
                    <td style="padding: 13px 18px; color: var(--success);">${faIcon("fa-solid fa-check", "", "font-size: 15px;")}</td>
                </tr>
                <tr style="border-bottom: 1px solid var(--border);">
                    <td style="padding: 13px 18px; text-align: left; color: var(--muted); font-weight: 500;">Document Provider (Config Folder)</td>
                    <td style="padding: 13px 18px; color: var(--success);">${faIcon("fa-solid fa-check", "", "font-size: 15px;")}</td>
                    <td style="padding: 13px 18px; color: var(--success);">${faIcon("fa-solid fa-check", "", "font-size: 15px;")}</td>
                </tr>
                <tr style="border-bottom: 1px solid var(--border);">
                    <td style="padding: 13px 18px; text-align: left; color: var(--muted); font-weight: 500;">Ad Removal</td>
                    <td style="padding: 13px 18px; color: var(--muted);">—</td>
                    <td style="padding: 13px 18px; color: var(--success);">${faIcon("fa-solid fa-check", "", "font-size: 15px;")}</td>
                </tr>
                <tr style="border-bottom: 1px solid var(--border);">
                    <td style="padding: 13px 18px; text-align: left; color: var(--muted); font-weight: 500;">Ghost Mode (DMs &amp; Stories)</td>
                    <td style="padding: 13px 18px; color: var(--muted);">—</td>
                    <td style="padding: 13px 18px; color: var(--success);">${faIcon("fa-solid fa-check", "", "font-size: 15px;")}</td>
                </tr>
                <tr style="border-bottom: 1px solid var(--border);">
                    <td style="padding: 13px 18px; text-align: left; color: var(--muted); font-weight: 500;">Material Icons</td>
                    <td style="padding: 13px 18px; color: var(--muted);">—</td>
                    <td style="padding: 13px 18px; color: var(--success);">${faIcon("fa-solid fa-check", "", "font-size: 15px;")}</td>
                </tr>
                <tr style="border-bottom: 1px solid var(--border);">
                    <td style="padding: 13px 18px; text-align: left; color: var(--muted); font-weight: 500;">Native iOS Emojis</td>
                    <td style="padding: 13px 18px; color: var(--warn); font-size: 0.8rem;">Temp. paused</td>
                    <td style="padding: 13px 18px; color: var(--success);">${faIcon("fa-solid fa-check", "", "font-size: 15px;")}</td>
                </tr>
                <tr>
                    <td style="padding: 13px 18px; text-align: left; color: var(--muted); font-weight: 500;">Package Options</td>
                    <td style="padding: 13px 18px; color: var(--muted);">Unclone Only</td>
                    <td style="padding: 13px 18px; color: var(--text); font-weight: 600;">Clone &amp; Unclone</td>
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
          <h2 class="section-title fade-up" style="margin-bottom: 0;">PawGram CI</h2>
          <a href="${appHref("/wiki/ci")}" class="btn btn-secondary fade-up" style="font-size: 0.88rem; padding: 10px 18px;">
            View All CI Articles ${faIcon("fa-solid fa-arrow-right")}
          </a>
        </div>
        <div class="grid">
            ${ciArticles}
        </div>
    </section>

    <section class="features">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; flex-wrap: wrap; gap: 12px;">
          <h2 class="section-title fade-up" style="margin-bottom: 0;">PawGram X</h2>
          <a href="${appHref("/wiki/x")}" class="btn btn-secondary fade-up" style="font-size: 0.88rem; padding: 10px 18px;">
            View All X Articles ${faIcon("fa-solid fa-arrow-right")}
          </a>
        </div>
        <div class="grid">
            ${xArticles}
        </div>
    </section>

    <section class="features">
        <h2 class="section-title fade-up">Track Comparison</h2>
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
    home: "Android Instagram Client (CI & X)",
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
