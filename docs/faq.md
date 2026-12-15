# Frequently Asked Questions

### What is PawGram CI mode?

**PawGram CI** is our active Continuous Integration release track built on Instagram base `455.0.0.0.0` (`arm64-v8a` and `armabi-v7a`). It delivers regular automated builds with **Unlocked Developer Options**, an **Injected Document Provider** for config import/export, and the **Latest Metaconfig Flags**, published automatically to [GitHub Releases](https://github.com/pawjects/PawGram/releases) and synced live to [pawgram-meow.vercel.app](https://pawgram-meow.vercel.app).

### What is the difference between PawGram CI and PawGram X?

- **PawGram CI (Unclone — Active Regular Builds):** Minimal, frequent automated Unclone builds tracking Instagram `455.0.0.0.0` with Developer Options, Document Provider, and Latest Metaconfig Flags.
- **PawGram X (Core Feature Track):** Maintained alongside CI builds with core mod features (ad removal, Ghost Mode, Material icons).

### Why are iOS emojis and Clone builds currently unavailable in CI?

iOS emojis and Clone package builds are temporarily paused to keep the automated patcher fast and stable. Both will return once patcher stability is fully restored.

### Which APK architecture should I download: `arm64-v8a` or `armabi-v7a`?

- **`arm64-v8a`** (`pawgram_ci_arm64-v8a_*.apk`): Choose this for almost all modern 64-bit Android phones and tablets.
- **`armabi-v7a` / `armeabi-v7a`** (`pawgram_ci_armabi-v7a_*.apk`): Choose this only for older or entry-level 32-bit ARM devices.

### Can I install PawGram CI alongside official Instagram?

Not while **PawGram CI** is shipping as **Unclone** (`com.instagram.android`). Uninstall stock Instagram before installing a PawGram CI APK to avoid Android signature conflicts. Side-by-side installation (`paw.instagram.android`) is only supported on Clone builds.

### How do I open Developer Options and import/export configs?

Long-press the **Home** icon on Instagram's bottom navigation bar to open **Developer Options** and **Metaconfig Flags**. To import or export `mc_overrides.json`, open the injected **Document Provider** via the Android Files app and browse to `data/files/mobileconfig/`. See [config-apply-guide.md](config-apply-guide.md) for full steps.

### How do new builds appear on GitHub Releases and the website?

When new APKs are posted to our dedicated Telegram Releases Topic, the GitHub Actions workflow (`.github/workflows/forum-topic-to-releases.yml`) discovers them via Telegram Bot API `getUpdates`, downloads the 250+ MB files over Telethon MTProto, and publishes a new sequential GitHub Release (`v1.0`, `v2.0`, etc.). The website automatically fetches the latest GitHub Release and maps both architecture APKs with their file sizes.

### Can using PawGram cause an account ban?

PawGram only applies client-side modifications (unlocked developer menus, local config overrides, and UI tweaks) and includes no automation or API-spamming tools. Even so, using any unofficial client carries inherent risk—use at your own discretion.
