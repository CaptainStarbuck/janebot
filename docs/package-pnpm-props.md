<hr>

[Index](./index.md) · [Up](../README.md)

<hr>

# Package pnpm Properties

This page explains the reviewed pnpm package configuration and why JaneBot does not keep pnpm policy in `package.json`.

## Current Policy

JaneBot pins pnpm with `packageManager: "pnpm@10.33.2"`.

The package keeps pnpm project policy in `pnpm-workspace.yaml`:

```yaml
packages:
    - '.'

allowBuilds:
    esbuild: false
    unrs-resolver: false

overrides: {}
```

`allowBuilds` is the current pnpm 10 setting for dependency install-script policy. A value of `false` explicitly blocks the named dependency's install scripts and records that the blocked script is reviewed.

JaneBot does not need dependency install scripts from:

- `esbuild`, which is installed through `tsx`
- `unrs-resolver`, which is installed through the ESLint import resolver stack

Both are development-time dependencies in this project. Blocking their install scripts avoids approving scripts that are not required for JaneBot's TypeScript build, lint, or CLI behavior. pnpm can still print an install summary that names ignored build scripts.

## Overrides

`overrides` is an empty object in `pnpm-workspace.yaml` because it is a valid pnpm setting and gives the project an explicit place for future reviewed dependency overrides. It does not affect the current install.

## Related Pages

- [package-scripts.md](./package-scripts.md)
- [cli.md](./cli.md)
- [generated-project.md](./generated-project.md)

<hr>

[Index](./index.md) · [Up](../README.md)

<hr>
