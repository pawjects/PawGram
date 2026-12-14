<p align="center">
  <img src="https://raw.githubusercontent.com/pawjects/PawGram/refs/heads/main/assets/branding/new_logo.png" alt="PawGram" width="112">
</p>

<h1 align="center"><a href="https://pawgram-meow.vercel.app/">PawGram</a></h1>

<p align="center">
  Modified Instagram Alpha client for Android with native iOS emojis, ad removal, and unlocked developer options.
</p>

<p align="center">
  <a href="https://github.com/pawjects/PawGram/releases"><img src="https://img.shields.io/github/v/release/pawjects/PawGram?include_prereleases&style=flat-square" alt="Release"></a>
  <a href="https://github.com/pawjects/PawGram/stargazers"><img src="https://img.shields.io/github/stars/pawjects/PawGram?style=flat-square" alt="Stars"></a>
  <a href="https://github.com/pawjects/PawGram/issues"><img src="https://img.shields.io/github/issues/pawjects/PawGram?style=flat-square" alt="Issues"></a>
  <a href="https://github.com/pawjects/PawGram/blob/main/LICENSE"><img src="https://img.shields.io/github/license/pawjects/PawGram?style=flat-square" alt="License"></a>
</p>

## Overview

PawGram is a hand-patched Android client built on the official Instagram Alpha channel and maintained by PAWJECTS. It uses an isolated package name (`paw.instagram.android`) so it can run side-by-side with stock Instagram without root access.

## Features

- **Ad removal:** Strips sponsored posts, suggested ad pods, and story advertisements.
- **Native iOS emojis:** Replaces the bundled emoji font (`IGBetaUIv9_Regular.ttf`) so Apple Color Emoji renders in feeds, stories, comments, and DMs without system-level font changes.
- **Unlocked Developer Options:** Long-press the **Home** icon in the navigation bar to open Meta's internal Developer Options and MobileConfig flags.
- **MobileConfig overrides:** Supports importing custom `mc_overrides.json` presets directly into app storage.
- **Alpha expiration bypass:** Suppresses the "Alpha build has expired" blocking dialog.
- **Clone packaging:** Installs alongside official `com.instagram.android` with separate data and login state.

## Previews

<p align="center">
  <img src="https://raw.githubusercontent.com/pawjects/PawGram/refs/heads/main/assets/branding/preview1.png" alt="PawGram preview 1" width="46%">
  &nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/pawjects/PawGram/refs/heads/main/assets/branding/preview2.png" alt="PawGram preview 2" width="46%">
</p>

## Download and Installation

Builds are published on:

- Website: [pawgram-meow.vercel.app/#download](https://pawgram-meow.vercel.app/#download)
- Telegram: [@pawgramapp](https://t.me/pawgramapp)
- GitHub: [Releases](https://github.com/pawjects/PawGram/releases)

### Supported Architectures (Android 7.0+)

| Architecture | Description | Target Devices |
| :--- | :--- | :--- |
| `arm64-v8a` | 64-bit ARM | Most modern Android phones and tablets (recommended) |
| `armeabi-v7a` | 32-bit ARM | Older or entry-level 32-bit hardware |

### Steps

1. Download the APK matching your device architecture (`arm64-v8a` or `armeabi-v7a`).
2. Enable **Install unknown apps** for your browser or file manager if prompted.
3. Install the APK and sign in. Stock Instagram can remain installed.

## Applying Config Overrides

1. Rename your preset file to `mc_overrides.json`.
2. Copy it into:
   ```text
   Android/data/paw.instagram.android/data/files/mobileconfig/
   ```
3. Remove any older `mc_overrides.json` in that directory first.
4. Open **Settings -> Apps -> PawGram**, tap **Force Stop**, and relaunch the app.

See [docs/config-apply-guide.md](docs/config-apply-guide.md) for detailed instructions.

## Documentation

- [Config Apply Guide](docs/config-apply-guide.md)
- [Frequently Asked Questions](docs/faq.md)
- [MT Manager Patching Guidelines](docs/mt-patch-guide.md)
- [Credits and Attribution](docs/credits.md)
- [Web Wiki](https://pawgram-meow.vercel.app/#wiki)

## Support and Contributing

- General help and release announcements: [t.me/pawgramapp](https://t.me/pawgramapp)
- Bug reports: [GitHub Issues](https://github.com/pawjects/PawGram/issues) (include device model, Android version, and PawGram build version)
- Contribution guidelines: [.github/CONTRIBUTING.md](.github/CONTRIBUTING.md)

## Credits

- **PAWJECTS:** Maintenance, manual patching, and website.
- **Instafel:** Foundational reverse-engineering references and patcher methodology ([docs/credits.md](docs/credits.md)).

## Disclaimer

PawGram is an independent community project and is not affiliated with or endorsed by Instagram or Meta Platforms, Inc. "Instagram" is a registered trademark of Meta Platforms, Inc. Use at your own discretion.

## License

Released under the [MIT License](LICENSE).
