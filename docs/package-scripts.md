<hr>

[Index](./index.md) · [Up](../README.md)

<hr>

# Package Scripts

This page explains the `package.json` scripts in the JaneBot project and when each one is useful. Scripts like these are for convenience and not useful to everyone. At this time, PRs for `package.json` are only accepted for dependency changes.

## Normal Development

- `pnpm run build` compiles TypeScript with `tsc -p tsconfig.json` and marks `dist/index.js` executable. Use this before running the linked `janebot` command or before packaging.
- `pnpm run local:build` runs only the TypeScript compiler. Use this when checking compile output without the wrapper message or executable permission step.
- `pnpm run lint` runs ESLint against the project. Use this before and after code changes.
- `pnpm run format:src` formats source files under `src/` with the project Prettier config. Use this after source edits when formatting drift is expected.
- `pnpm run format:docs` formats root Markdown files and `docs/**/*.md`. Use this after documentation edits.
- `pnpm run link` runs `npm link`. Use this after building when the local `janebot` command should point at this checkout.

## Install Helpers

- `pnpm run run:install` runs `pnpm install`. It is a convenience alias and is not required when `pnpm install` is already clear.
- `pnpm run install:nobuild` runs `pnpm install --frozen-lockfile` with `SKIP_PREPARE_BUILD=1`. Use this in packaging or CI-style flows where dependencies should be installed from the lockfile without triggering the `prepare` build.
- `pnpm run install:nobuild:unlocked` runs `pnpm install --no-frozen-lockfile` with `SKIP_PREPARE_BUILD=1`. Use this for a clean local refresh when the lockfile is allowed to change.
- `pnpm run run:install:fresh` removes install artifacts and lockfiles, then performs an unlocked install without a prepare build. Use this when intentionally regenerating dependency state.

## Cleanup

- `pnpm run clean` removes `dist/` and `node_modules/`, then recreates an empty `node_modules/` folder. Use this before a controlled reinstall or package check.
- `pnpm run nuke` removes `dist/`, `node_modules/`, `pnpm-lock.yaml`, and `package-lock.json`, then recreates an empty `node_modules/` folder. Use this only when intentionally discarding the current dependency lockfile.

## Packaging

- `pnpm run run:pack` runs `pnpm pack`. Use this to produce the package tarball from the current checkout.
- `pnpm run run:pack:ci` cleans the project, installs from the frozen lockfile without a prepare build, and packs the package. Use this to verify the package from lockfile-controlled dependencies.
- `pnpm run run:pack:update` updates dependencies to current releases, cleans the project, installs from the frozen lockfile without a prepare build, and packs the package. Use this only during dependency update work.
- `pnpm run run:pack:fresh` removes install artifacts and lockfiles, performs an unlocked install without a prepare build, and packs the package. Use this for a full local package check when regenerating dependency state is intended.

## Lifecycle Scripts

- `preinstall`, `install`, and `postinstall` print short status messages during install lifecycle execution. They do not install dependencies themselves.
- `prepare` runs `pnpm run build` unless `SKIP_PREPARE_BUILD=1` is set. It keeps linked and packed usage aligned with the compiled `dist/` entry point.
- `prepack`, `pack`, and `postpack` print short status messages during pack lifecycle execution. They do not create the tarball themselves.

## Related Pages

- [cli.md](./cli.md)
- [generated-project.md](./generated-project.md)
- [janebot-flow.md](./janebot-flow.md)

<hr>

[Index](./index.md) · [Up](../README.md)

<hr>
