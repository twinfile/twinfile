# GitHub Packages

## Twinfile org (`@twinfile/*`, `@twinfile/twinfile`)

Repos in the **twinfile** GitHub org publish npm artifacts to **GitHub Packages** (`access: restricted` where private). Consumers install semver from the registry (`foothold install` / `foothold write` for auth).

Target layout (when split across repos):

```text
twinfile/spec    → @twinfile/spec (or @twinfile/twinfile)
twinfile/core    → @twinfile/core
```

This monorepo still bundles workspaces until those repos exist; **`yarn install`** at the root uses GitHub Packages for external deps.

## External open source (not twinfile org)

| Package | Registry |
| --- | --- |
| [`@local-hosting/trailmark`](https://github.com/local-hosting/trailmark) | GitHub Packages (external OSS) |
| [`@local-hosting/waystone`](https://github.com/local-hosting/waystone) | GitHub Packages / npmjs |
| [`@local-hosting/logger`](https://github.com/local-hosting/logger) | GitHub Packages / npmjs |

Twinfile does not run trailmark’s repo checks inside **`yarn check:twinfile`** — only the installed package.

## Publishing

- **spec**: Actions → **publish** workflow (`workflow_dispatch` or tag `v*`).
- **core**: run **publish** after `@twinfile/twinfile` is on the registry; pins `1.0.0-draft.1` in the published manifest.

```bash
yarn add @twinfile/twinfile@1.0.0-draft.1
```
