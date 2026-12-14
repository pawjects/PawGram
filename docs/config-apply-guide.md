# Applying a Config File in PawGram

This guide covers installing a custom MobileConfig override file (`mc_overrides.json`) in PawGram.

## Steps

1. **Download the config file** to your device and note its location (typically `Downloads`).
2. **Open a file manager** that can access Android app storage (for example, the AOSP Files app or MT Manager) and copy the downloaded config file.
3. **Navigate to PawGram's MobileConfig directory:**
   ```text
   Android/data/paw.instagram.android/data/files/mobileconfig/
   ```
   In the AOSP Files app, this appears in the sidebar under `PawGram -> data -> files -> mobileconfig`.
4. **Replace any existing override:**
   - If an older `mc_overrides.json` already exists in that folder, delete it first to avoid conflicts.
   - Paste your new config file and rename it to `mc_overrides.json`.
5. **Force stop and relaunch:**
   - Open **Android Settings -> Apps -> PawGram** and tap **Force Stop**.
   - Reopen PawGram to load the new overrides into memory.
