<p align="center">
  <img src="assets/branding/new_logo.png" alt="PawGram" width="96">
</p>

<h1 align="center">PawGram</h1>

<p align="center">
  Modified Instagram client for Android with CI and full-featured release tracks.
</p>

## Previews

<p align="center">
  <img src="./assets/branding/preview1.png" alt="PawGram Home Feed" width="270" />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="./assets/branding/preview2.png" alt="PawGram Developer Options" width="270" />
</p>

## Release Tracks

### PawGram CI (Unclone)
Frequent automated builds (`arm64-v8a` and `armabi-v7a`) synced to [GitHub Releases](https://github.com/pawjects/PawGram/releases) and [pawgram-meow.vercel.app](https://pawgram-meow.vercel.app):

- Developer Options unlocked (long-press the **Home** tab)
- Latest Metaconfig flags
- Document Provider injected (unlocked `data/files/mobileconfig/` folder for `mc_overrides.json` import/export)

> Note: iOS emojis and Clone builds are temporarily disabled in CI builds until the patcher pipeline stabilizes. Uninstall stock Instagram before installing Unclone builds (`com.instagram.android`).

### PawGram X
Full-featured builds:

- Ad removal (feed, stories, reels)
- Ghost Mode (stories, DMs, typing status)
- Material icons and native iOS emojis
- Clone (`paw.instagram.android`) and Unclone variants

## Configs (`mc_overrides.json`)

1. Open the Android **Files** app (or MT Manager / Material Files) and select the injected **Instagram / PawGram** storage provider.
2. Navigate to `data/files/mobileconfig/`.
3. Replace any existing `mc_overrides.json` with your preset (or copy it out to back up).
4. Force Stop the app from Android App Info and reopen it.

## Repository Layout

```text
.
├── .github/workflows/   # Telegram topic -> GitHub Releases sync & Pages deploy
├── website/             # Static site (pawgram-meow.vercel.app)
├── src/
│   ├── patcher/         # Reference patch implementations
│   ├── updater-dialog/  # In-app update dialog
│   └── x/               # PawGram X patches
├── assets/              # App icon, branding, and Android patch resources
├── updater/             # Legacy in-app updater JSON manifests
├── keystore/            # Test signing keystore
├── server.js            # Local static server for website/
└── package.json
```

## Links

- Website: [pawgram-meow.vercel.app](https://pawgram-meow.vercel.app)
- Releases: [github.com/pawjects/PawGram/releases](https://github.com/pawjects/PawGram/releases)
- Telegram: [@pawgramapp](https://t.me/pawgramapp)
- PawDownloader Bot: [@PawDownloaderRobot](https://t.me/PawDownloaderRobot)

## Credits

Patcher and patch-sets credited to [Instafel](https://github.com/mamiiblt/instafel).

## License

[MIT](LICENSE) — Not affiliated with Instagram or Meta Platforms, Inc.
