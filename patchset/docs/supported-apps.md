# Supported apps — PawGram X

| App | Android package ID | Patch | Default | Notes |
|---|---|---|:---:|---|
| Instagram | `com.instagram.android` | AMOLED theme | On | Pure black dark surfaces |
| Instagram | `com.instagram.android` | Add PawGram menu | On | Quick sheet, Settings, Config/Mapping tools, Build Info, Diagnostics export, About, Crash logs |
| Instagram | `com.instagram.android` | Change channel name | Off | Defaults to `PawGram` |
| Instagram | `com.instagram.android` | Clone app | Off | Native side-by-side clone (`paw.instagram.android`, label `PawGram`, `xmltree` conflict audit) |
| Instagram | `com.instagram.android` | Remove ads | On | Ad-pod suppression + bundled MobileConfig overrides |
| Instagram | `com.instagram.android` | Remove snooze warning | On | Suppresses alpha build expiration dialog |
| Instagram | `com.instagram.android` | Unlock developer options | On | Runtime MobileConfig overrides + employee options gate |

See [feature-status.md](feature-status.md) and [implementation-plan.md](implementation-plan.md) for verification status and runtime storage paths.
