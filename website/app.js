// --- Application State & Data ---
function faIcon(iconClass, extraClass = "", extraStyle = "") {
  const cls = extraClass ? `${iconClass} ${extraClass}` : iconClass;
  const styleAttr = extraStyle ? ` style="${extraStyle}"` : "";
  return `<i class="${cls}" aria-hidden="true"${styleAttr}></i>`;
}

const navItems = [
  { id: "home", icon: "fa-solid fa-house", label: "Home" },
  { id: "features", icon: "fa-solid fa-star", label: "Features" },
  { id: "wiki", icon: "fa-solid fa-book-open", label: "Wiki" },
  { id: "download", icon: "fa-solid fa-download", label: "Download" },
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
          <li>${faIcon("fa-solid fa-circle-check")}<span>Regular automated Instagram base updates (<code>armabi-v7a</code> &amp; <code>arm64-v8a</code>)</span></li>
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
                <a href="#download" class="btn btn-primary">${faIcon("fa-solid fa-download")} Full CI Changelog</a>
                <a href="#wiki/guides/config-guide" class="btn btn-secondary">${faIcon("fa-solid fa-file-lines")} Config Guide</a>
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
                <a href="#wiki/comparison/matrix" class="btn btn-secondary">${faIcon("fa-solid fa-arrows-left-right")} Compare</a>
              </div>`
            : `<div class="track-actions">
                <a href="#download" class="btn btn-primary">${faIcon("fa-solid fa-download")} Download PawGram X</a>
                <a href="#wiki/comparison/matrix" class="btn btn-secondary">${faIcon("fa-solid fa-arrows-left-right")} Compare Tracks</a>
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
                <a href="#download" class="btn btn-primary">${faIcon("fa-solid fa-download")} Download Builds</a>
                <a href="#features" class="btn btn-secondary">${faIcon("fa-solid fa-sliders")} Compare Features</a>
            </div>
        </header>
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
                <a href="#download" class="btn btn-primary">${faIcon("fa-solid fa-download")} Open Download Hub</a>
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
                <a href="#wiki/guides/config-guide" class="btn btn-primary">${faIcon("fa-solid fa-file-lines")} Config Apply Guide</a>
                <a href="#features" class="btn btn-secondary">${faIcon("fa-solid fa-sliders")} Review Features</a>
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
        <a href="#${item.id}" class="nav-link${isActive ? " active" : ""}"${isActive ? ' aria-current="page"' : ""}>
            ${item.label}
        </a>`;
    })
    .join("");

  const mobileLinks = navItems
    .map((item) => {
      const isActive = item.id === activeId;
      return `
        <a href="#${item.id}" class="nav-link${isActive ? " active" : ""}"${isActive ? ' aria-current="page"' : ""}>
            ${faIcon(item.icon)}
            <span>${item.label}</span>
        </a>`;
    })
    .join("");

  return `
    <header class="top-nav">
        <div class="top-nav-inner">
            <a class="logo" href="#home" aria-label="PawGram Home">
                <img src="pawgram-icon.png" alt="PawGram" class="logo-icon" width="30" height="30" />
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
const GITHUB_RELEASES_API_URL =
  "https://api.github.com/repos/pawjects/PawGram/releases?per_page=10";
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

async function fetchCiReleasesInternal() {
  const cached = readCachedCiReleases(false);
  if (cached && cached.length > 0) {
    return { releases: cached, source: "cache" };
  }

  try {
    const res = await fetch(GITHUB_RELEASES_API_URL, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) {
      throw new Error(`GitHub API HTTP ${res.status}`);
    }
    const rawList = await res.json();
    if (!Array.isArray(rawList)) {
      throw new Error("Unexpected GitHub Releases response");
    }
    const parsed = resolveReleaseBaseVersions(
      rawList
        .filter((item) => item && !item.draft)
        .map(parseGitHubRelease)
        .filter(Boolean),
    );
    if (parsed.length > 0) {
      writeCachedCiReleases(parsed);
      return { releases: parsed, source: "live" };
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
  if (asset.arch === "arm64-v8a") return "Download arm64-v8a (armv8a)";
  if (asset.arch === "armabi-v7a") return "Download armeabi-v7a (armv7a)";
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
    fetch("release-config.json", { cache: "no-store" }).then((res) => {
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

// --- PawGram & PawGram X Wiki Ecosystem Data ---
const wikiCategories = {
  core: {
    id: "core",
    name: "PawGram Core",
    icon: "fa-solid fa-paw",
    badge: "Mainline Edition",
    color: "var(--ig-orange)",
    tagline: "The stable, refined Instagram Alpha build for daily Android use.",
    description:
      "PawGram Core is built on the official Instagram Alpha channel with aesthetic refinements, native iOS emoji injection, ad-free browsing, developer options, and independent clone packaging.",
    articles: [
      {
        id: "overview",
        title: "PawGram Core Overview",
        icon: "fa-solid fa-paw",
        readTime: "2 min read",
        shortDesc:
          "Mainline release foundation, design philosophy, and performance goals.",
        content: `
          <h2>The Daily-Driver Client</h2>
          <p>PawGram Core represents the foundation of the PawGram project: a clean, performance-first Android client based directly on the official Instagram Alpha channel. It is engineered specifically for users who want refined aesthetics, buttery-smooth animations, and power-user developer tools without sacrificing system stability or daily battery life.</p>
          
          <div class="wiki-callout info">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-circle-info")}</div>
            <p><strong>Weekly Release Cadence:</strong> PawGram Core is updated weekly to incorporate upstream Instagram Alpha optimizations while continuously maintaining our custom patch set.</p>
          </div>

          <h2>Key Architectural Goals</h2>
          <ul>
            <li><strong>Minimal Footprint:</strong> Zero third-party ad tracking, unwanted bloat, or background analytics telemetry.</li>
            <li><strong>Visual Polish:</strong> High-fidelity iOS aesthetic parity, native iOS emoji glyph rendering, and smooth frame transitions.</li>
            <li><strong>Universal Architecture:</strong> Full compatibility with both ARMv7 (32-bit legacy) and ARM64 (64-bit modern) devices.</li>
            <li><strong>Sandbox Isolation:</strong> Installed under a separate package identifier so you can keep and compare your official Instagram app side-by-side.</li>
          </ul>
        `,
      },
      {
        id: "ad-blocking",
        title: "Ad-Free Experience",
        icon: "fa-solid fa-ban",
        readTime: "2 min read",
        shortDesc:
          "Native suppression of sponsored feed posts, story ads, and video promotions.",
        content: `
          <h2>Distraction-Free Feed & Stories</h2>
          <p>Traditional Instagram feeds are heavily saturated with sponsored posts, interruptive story advertisements, and algorithmic marketing promotions. PawGram strips these injections natively at the application level.</p>

          <div class="wiki-callout tip">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-shield-halved")}</div>
            <p><strong>Zero Interruption:</strong> Ad suppression happens before views are instantiated, conserving mobile bandwidth and accelerating timeline scrolling speeds.</p>
          </div>

          <h2>What is Filtered?</h2>
          <ul>
            <li><strong>Sponsored Timeline Posts:</strong> Marketing posts and carousel ads in the main feed are completely omitted.</li>
            <li><strong>Story Advertisements:</strong> Video and image ads between stories are smoothly bypassed.</li>
            <li><strong>Suggested Reels Promotions:</strong> Reels feeds are cleaned of sponsored injection units.</li>
          </ul>
        `,
      },
      {
        id: "developer-options",
        title: "Developer Options & Internal Menus",
        icon: "fa-solid fa-terminal",
        readTime: "3 min read",
        shortDesc:
          "Access Meta's internal alpha switches and developer preferences.",
        content: `
          <h2>Unlocking Hidden Alpha Settings</h2>
          <p>PawGram hooks into internal user session verifications to force-unlock Meta's hidden Developer Options menu. This unlocks deep client-side toggles normally restricted to internal Meta test teams.</p>

          <div class="wiki-callout tip">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-lightbulb")}</div>
            <p><strong>How to Access:</strong> Simply long-press the <strong>Home icon</strong> on PawGram's bottom navigation bar. The Developer Options panel will immediately open.</p>
          </div>

          <h2>What You Can Configure</h2>
          <ul>
            <li><strong>MetaConfig Flags:</strong> Modify internal experiment parameters and test upcoming feature flags.</li>
            <li><strong>UI Customization:</strong> Switch between different layout prototypes and experimental navigation bars.</li>
            <li><strong>Performance & Caching:</strong> Adjust image cache limits, video prefetch thresholds, and render buffer sizes.</li>
            <li><strong>Debug Overlays:</strong> Inspect frame rendering metrics and network latency.</li>
          </ul>
        `,
      },
      {
        id: "ios-emojis",
        title: "Native iOS Emojis & Typography",
        icon: "fa-solid fa-face-smile",
        readTime: "2 min read",
        shortDesc:
          "Apple Color Emoji integration across chats, comments, and stories without root.",
        content: `
          <h2>Apple Color Emoji on Android</h2>
          <p>Android devices often render system emojis differently across OEMs (Samsung, Xiaomi, Google Pixel, etc.), causing mismatched expressions and layout bugs. PawGram replaces Instagram's default font resource with Apple Color Emoji glyphs directly inside the APK.</p>

          <div class="wiki-callout info">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-font")}</div>
            <p><strong>Byte-Level Replacement:</strong> Injected directly into <code>IGBetaUIv9_Regular.ttf</code> in the APK assets. No root access, Magisk modules, or third-party font keyboards are required.</p>
          </div>

          <h2>Where Do iOS Emojis Appear?</h2>
          <ul>
            <li>Direct Message chat bubbles and reactions</li>
            <li>Story captions, stickers, and interactive question boxes</li>
            <li>Timeline comments and comment replies</li>
            <li>User profile bios and display names</li>
          </ul>
        `,
      },
      {
        id: "clone-builds",
        title: "Clone App Package Architecture",
        icon: "fa-solid fa-copy",
        readTime: "2 min read",
        shortDesc: "Isolated package namespaces for side-by-side installation.",
        content: `
          <h2>Coexist with Official Instagram</h2>
          <p>PawGram is compiled with an independent application package name: <code>paw.instagram.android</code>. This provides complete sandbox separation from the official Google Play release.</p>

          <div class="wiki-callout tip">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-circle-check")}</div>
            <p><strong>Independent Data Storage:</strong> PawGram keeps its own cache, authentication credentials, and database files. You can safely run both applications simultaneously on the same device.</p>
          </div>

          <h2>Architecture Support</h2>
          <ul>
            <li><strong>ARMv7 (32-bit):</strong> Specially optimized for older and low-spec Android devices to ensure lightweight memory consumption.</li>
            <li><strong>ARM64 (64-bit):</strong> Compiled with full 64-bit native binaries for peak rendering speeds and high refresh rates on modern devices.</li>
          </ul>
        `,
      },
    ],
  },
  x: {
    id: "x",
    name: "PawGram X",
    icon: "fa-solid fa-flask",
    badge: "Experimental Edition",
    color: "var(--accent)",
    tagline:
      "The bleeding-edge testbed with Ghost modes and advanced MetaConfig flags.",
    description:
      "PawGram X is our experimental branch exploring advanced configuration hooks, MetaConfig overrides, stealth Ghost reading tools, and monthly updates for power users.",
    articles: [
      {
        id: "overview",
        title: "PawGram X Overview",
        icon: "fa-solid fa-flask",
        readTime: "2 min read",
        shortDesc:
          "Experimental branch scope, release schedule, and power-user focus.",
        content: `
          <h2>Pushing the Boundaries of Customization</h2>
          <p>PawGram X is the dedicated testing ground for experimental features, unconventional patches, and power-user configurations. While PawGram Core focuses on daily-driver rock-solid stability, PawGram X explores advanced privacy enhancements, font options, and MetaConfig tools.</p>

          <div class="wiki-callout purple">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-flask")}</div>
            <p><strong>Monthly Release Cadence:</strong> PawGram X follows a monthly cycle to allow thorough development, validation, and testing of complex bytecode modifications.</p>
          </div>

          <h2>What PawGram X Adds:</h2>
          <ul>
            <li><strong>MetaConfig Flag Overrides:</strong> Apply preconfigured flag files to modify server-controlled behaviors.</li>
            <li><strong>Ghost Mode:</strong> Read incoming DMs and view stories without transmitting read receipts.</li>
            <li><strong>Custom Story Fonts:</strong> Unlock additional font faces for creative story creation.</li>
            <li><strong>Config Import/Export:</strong> Export your active configuration and share presets with others.</li>
          </ul>
        `,
      },
      {
        id: "metaconfig-flags",
        title: "MetaConfig Flags & Experimentation",
        icon: "fa-solid fa-sliders",
        readTime: "3 min read",
        shortDesc: "Deep server-side flag overrides and UI experimentation.",
        content: `
          <h2>Controlling Instagram's Internal Engine</h2>
          <p>Instagram uses a client configuration system called <em>MobileConfig</em> (MetaConfig) to remotely toggle features, UI layouts, and test algorithms. PawGram X gives users the ability to override these parameters directly via <code>mc_overrides.json</code>.</p>

          <div class="wiki-callout purple">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-gear")}</div>
            <p><strong>Custom Overrides:</strong> Store custom JSON configs inside <code>/data/files/mobileconfig/mc_overrides.json</code> to persist your preferred flag state across reboots.</p>
          </div>

          <h2>Popular MetaConfig Capabilities:</h2>
          <ul>
            <li>Enabling unreleased UI designs and layout refreshes</li>
            <li>Adjusting media bitrate limits and video upload qualities</li>
            <li>Toggling experimental feed sorting and navigation controls</li>
          </ul>
        `,
      },
      {
        id: "ghost-mode",
        title: "Ghost DM & Stealth Story Viewing",
        icon: "fa-solid fa-eye-slash",
        readTime: "2 min read",
        shortDesc: "Unseen message reading and incognito story viewing.",
        content: `
          <h2>Client-Side Stealth Controls</h2>
          <p>Ghost Mode in PawGram X provides experimental privacy controls designed to prevent the client from sending interaction signals back to Meta's servers.</p>

          <div class="wiki-callout purple">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-eye-slash")}</div>
            <p><strong>Read Receipt Suppression:</strong> When enabled, opening direct messages will not dispatch a "Seen" status notification to the sender.</p>
          </div>

          <h2>Stealth Features:</h2>
          <ul>
            <li><strong>Ghost Story View:</strong> Watch friends' stories without your profile appearing in their viewer list.</li>
            <li><strong>Ghost Direct Message:</strong> Read incoming messages privately without marking them as opened.</li>
            <li><strong>Safe Client Execution:</strong> Works entirely client-side by withholding outgoing telemetry packets.</li>
          </ul>
        `,
      },
      {
        id: "story-fonts",
        title: "Premium Story Fonts Unlock",
        icon: "fa-solid fa-font",
        readTime: "2 min read",
        shortDesc: "Creative typography options unlocked in the Story editor.",
        content: `
          <h2>Expanded Creative Typography</h2>
          <p>In standard Instagram, many story fonts and typographic styles are region-restricted, device-locked, or hidden behind server-side A/B tests. PawGram X force-unlocks the full palette of story fonts for all users.</p>

          <div class="wiki-callout purple">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-pen-nib")}</div>
            <p><strong>Express Yourself:</strong> Access creative typefaces, elegant scripts, and distinct headline fonts directly in your story editor toolbar.</p>
          </div>

          <h2>Benefits:</h2>
          <ul>
            <li>Full story font carousel unlocked globally</li>
            <li>Consistent typography rendering for stories</li>
            <li>Custom background styling options enabled</li>
          </ul>
        `,
      },
      {
        id: "config-management",
        title: "Config Import & Export",
        icon: "fa-solid fa-folder-open",
        readTime: "2 min read",
        shortDesc: "Backup and restore custom MetaConfig configurations.",
        content: `
          <h2>Share and Migrate Setups</h2>
          <p>Manually adjusting dozens of MetaConfig flags can be tedious. PawGram X includes built-in config import and export handling, making it effortless to backup or share your preferred setups.</p>

          <div class="wiki-callout tip">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-file-export")}</div>
            <p><strong>One-Click Sharing:</strong> Export your tuned flags to a clean JSON file and share it with friends in the PawGram Telegram community.</p>
          </div>

          <h2>Workflow:</h2>
          <ul>
            <li><strong>Export:</strong> Save your active modifications into a portable backup file.</li>
            <li><strong>Import:</strong> Load community-curated presets to instantly activate recommended flag sets.</li>
          </ul>
        `,
      },
    ],
  },
  comparison: {
    id: "comparison",
    name: "Feature Comparison",
    icon: "fa-solid fa-arrows-left-right",
    badge: "Matrix & Breakdown",
    color: "var(--ig-pink)",
    tagline:
      "Comprehensive side-by-side comparison between Core and X editions.",
    description:
      "Evaluate features, update cadence, stability expectations, and choose the edition that fits your everyday usage.",
    articles: [
      {
        id: "matrix",
        title: "Core vs PawGram X Comparison Matrix",
        icon: "fa-solid fa-arrows-left-right",
        readTime: "3 min read",
        shortDesc:
          "Side-by-side breakdown of features, update cycles, and differences.",
        content: `
          <h2>Which Build is Right for You?</h2>
          <p>Both PawGram Core and PawGram X share the same high-performance base, but they serve different user preferences. Review the side-by-side breakdown below to find your ideal match.</p>

          <div class="wiki-callout info">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-paw")}</div>
            <p><strong>Summary Recommendation:</strong> Choose <strong>PawGram Core</strong> if you want a reliable daily driver with weekly updates, ad removal, and iOS emojis. Choose <strong>PawGram X</strong> if you love tweaking MetaConfig flags and want experimental Ghost modes.</p>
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
    tagline: "Step-by-step installation guides and frequently asked questions.",
    description:
      "Learn how to apply custom config overrides and find verified answers to common questions about PawGram.",
    articles: [
      {
        id: "config-guide",
        title: "Guide to Apply Config File (mc_overrides.json)",
        icon: "fa-solid fa-file-lines",
        readTime: "3 min read",
        shortDesc: "Step-by-step instructions for placing custom config files.",
        content: `
          <h2>Step-by-Step Instructions</h2>
          <p>Follow these steps to properly install and apply your custom configuration file to PawGram.</p>

          <h3>1. Download the Config File</h3>
          <p>Download your desired config file and save it locally on your device (usually saved in your <em>Downloads</em> folder).</p>

          <h3>2. Install Required File Manager</h3>
          <p>To access application internal data folders, you will need a capable file manager such as <strong>Files App</strong> or <strong>MT Manager</strong>.</p>

          <h3>3. Locate and Copy the File</h3>
          <p>Open your file manager, locate the downloaded configuration file, and copy it to your clipboard.</p>

          <h3>4. Navigate to PawGram Directory</h3>
          <p>Navigate to PawGram's internal configuration folder by following this exact path:</p>
          <div class="wiki-code-block">PawGram &rarr; data &rarr; files &rarr; mobileconfig</div>

          <h3>5. Rename the File</h3>
          <p>Paste the file and rename it to:</p>
          <div class="wiki-code-block">mc_overrides.json</div>

          <div class="wiki-callout orange">
            <div class="wiki-callout-icon">${faIcon("fa-solid fa-triangle-exclamation")}</div>
            <p><strong>Important:</strong> If an older <code>mc_overrides.json</code> already exists in this folder, delete it before renaming the new one to prevent conflicts.</p>
          </div>

          <h3>6. Apply Changes and Restart</h3>
          <p>Go to your Android App Info settings, <strong>Force Stop</strong> PawGram, and reopen the application. Your custom settings are now active!</p>
        `,
      },
      {
        id: "faq",
        title: "Frequently Asked Questions (FAQ)",
        icon: "fa-solid fa-circle-question",
        readTime: "4 min read",
        shortDesc: "Answers about clone safety, outdated popups, and emojis.",
        content: `
          <h2>Common Questions & Solutions</h2>

          <h3>Can I use PawGram alongside the official Instagram app?</h3>
          <p>Yes! PawGram is compiled as a clone package (<code>paw.instagram.android</code>). This isolates its data and installation from the official app, allowing you to run both safely on the same device.</p>

          <h3>I'm seeing an "App is outdated" popup. What do I do?</h3>
          <p>PawGram includes a specific modification that bypasses the base outdated popup. If you ever see this notice, simply ensure you have installed the latest update from our Telegram channel.</p>

          <h3>How do I access hidden Alpha features?</h3>
          <p>Long-press the <strong>Home Icon</strong> on PawGram's bottom navigation bar to open the Developer Options page and MetaConfig Flags panel.</p>

          <h3>Why do some emojis look different?</h3>
          <p>We replaced Instagram's default <code>IGBetaUIv9_Regular.ttf</code> file with Apple Color Emojis, providing a native iOS emoji visual experience across the app without requiring root.</p>

          <h3>Will I get banned for using this?</h3>
          <p>PawGram focuses exclusively on client-side aesthetic and layout modifications (ad-blocking, iOS emojis, AMOLED theming). It does not automate actions, scrape data, or spam APIs.</p>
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
          <a href="${crumb.href || "#"}">${iconHtml}${escapeHtml(crumb.label)}</a>
        </li>
        <li class="breadcrumb-separator" aria-hidden="true">${faIcon("fa-solid fa-chevron-right")}</li>
      `;
    })
    .join("");

  const backHtml = backLink
    ? `<a href="${backLink}" class="breadcrumb-back-pill" title="${escapeHtml(backLabel || "Back")}">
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
                    <td style="padding: 13px 18px; color: var(--warn); font-size: 0.8rem;">Temp. disabled</td>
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
      { label: "Wiki", href: "#wiki", icon: "fa-solid fa-book-open" },
      { label: cat.name, href: `#wiki/${cat.id}`, icon: cat.icon },
      { label: art.title, icon: art.icon },
    ],
    `#wiki/${cat.id}`,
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
            <span>${faIcon("fa-brands fa-android")} Android Alpha</span>
          </div>
        </header>

        <div class="wiki-prose">
          ${art.content}
        </div>

        <footer class="wiki-nav-bar">
          <div style="display: flex; gap: 12px; flex-wrap: wrap;">
            <a href="#wiki/${cat.id}" class="btn btn-secondary">
              ${faIcon("fa-solid fa-arrow-left")} Back to ${escapeHtml(cat.name)}
            </a>
            <a href="#wiki" class="btn btn-secondary">
              ${faIcon("fa-solid fa-book-open")} Wiki Index
            </a>
          </div>
          <div style="display: flex; gap: 12px; flex-wrap: wrap;">
            ${
              prevArt
                ? `<a href="#wiki/${cat.id}/${prevArt.id}" class="btn btn-secondary" title="${escapeHtml(prevArt.title)}">
                     ${faIcon("fa-solid fa-chevron-left")} Previous
                   </a>`
                : ""
            }
            ${
              nextArt
                ? `<a href="#wiki/${cat.id}/${nextArt.id}" class="btn btn-primary" title="${escapeHtml(nextArt.title)}">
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
      { label: "Wiki", href: "#wiki", icon: "fa-solid fa-book-open" },
      { label: cat.name, icon: cat.icon },
    ],
    "#wiki",
    "Back to Wiki Index",
  );

  const articleCards = cat.articles
    .map(
      (art, index) => `
        <a href="#wiki/${cat.id}/${art.id}" class="card article-card-link fade-up" style="transition-delay: ${0.05 * (index + 1)}s">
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
        <a href="#wiki" class="btn btn-secondary">${faIcon("fa-solid fa-book-open")} Back to Wiki Index</a>
        <a href="#download" class="btn btn-primary">${faIcon("fa-solid fa-download")} Get PawGram</a>
      </div>
    </section>
  `;
}

function renderWikiHub() {
  const breadcrumbs = renderBreadcrumbs([
    { label: "Home", href: "#home", icon: "fa-solid fa-house" },
    { label: "Wiki", icon: "fa-solid fa-book-open" },
  ]);

  const categoryCards = Object.values(wikiCategories)
    .map(
      (cat, index) => `
        <a href="#wiki/${cat.id}" class="card category-card fade-up" style="transition-delay: ${0.05 * (index + 1)}s">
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

  const coreArticles = wikiCategories.core.articles
    .map(
      (art, index) => `
        <a href="#wiki/core/${art.id}" class="card article-card-link fade-up" style="transition-delay: ${0.05 * (index + 1)}s">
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
        <a href="#wiki/x/${art.id}" class="card article-card-link fade-up" style="transition-delay: ${0.05 * (index + 1)}s">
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
          <h2 class="section-title fade-up" style="margin-bottom: 0;">PawGram Core Features</h2>
          <a href="#wiki/core" class="btn btn-secondary fade-up" style="font-size: 0.88rem; padding: 10px 18px;">
            View All Core Articles ${faIcon("fa-solid fa-arrow-right")}
          </a>
        </div>
        <div class="grid">
            ${coreArticles}
        </div>
    </section>

    <section class="features">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; flex-wrap: wrap; gap: 12px;">
          <h2 class="section-title fade-up" style="margin-bottom: 0;">PawGram X Features</h2>
          <a href="#wiki/x" class="btn btn-secondary fade-up" style="font-size: 0.88rem; padding: 10px 18px;">
            View All X Articles ${faIcon("fa-solid fa-arrow-right")}
          </a>
        </div>
        <div class="grid">
            ${xArticles}
        </div>
    </section>

    <section class="features">
        <h2 class="section-title fade-up">Feature Comparison</h2>
        ${renderComparisonTableHtml()}
    </section>

    <section class="community fade-up">
        <h2>Downloads &amp; FAQ</h2>
        <div class="btn-group">
            <a href="#download" class="btn btn-primary">${faIcon("fa-solid fa-download")} Open Download Hub</a>
            <a href="#wiki/guides/faq" class="btn btn-secondary">${faIcon("fa-solid fa-circle-question")} Read FAQ</a>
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
    if (e.key === "Escape") setMobileDrawerOpen(false);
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
}

// --- Routing Engine ---
function updateNavActiveState(fullHash) {
  const parts = fullHash.split("/").filter(Boolean);
  const root = parts[0] || "home";

  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    const isActive = href === `#${root}` || href === `#${fullHash}`;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (root === "wiki") {
    if (parts.length >= 3 && wikiCategories[parts[1]]) {
      const art = wikiCategories[parts[1]].articles.find(
        (a) => a.id === parts[2],
      );
      if (art) {
        document.title = `PawGram - ${art.title} | Wiki`;
        return;
      }
    }
    if (parts.length >= 2 && wikiCategories[parts[1]]) {
      document.title = `PawGram - ${wikiCategories[parts[1]].name} | Wiki`;
      return;
    }
    document.title = "PawGram - Wiki";
    return;
  }

  const titleMap = {
    home: "Home",
    features: "Features",
    download: "Download",
  };
  document.title = `PawGram - ${titleMap[root] || "Home"}`;
}

function router() {
  const fullHash = window.location.hash.slice(1) || "home";
  const parts = fullHash.split("/").filter(Boolean);
  const root = parts[0] || "home";

  // Boot shell if empty
  if (!document.getElementById("nav-container").innerHTML) {
    document.getElementById("nav-container").innerHTML = renderNav(root);
    document.getElementById("footer-container").innerHTML = renderFooter();
    initGlobalEvents();
  }
  updateNavActiveState(fullHash);
  setMobileDrawerOpen(false);

  // Determine active view content
  let content = "";
  if (root === "wiki") {
    if (parts.length === 1) {
      content = renderWikiHub();
    } else if (parts.length === 2) {
      const catId = parts[1];
      if (wikiCategories[catId]) {
        content = renderWikiCategory(catId);
      } else {
        content = renderWikiHub();
      }
    } else if (parts.length >= 3) {
      const catId = parts[1];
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
window.addEventListener("hashchange", router);
document.addEventListener("DOMContentLoaded", router);
