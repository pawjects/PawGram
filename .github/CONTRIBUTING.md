# Contributing to PawGram

Contributions to documentation, MobileConfig presets, reference patches, CI workflows, and the website are welcome.

## Repository Layout

- `.github/workflows/` — Automated Telegram-to-GitHub-Releases CI sync (`forum-topic-to-releases.yml`) and static site deployment (`static.yml`)
- `docs/` — User guides, Document Provider instructions, FAQ, credits, and patching notes
- `src/` — Reference patch implementations (`patcher/`), updater dialog (`updater-dialog/`), and PawGram X sources (`x/`)
- `updater/` — Historical release metadata manifests
- `website/` — Static SPA deployed to `pawgram-meow.vercel.app` (dynamically syncs latest CI builds from GitHub Releases and retains `release-config.json` for archived builds)

## Guidelines

- **Patch references:** Document Smali targets, register edits, target Instagram base version, and rationale alongside reference files in `src/`. See [docs/mt-patch-guide.md](../docs/mt-patch-guide.md).
- **Website changes:** Run `npm run dev` locally to verify layout, GitHub Releases auto-sync, and mobile responsiveness before opening a PR.
- **Documentation:** Keep guides accurate, concise, and aligned with both **PawGram CI (Unclone)** and **PawGram X** release tracks.

## Pull Request Workflow

1. Fork the repository and create a branch from `main`.
2. Keep commits focused and descriptive (for example, `docs: update document provider path`).
3. Open a pull request against `main` using the PR template and note how the change was tested.
