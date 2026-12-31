# Feature and verification status — PawGram X

This page separates implemented code from verification evidence recorded in the repository. Status statements reflect checked-in notes and do not replace fresh physical-device testing.

## Patch inventory

| Patch | Target | Default | Status | Purpose |
|---|---|---:|---|---|
| AMOLED theme | Instagram | On | Active | Forces supported dark surfaces to pure black |
| Add PawGram menu | Instagram | On | Active | Adds the home-feed long-press menu and PawGram Settings activities |
| Change channel name | Instagram | Off | Active | Replaces the release-channel label; option `channelName` defaults to `PawGram` |
| Clone app | Instagram | Off | Active (device check pending) | Rewrites package name to `paw.instagram.android`, keeps label `PawGram`, rewrites declared permissions/groups/trees, literal provider authorities, `taskAffinity`, and stock global processes; verified via Pass 2 `xmltree` conflict audit |
| Remove ads | Instagram | On | Active | Suppresses the ad-pod flow and includes the bundled override set |
| Remove snooze warning | Instagram | On | Active | Removes the alpha-build expiry/snooze warning dialog |
| Unlock developer options | Instagram | On | Active | Installs MobileConfig overrides and enables the employee-options gate |

The published patch name **Add PawGram menu** stays stable so saved patch selections remain compatible.

## Runtime MobileConfig & Mapping tools

The canonical overrides source is `config/mc_overrides.json`, embedded at build time as a deflated Base64 `BuildConfig` string. `MCOverrides.install` writes it atomically to:

```text
<filesDir>/mobileconfig/mc_overrides.json
```

Inside **Config File Settings**, the PawGram extension provides:

- **Config File Backup:** export active overrides to JSON, import plain or Instafel-wrapped backups (replace or merge with `.user` marker), and restore bundled overrides.
- **Mapping File Tools (`MCMappingFiles` + `PawGramMappingActivity`):** targets `<filesDir>/mobileconfig/id_name_mapping.json` only (same folder as `mc_overrides.json`), excludes APK `assets/` (`params_map*.txt`, `params_names*.txt`), displays size, entry count, and last-modified timestamp, extracts the mapping via SAF document picker (with a Toast if missing), imports custom mapping files atomically with a `.pawgram_user_map` marker, clears imported mappings, and shares a summary report.

## PawGram menu & diagnostics

All extension classes and activities use `PawGram*` naming (`PawGramInit`, `PawGramEnv`, `PawGramUi`, `PawGramCrashManager`, `PawGramDiagnostics`, `PawGramDevHolder`, `PawGramHomeSheet`, `PawGramHomeSheetHandler`, and `PawGram*Activity`).

- The quick sheet header shows `BUILD_TAG • igVersion`.
- **PawGram Settings** tiles show live subtitles, including saved crash report counts and diagnostics export access under **Build info**.
- **Diagnostic Bundle Export (`PawGramDiagnostics` + `PawGramBuildInfoActivity`):** exports a privacy-safe `pawgram.diagnostics/v1` JSON snapshot via SAF `ACTION_CREATE_DOCUMENT` and shares a plain-text summary via `ACTION_SEND`. Includes app/build metadata, device info (`Build.SUPPORTED_ABIS`), MobileConfig and mapping file counts/metadata, and up to the last 5 crash reports (capped stack traces). Raw override values, cookies, accounts, and media URLs are excluded.
- Crash reports are saved under `<external-files-dir>/pawgram_files/pawgram_crashlogs.json`, with automatic one-time migration from the legacy `mp_update_files/mp_crashlogs.json` path.
- Build Info dynamically detects **Normal package** vs. **Clone package** by inspecting the runtime package name.
- All screens render crisp 24×24 vector `PawIcons`.
- Release and patch CI runs through manual-dispatch workflows: `.github/workflows/patches-build-and-release.yml` (with private-repo attestation guard), `.github/workflows/build-pawgram-apk.yml` (native Clone app patch and `xmltree` conflict audit in Pass 2), and `.github/workflows/build-pawgram-ci.yml` (optional standalone CI build workflow with draft release toggle and SHA-256 checksums).

## Validation commands

```bash
python3 scripts/validate_config.py
./gradlew :patches:buildAndroid --no-daemon
```
