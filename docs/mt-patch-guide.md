# Patching & Modification Guidelines

PawGram operates across two tracks: **PawGram CI** (automated Unclone builds on Instagram base `455.0.0.0.0`) and **PawGram X** (core feature track, including manual MT Manager modifications). Follow these guidelines when auditing patches or contributing references.

## 1. PawGram CI Patch-Set Scope (Unclone)

Automated **PawGram CI** builds prioritize speed, reliability, and clean upstream parity on base `455.0.0.0.0`:

- **Developer Options Unlock:** Force-enables internal Meta Developer Options via long-press on the Home tab.
- **Document Provider Injection:** Injects a DocumentsProvider into the manifest and DEX so users can import/export `mc_overrides.json` without root.
- **Latest Metaconfig Flags:** Preserves compatibility with current upstream MobileConfig override schemas.
- **Temporary Pauses:** iOS emoji font replacement and Clone package renaming are paused in CI builds until automated patcher stability is restored.

## 2. Package & Manifest Isolation (Clone Builds)

When preparing a **Clone** package (`paw.instagram.android`) manually with MT Manager:

- Replace package identifiers consistently across `AndroidManifest.xml` and `resources.arsc`.
- Ensure all `<provider>` `android:authorities` (including the injected Document Provider authority) are renamed so they never collide with stock `com.instagram.android`.

## 3. Resource Modifications (PawGram X / Future Clone Builds)

- **Emoji font:** When iOS emoji patching is active, replace `IGBetaUIv9_Regular.ttf` under `/assets/fonts/` with the Apple Color Emoji font asset.
- **Icons:** Prefer clean Material Symbols vector drawables over complex custom SVGs to keep APK size minimal.

## 4. Smali & Reference Patches

When proposing a new client patch (such as ad filtering, Ghost Mode hooks, or flag unlocks), include:

- Target Smali class paths and method signatures
- Register or instruction changes applied
- Target Instagram base version (e.g., `455.0.0.0.0`) and tested architecture (`arm64-v8a` / `armabi-v7a`)
- A clean reference file under `src/patcher/` or `src/x/` for review before release
