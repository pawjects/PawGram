<p align="center">
  <img src="assets/branding/new_logo.png" alt="PawGram" width="96">
</p>

<h1 align="center">PawGram</h1>

<p align="center">
  Modified Instagram client for Android — patchset, website, and automated APK builds in one repository.
</p>

## Previews

<p align="center">
  <img src="./assets/branding/preview1.png" alt="PawGram Home Feed" width="270" />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="./assets/branding/preview2.png" alt="PawGram Developer Options" width="270" />
</p>

## Unified Repository

Everything for PawGram lives here:

- **`patchset/`** — Android patch source, runtime extensions, and MobileConfig overrides (`config/mc_overrides.json`).
- **`website/`** — Static website hosted at [pawgram-meow.vercel.app](https://pawgram-meow.vercel.app) and deployed via `.github/workflows/static.yml`.
- **`.github/workflows/build-pawgram-ci.yml`** — Automated build and GitHub Release pipeline.

## Included Patches

Defined under `patchset/patches/src/main/kotlin/`:

- **Add PawGram menu** — Long-press the home feed for quick actions and PawGram Settings (`default`).
- **Unlock developer options** — Writes the bundled MobileConfig overrides and unlocks the employee options gate (`default`).
- **Remove ads** — Stops the ad pod flow (`default`).
- **Remove snooze warning** — Disables the alpha build expiration dialog (`default`).
- **AMOLED theme** — Forces dark theme surfaces to pure black (`default`).
- **Change channel name** — Replaces the release channel label (`NONE`, `ALPHA`, `BETA`, `PROD`) in developer options (`optional`).
- **Clone app** — Installs alongside stock Instagram under `paw.instagram.android` (`optional`).

## Building & Releasing

1. Open the **Actions** tab and run **`Build & Release PawGram CI`** manually.
2. Provide direct download URL(s) for the base Instagram APK (`arm64-v8a` and/or `armeabi-v7a`).
3. Choose the release tag/title, build mode (`menu_only`, `full_safe`, or `full_strict`), and optionally enable **Clone** (`paw.instagram.android`) or draft publishing.

Builds are signed automatically using the repository-tracked `patchset/pawgram-default.keystore` and published to [GitHub Releases](https://github.com/pawjects/PawGram/releases) using GitHub's built-in `GITHUB_TOKEN`. No custom GitHub Secrets or Variables are required.

To build the patch bundle locally from `patchset/` with JDK 21:

```bash
python3 scripts/validate_config.py
./gradlew :patches:build
```

## Configs (`mc_overrides.json`)

1. Open Android's built-in **Files** app (or **Material Files**) and select the injected **PawGram / Instagram** storage provider.
2. Navigate to `data/files/mobileconfig/`.
3. Replace any existing `mc_overrides.json` with your preset (or copy it out to back up).
4. Force stop the app from Android App Info and reopen it.

## Links

- Website: [pawgram-meow.vercel.app](https://pawgram-meow.vercel.app)
- Releases: [github.com/pawjects/PawGram/releases](https://github.com/pawjects/PawGram/releases)
- Telegram: [@pawgramapp](https://t.me/pawgramapp)
- PawDownloader Bot: [@PawDownloaderRobot](https://t.me/PawDownloaderRobot)

## Credits

Based on [Instafel](https://github.com/mamiiblt/instafel) by mamiiblt (MIT License).

## License

[MIT](LICENSE) — Not affiliated with Instagram or Meta Platforms, Inc.
