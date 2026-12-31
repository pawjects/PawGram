# PawGram Patchset

Android patch source, runtime extensions, and CI configuration for **PawGram X** in [`pawjects/PawGram`](https://github.com/pawjects/PawGram).

## Building

Run from `patchset/` with JDK 21:

```bash
./gradlew :patches:build
```

Pass `-PpawgramBuildTag=pawgram-ci-v1.0.0` to embed a release tag for **Build info** and **Diagnostics** (defaults to `dev`).

Validate the bundled MobileConfig overrides before building:

```bash
python3 scripts/validate_config.py
```

Automated APK builds run through `.github/workflows/build-pawgram-ci.yml` using the tracked `pawgram-default.keystore` and GitHub's built-in `GITHUB_TOKEN`.

## Credits

Based on [Instafel](https://github.com/mamiiblt/instafel) by mamiiblt (MIT License).

PawGram is an independent open-source project and is not affiliated with Meta or Instagram.
