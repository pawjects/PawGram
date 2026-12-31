# Implementation plan — PawGram X

> **Origin:** Based on [Instafel](https://github.com/mamiiblt/instafel) (MIT License). PawGram X is an independent project and is not affiliated with Meta or Instagram.

## Scope

Target app supported: Instagram (`com.instagram.android`).

## Completed

- [x] Canonical MobileConfig overrides payload (`config/mc_overrides.json`) and validator (`scripts/validate_config.py`).
- [x] Deflated Base64 build-time embedding into `MCOverrides` with atomic runtime install to `<filesDir>/mobileconfig/mc_overrides.json`.
- [x] Employee options gate unlock (`Unlock developer options`) and alpha expiry removal (`Remove snooze warning`).
- [x] Pure black dark surfaces (`AMOLED theme`), release channel customization (`Change channel name`), and ad-pod suppression (`Remove ads`).
- [x] `Add PawGram menu` enabled by default (`default = true`) with programmatic AMOLED-dark UI, crisp 24×24 vector `PawIcons`, edge-to-edge insets, update checker, debug info copy, crash viewer/share, and Build Info link.
- [x] Full Config File backup round trip: export, import (replace or merge with `.user` marker), restore bundled overrides, and quick restart.
- [x] MobileConfig **Mapping File extractor & importer** (`MCMappingFiles` + `PawGramMappingActivity`) targeting `<filesDir>/mobileconfig/id_name_mapping.json` only (same folder as `mc_overrides.json`), excluding APK `assets/`, showing size/entry count/last-modified metadata, Toast when missing on extract, and `.pawgram_user_map` markers.
- [x] Native **Clone app** patch (`CloneAppPatch`) targeting package `paw.instagram.android` with label `PawGram`, rewriting declared permissions/groups/trees, all literal provider authorities, `taskAffinity`, and stock global processes; Pass 2 of `.github/workflows/build-pawgram-apk.yml` includes a line-anchored package parser and decoded `xmltree` conflict audit.
- [x] **PawGram menu, quick sheet, and Diagnostics export**: live tile subtitles in `PawGramMenuActivity`, `BUILD_TAG • igVersion` header subtitle and uniform tap heights in `PawGramHomeSheet`, plus privacy-safe `pawgram.diagnostics/v1` JSON export (SAF `ACTION_CREATE_DOCUMENT`) and plain-text summary share (`ACTION_SEND`) in `PawGramBuildInfoActivity` / `PawGramDiagnostics`.
- [x] Full rename of `Mods*` classes/activities/fingerprints to `PawGram*`, and crash log path migration from `mp_update_files/mp_crashlogs.json` to `pawgram_files/pawgram_crashlogs.json` (with one-time fallback migration).
- [x] Manual-only CI workflows: `.github/workflows/patches-build-and-release.yml` (with private-repo attestation guard), `.github/workflows/build-pawgram-apk.yml` (SHA-256 + release-notes + `xmltree` audit), and `.github/workflows/build-pawgram-ci.yml` (standalone manual workflow with draft release toggle and clean release notes).

## Open / awaiting device & CI verification

- [ ] Run `.github/workflows/patches-build-and-release.yml` and `.github/workflows/build-pawgram-apk.yml` to compile and verify the updated `PawGram*` extension, diagnostics export, and native `Clone app` patch.
- [ ] Confirm **Clone app** (`paw.instagram.android`) side-by-side install, login behavior, and any hardcoded DEX authorities on device.
- [ ] Confirm **Mapping File** extraction/import behavior on device for `<filesDir>/mobileconfig/id_name_mapping.json`.
- [ ] Extend **Remove ads** coverage to additional Stories/Reels/promotional ad surfaces.
