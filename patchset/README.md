# PawGramCI

Custom patches and runtime extensions for **PawGram X**, an open-source modified Instagram client under the **Pawjects** ecosystem.

## How to Use

### Prebuilt Releases

1. Download the latest built APK or patch bundle artifact from this repository's GitHub Releases page (or trigger the **Build PawGram APK** workflow under **Actions**).
2. Install the Unclone build in place of stock Instagram, or the Clone build (`paw.instagram.android`) alongside it.

### Build from Source

Requires JDK 21 and access to resolve Gradle dependencies:

```bash
./gradlew :patches:build
```

Pass `-PpawgramBuildTag=pawgram-v1.0.0` to embed a release tag for **Build info** and **Diagnostics** (defaults to `dev`).

The compiled patch bundle is written to `patches/build/libs/`. You can validate the bundled MobileConfig overrides beforehand with `python3 scripts/validate_config.py`.

## Links & Community

- **Website:** [https://pawgram-meow.vercel.app](https://pawgram-meow.vercel.app)
- **PawGram Repo:** [https://github.com/pawjects/PawGram](https://github.com/pawjects/PawGram)
- **Pawjects Org:** [https://github.com/pawjects](https://github.com/pawjects)
- **Telegram:** [@pawjects](https://t.me/pawjects) • [@pawgramapp](https://t.me/pawgramapp) • [@PawDownloaderRobot](https://t.me/PawDownloaderRobot)

## Credits & Disclaimer

Based on [Instafel](https://github.com/mamiiblt/instafel) by mamiiblt (MIT License).

PawGram is an independent open-source project and is not affiliated with Meta or Instagram.
