<p align="center">
  <img src="https://raw.githubusercontent.com/pawjects/PawGram/refs/heads/main/assets/branding/new_logo.png" alt="PawGram" width="112">
</p>

<h1 align="center"><a href="https://pawgram-meow.vercel.app">PawGram</a></h1>

<p align="center">
  Modified Instagram client for Android operating in <strong>PawGram CI</strong> mode — delivering regular automated builds with unlocked Developer Options, Injected Document Provider, and Latest Metaconfig Flags.
</p>

<p align="center">
  <a href="https://github.com/pawjects/PawGram/releases"><img src="https://img.shields.io/github/v/release/pawjects/PawGram?include_prereleases&style=flat-square" alt="Release"></a>
  <a href="https://github.com/pawjects/PawGram/actions/workflows/forum-topic-to-releases.yml"><img src="https://img.shields.io/github/actions/workflow/status/pawjects/PawGram/forum-topic-to-releases.yml?label=CI%20Sync&style=flat-square" alt="CI Sync"></a>
  <a href="https://github.com/pawjects/PawGram/stargazers"><img src="https://img.shields.io/github/stars/pawjects/PawGram?style=flat-square" alt="Stars"></a>
  <a href="https://github.com/pawjects/PawGram/issues"><img src="https://img.shields.io/github/issues/pawjects/PawGram?style=flat-square" alt="Issues"></a>
  <a href="https://github.com/pawjects/PawGram/blob/main/LICENSE"><img src="https://img.shields.io/github/license/pawjects/PawGram?style=flat-square" alt="License"></a>
</p>

## Overview

