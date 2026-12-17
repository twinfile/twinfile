# CI

**Canonical workflows:** this directory only (monorepo `twinfile/twinfile`).

| Workflow | Role |
| --- | --- |
| [`ci.yml`](workflows/ci.yml) | `yarn check:twinfile` on push/PR |
| [`guard-main.yml`](workflows/guard-main.yml) | reject direct pushes to `main` (PR merges only) |
| [`publish-local-hosting.yml`](workflows/publish-local-hosting.yml) | npm publish for `@local-hosting/*` packages |

**Install:** `foothold install` (or the foothold install action in CI).

**Vitest:** `check-workspace` sets **`TF_TWINFILE_ROOT`** to the repo root. Overlay integration tests use sibling **`../river-twinfile`** when present, or **`TF_RIVER_TWINFILE_ROOT`** (not cloned in CI).

**Site map keys:** **`@local-hosting/waystone`** from npmjs; optional **`TF_WAYSTONE_ROOT`** → [`local-hosting/waystone`](https://github.com/local-hosting/waystone) checkout (auto-detected as `../../../../local-hosting/waystone` when sibling repos share a parent folder).

**Env:** Set **`TF_TWINFILE_ROOT`** when running tools outside the repo. Catalog paths derive from it — see [`catalog-layout.ts`](../packages/twinfile/src/core/paths/catalog-layout.ts) and [glossary — repository layout](../packages/twinfile/spec/doc/glossary.md#repository-layout-prose).