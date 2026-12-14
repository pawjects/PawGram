# Contributing to PawGram

Contributions to documentation, MobileConfig presets, reference patches, and the website are welcome.

## Repository Layout

- `docs/` — User guides, FAQ, and patching notes
- `src/patcher/` — Reference implementations for manual APK patches
- `updater/` — Release metadata manifests
- `website/` — Static website source and `release-config.json`

## Guidelines

- **Patch references:** Document Smali targets, register edits, and rationale clearly alongside reference files in `src/patcher/`. See [docs/mt-patch-guide.md](../docs/mt-patch-guide.md).
- **Website changes:** Run `npm run dev` locally to verify layout and links on both desktop and mobile viewports before opening a PR.
- **Documentation:** Keep guides accurate, concise, and verified against the current release structure.

## Pull Request Workflow

1. Fork the repository and create a branch from `main`.
2. Keep commits focused and descriptive (for example, `docs: update mobileconfig folder path`).
3. Open a pull request against `main` using the PR template and note how the change was tested.
