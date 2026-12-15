# Applying & Exporting Config Files in PawGram

PawGram CI injects a **Document Provider** directly into the APK so you can import and export MobileConfig override files (`mc_overrides.json`) without root access.

## Importing a Config (`mc_overrides.json`)

1. **Download your config preset** to your device (typically saved in `Downloads`).
2. **Open a Document Provider-capable file manager** such as the built-in Android **Files** app (AOSP DocumentsUI), **Material Files**, or **MT Manager**.
3. **Open the injected Document Provider:**
   - Open the file manager sidebar/drawer and select **Instagram** (for **PawGram CI Unclone**) or **PawGram** (for **Clone** builds).
   - Open the MobileConfig folder:
     ```text
     data/files/mobileconfig/
     ```
   - Equivalent filesystem paths:
     - **PawGram CI (Unclone):** `Android/data/com.instagram.android/data/files/mobileconfig/`
     - **Clone builds:** `Android/data/paw.instagram.android/data/files/mobileconfig/`
4. **Replace any existing override:**
   - Delete any older `mc_overrides.json` in that folder first to prevent flag conflicts.
   - Copy/paste your new config file into `mobileconfig/` and rename it to `mc_overrides.json`.
5. **Force stop and relaunch:**
   - Open **Android Settings -> Apps -> Instagram / PawGram** and tap **Force Stop**.
   - Reopen the app so the new Metaconfig flags load into memory.

## Exporting Your Current Config

1. Open the injected **Document Provider** in your file manager and navigate to `data/files/mobileconfig/`.
2. Copy `mc_overrides.json` to your `Downloads` or backup folder before updating or switching between **PawGram CI** and **PawGram X**.

## Accessing Developer Options

Long-press the **Home** icon in the bottom navigation bar to open Meta's internal **Developer Options** menu and inspect or toggle **Metaconfig Flags** directly.