PawGram is a modified Android client fork of Instagram maintained by [PAWJECTS](https://pawjects.github.io). The project now operates in **PawGram CI (Continuous Integration) mode**, shipping regular, fast CI APKs (`pawgram_ci_armabi-v7a_*.apk` and `pawgram_ci_arm64-v8a_*.apk`) synced automatically to GitHub Releases and the [PawGram website](https://pawgram-meow.vercel.app).

## Dual Release Tracks

| Feature | PawGram CI (Unclone — Active) | PawGram X (Core Feature Track) |
| :--- | :--- | :--- |
| **Release Cadence** | Frequent automated CI builds | Regular core updates |
| **Instagram Base** | `455.0.0.0.0` | Tracked upstream base |
| **Architectures** | `arm64-v8a` & `armabi-v7a` (`armeabi-v7a`) | `arm64-v8a` & `armabi-v7a` |
| **Developer Options** | Unlocked | Unlocked |
| **Injected Document Provider** | Included (config import/export) | Included |
| **Latest Metaconfig Flags** | Included | Included |
| **Core Mod Features** | Minimal CI patch-set | Ad removal, Ghost Mode, Material icons |
| **iOS Emojis & Clone Builds** | Temporarily paused* | Temporarily paused* |

> **\*Status Note:** iOS emojis and Clone package builds are temporarily paused while patcher stability is being restored. PawGram CI ships as **Unclone** (`com.instagram.android`) to keep automated CI updates fast and reliable.

### PawGram CI (Unclone — Active Regular Builds)
- Built on Instagram base `455.0.0.0.0` for both `arm64-v8a` and `armabi-v7a` (`armeabi-v7a`).
- **Unlocked Developer Options:** Long-press the **Home** icon in the navigation bar to open Meta's internal Developer Options and MobileConfig controls.
- **Injected Document Provider:** Exposes the app's internal `mobileconfig` folder directly to Android's system file picker for fast `mc_overrides.json` import and export without root.
- **Latest Metaconfig Flags:** Ships ready for current upstream Instagram experiments and flag overrides.

### PawGram X (Core Feature Track)
- Maintained alongside CI builds with the core feature set (ad removal, Ghost Mode, and Material icons).
- iOS emojis and Clone package builds will return once patcher stability is fully restored.

## Automated CI Release Pipeline

Releases in this repository are automated end-to-end with zero manual GitHub web uploads:

1. **Telegram Releases Topic:** New `pawgram_ci_armabi-v7a_*.apk` and `pawgram_ci_arm64-v8a_*.apk` builds (250+ MB each) are uploaded to the dedicated Telegram Forum Topic (`@pawgramapp` community / private release topic).
2. **GitHub Actions Sync (`.github/workflows/forum-topic-to-releases.yml`):**
   - Runs automatically every **30 minutes** (and on-demand via `workflow_dispatch` with optional `message_ids`).
   - Discovers new APK message IDs via Telegram Bot API `getUpdates` and clears processed updates with `offset`.
   - Downloads the 250+ MB APKs directly over **Telethon MTProto** (`GetMessagesRequest` accelerated with `cryptg`) to bypass the 20 MB Bot HTTP API limit.
   - Checks existing GitHub Release assets to skip duplicates and publishes sequential releases (`v1.0`, `v2.0`, `v3.0`, etc.), automatically attaching a second architecture APK to the latest release if it arrives separately.
3. **Live Website Sync (`https://pawgram-meow.vercel.app`):**
   - The website fetches the latest release directly from the GitHub Releases API (`/releases/latest` with fallback to `/releases?per_page=5`), parses the release tag, internal build version (e.g., `v1.0.0`), `arm64-v8a` and `armabi-v7a` download URLs, and file sizes in MB.
   - Responses are cached in `localStorage` for 12 minutes to stay well within GitHub's unauthenticated rate limit, with a graceful fallback link to GitHub Releases.

## Previews

<p align="center">
  <img src="https://raw.githubusercontent.com/pawjects/PawGram/refs/heads/main/assets/branding/preview1.png" alt="PawGram preview 1" width="46%">
  &nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/pawjects/PawGram/refs/heads/main/assets/branding/preview2.png" alt="PawGram preview 2" width="46%">
</p>

## Download & Installation

### Choosing Your Architecture (Android 7.0+)

| Architecture | APK Pattern | Target Devices |
| :--- | :--- | :--- |
| **`arm64-v8a`** | `pawgram_ci_arm64-v8a_*.apk` | Modern 64-bit Android phones and tablets (**recommended**) |
| **`armabi-v7a`** (`armeabi-v7a`) | `pawgram_ci_armabi-v7a_*.apk` | Older or entry-level 32-bit ARM devices |

### Installation Steps

1. Grab the latest build from the [PawGram Website](https://pawgram-meow.vercel.app/#download), [GitHub Releases](https://github.com/pawjects/PawGram/releases), or [@pawgramapp on Telegram](https://t.me/pawgramapp).
2. If installing **PawGram CI (Unclone)**, uninstall the official Instagram app first to avoid Android package signature conflicts (`com.instagram.android`).
3. Enable **Install unknown apps** for your browser or file manager if prompted.
4. Install the downloaded APK matching your CPU architecture (`arm64-v8a` or `armabi-v7a`) and sign in.

## Importing & Exporting Configs (Injected Document Provider)

PawGram CI injects a **Document Provider** so you can manage `mc_overrides.json` presets without root access:

1. Open the Android system **Files** app (AOSP DocumentsUI) or a Document Provider-compatible file manager (such as MT Manager or Material Files).
2. Open the navigation drawer and select **Instagram** / **PawGram** under storage providers.
3. Navigate to:
   ```text
   data/files/mobileconfig/
   ```
   *(Standard path: `Android/data/com.instagram.android/data/files/mobileconfig/` for Unclone CI builds, or `Android/data/paw.instagram.android/data/files/mobileconfig/` for Clone builds.)*
4. **Import:** Delete any existing `mc_overrides.json`, paste your preset file, and rename it to `mc_overrides.json`.
5. **Export:** Copy `mc_overrides.json` out of that folder to back up or share your active flags.
6. Open **Android Settings -> Apps -> Instagram / PawGram**, tap **Force Stop**, and relaunch the app.

See [docs/config-apply-guide.md](docs/config-apply-guide.md) for the full step-by-step guide.

## Repository Structure

```text
PawGram/
├── .github/
│   ├── workflows/
│   │   ├── forum-topic-to-releases.yml  # Telegram Forum Topic -> GitHub Releases CI sync
│   │   └── static.yml                   # GitHub Pages deployment for website/
│   ├── CONTRIBUTING.md
│   ├── SUPPORT.md
│   └── ...
├── website/                             # Static SPA deployed to pawgram-meow.vercel.app
│   ├── index.html
│   ├── app.js                           # Live GitHub Releases auto-sync + Wiki & Archive
│   ├── styles.css                       # Pure AMOLED dark theme
│   ├── release-config.json              # Legacy archived builds manifest
│   └── vercel.json
├── docs/
│   ├── config-apply-guide.md            # Document Provider & MobileConfig import/export
│   ├── credits.md                       # Instafel & PAWJECTS attribution
│   ├── faq.md                           # Dual-track & CI FAQ
│   └── mt-patch-guide.md                # Patching & Smali reference guidelines
├── src/
│   ├── patcher/                         # Reference patch implementations
│   ├── updater-dialog/                  # In-app update dialog sources
│   └── x/                               # PawGram X experimental references
├── assets/                              # Branding assets and patch resources
├── updater/                             # Historical updater JSON manifests
├── keystore/                            # Test signing keystore
├── server.js                            # Local Express static server for website/
└── package.json
```

## Documentation

- [Config Apply Guide (Document Provider)](docs/config-apply-guide.md)
- [Frequently Asked Questions](docs/faq.md)
- [Patching Guidelines](docs/mt-patch-guide.md)
- [Credits and Attribution](docs/credits.md)
- [Web Wiki](https://pawgram-meow.vercel.app/#wiki)

## Official Links

- **Website:** [pawgram-meow.vercel.app](https://pawgram-meow.vercel.app)
- **GitHub Releases:** [github.com/pawjects/PawGram/releases](https://github.com/pawjects/PawGram/releases)
- **Telegram Community:** [t.me/pawgramapp](https://t.me/pawgramapp)
- **PawDownloader Bot:** [t.me/pawdownloaderbot](https://t.me/pawdownloaderbot)
- **Pawjects Ecosystem:** [pawjects.github.io](https://pawjects.github.io)

## Credits

- **Instafel ([github.com/mamiiblt/instafel](https://github.com/mamiiblt/instafel)):** Patcher architecture, patch-set, and foundational reverse-engineering methodology. See [docs/credits.md](docs/credits.md).
- **PAWJECTS:** PawGram CI pipeline, maintenance, website, and community support.

## Disclaimer

PawGram is an independent community project and is not affiliated with or endorsed by Instagram or Meta Platforms, Inc. "Instagram" is a registered trademark of Meta Platforms, Inc. Use at your own discretion.

## License

Released under the [MIT License](LICENSE).
