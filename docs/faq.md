# Frequently Asked Questions

### Can I run PawGram alongside the official Instagram app?

Yes. PawGram uses an isolated clone package name (`paw.instagram.android`), so its installation and local app data stay separate from stock Instagram (`com.instagram.android`).

### Why am I seeing an "App is outdated" prompt?

PawGram patches out the Alpha expiration prompt. If the dialog appears, update to a newer build from the [download page](https://pawgram-meow.vercel.app/#download) or Telegram channel.

### How do I open Developer Options and MobileConfig flags?

Long-press the **Home** tab in Instagram's navigation bar to open Meta's internal Developer Options menu. To apply a preset config file (`mc_overrides.json`), place it in `Android/data/paw.instagram.android/data/files/mobileconfig/` and force-stop the app. See [config-apply-guide.md](config-apply-guide.md) for full steps.

### Why do emojis look like iOS emojis?

PawGram replaces Instagram's bundled `IGBetaUIv9_Regular.ttf` font asset with Apple Color Emoji glyphs so iOS-style emojis render natively across feeds, stories, and direct messages without root access.

### Can using PawGram cause an account ban?

PawGram only applies client-side modifications (ad removal, iOS emoji assets, dark UI tweaks, and unlocked local config flags) and does not include automation or API-spamming tools. Even so, using any unofficial client carries inherent risk—use at your own discretion.
