# MT Manager Modification Guidelines

PawGram builds are patched manually with MT Manager. Follow these conventions when auditing existing edits or proposing new patches.

## 1. Package and Manifest Isolation

When preparing the clone package (`paw.instagram.android`), replace package identifiers consistently across `AndroidManifest.xml` and `resources.arsc`. Make sure no leftover `com.instagram.android` provider authorities remain, otherwise Android will reject installation alongside stock Instagram.

## 2. Resource Modifications

- **Emoji font:** Replace `IGBetaUIv9_Regular.ttf` under `/assets/fonts/` with the Apple Color Emoji font asset.
- **Icons:** Prefer clean Material Symbols vector drawables over complex custom SVGs to keep APK size minimal.

## 3. Smali and Reference Patches

When proposing a new client patch (such as ad filtering or flag unlocks), include:

- Target Smali class paths and method signatures
- Register or instruction changes applied
- A clean reference implementation under `src/patcher/` so changes can be reviewed before release
