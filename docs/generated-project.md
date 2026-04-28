<hr>

[Index](./index.md) · [Up](../README.md)

<hr>

# Generated Project

This page describes the scaffold structure and execution model for a project created by JaneBot.

## Scaffold Structure

When JaneBot creates a generated project, it writes the output under `{BASE_FOLDER}/{project-id}`.

- `src/{project-id}.js` is the main generated entry point.
- `package.json` exposes `{project-id}` through `npm link`.
- `.gitignore` excludes generated logs, dependencies, and local environment files from version control.
- `prettier.config.js` copies the JaneBot root formatting config into the generated project as a convenience file.
- `.prettierignore` provides convenience ignore rules for teams that use Prettier later.
- `README.md` describes the generated project for users.
- `docs/index.md` links generated project documentation pages.
- `docs/details.md` records implementation details for maintainers.

## Generation Sequence

1. JaneBot creates the project directory and `src/` directory.
2. JaneBot writes the baseline `package.json`, `.gitignore`, `prettier.config.js`, `.prettierignore`, `README.md`, `docs/index.md`, `docs/details.md`, and `src/{project-id}.js`.
3. JaneBot expands the request it sends to Codex so the real behavior is implemented in `src/{project-id}.js`.
4. JaneBot allows supporting modules under `src/` when the generated project needs clearer structure.
5. JaneBot expects the generated command to work through both `node src/{project-id}.js` and `npm link`.

## Module Policy

Generated code must stay modular while preserving the direct command surface.

- Code modules must have less than 120 lines of code.
- Functions must never be more than 60 lines long.
- `src/{project-id}.js` is the direct CLI entry point and application flow coordinator.
- Core feature behavior belongs in the entry point or dedicated feature modules under `src/`.
- Housekeeping utilities and common support code belong in separate modules under `src/`.
- Supporting modules should be grouped by responsibility, such as text manipulation, networking, error handling, logging, UI, file system, configuration, constants, data types, or AI.

## Execution Model

The generated `package.json` points its `bin` entry at `src/{project-id}.js`. That means the same file is both the direct Node entry point and the linked command target.

This keeps the command surface flat:

- direct execution uses `node src/{project-id}.js`
- linked execution uses `{project-id}` after `npm link`

For multi-module projects, `src/{project-id}.js` imports the required supporting modules and remains the only package `bin` target.

## Documentation Roles

- `README.md` explains what the generated project does, how to run it, and only mentions optional setup when the generated project actually includes that setup helper.
- `docs/details.md` captures the implementation-facing contract, including the main entry point and the expected location for supporting modules.

## Cleanup

- Generated-project lint output must not remain in the scaffold. If linting creates a `logs/` folder during generation, JaneBot removes it before returning the finished project path.

## Related Pages

- [cli.md](./cli.md)
- [janebot-flow.md](./janebot-flow.md)
- [examples.md](./examples.md)
- [stars1.md](./stars1.md)

<hr>

[Index](./index.md) · [Up](../README.md)

<hr>
