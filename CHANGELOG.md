### 2026-04-27 / v0.5.0

#### Changed

- Moved pnpm policy from `package.json` to `pnpm-workspace.yaml`, replaced deprecated build-script settings with `allowBuilds`, removed unused deprecated dependency allowances, and added [docs/package-pnpm-props.md](/opt/codex/repo/JaneBot/docs/package-pnpm-props.md).
- Added [docs/package-scripts.md](/opt/codex/repo/JaneBot/docs/package-scripts.md) to explain package script usage.
- Updated runtime and development dependencies to current registry releases and regenerated the pnpm lockfile.
- Updated the package manager pin to pnpm 10.33.2.
- Added [docs/examples.md](/opt/codex/repo/JaneBot/docs/examples.md) as the examples home for direct JaneBot analysis requests and generated-project examples.
- Renamed `docs/example1.md` to [docs/stars1.md](/opt/codex/repo/JaneBot/docs/stars1.md) and updated documentation links to reference the Stars Example page.

#### Fixed

- Accepted readable Codex output that writes the final answer to stdout while transcript markers are emitted on stderr.

#### Enhanced

-
