<hr>

[Index](./index.md) · [Up](../README.md)

<hr>

# Stars Example

This example shows how JaneBot creates a full generated project from an explicit project id. It uses `stars1` as the generated folder, command name, and source entry point so the generated project structure is easy to follow.

** CLI **

`janebot stars1 "Create an app where execution of the command will display ASCII art on the screen - a five point star with a random size of from 20 to 70 characters."`

Because the argument "stars1" is provided, a new project is created under the active `BASE_FOLDER`. The folder is "stars1" and the code flow begins in "stars1/src/stars1.js".

## Structure

- `{BASE_FOLDER}/stars1/README.md` describes the generated project from the user perspective.
- `{BASE_FOLDER}/stars1/docs/index.md` links generated project documentation.
- `{BASE_FOLDER}/stars1/docs/details.md` records implementation scope and resolved paths for maintainers.
- `{BASE_FOLDER}/stars1/package.json` maps the `stars1` command name to `src/stars1.js` for `npm link`.
- `{BASE_FOLDER}/stars1/src/stars1.js` is the primary generated program entry point where Codex must place the real application logic.
- A simple `eslint.config.js` is provided for linting JavaScript.
- A `CHANGELOG.md` file is initialized.
- A `docs` folder is created with an index.md that links to details.md and other generated project docs.

## Example Flow

The `stars1` naming example demonstrates the runtime handoff that JaneBot expects generated projects to preserve:

1. A user runs `node src/stars1.js` inside `{BASE_FOLDER}/stars1`, or runs `stars1` after `npm link` resolves the command through `{BASE_FOLDER}/stars1/package.json`.
2. `src/stars1.js` performs the project's actual work and owns the application behavior.
3. If the project grows, `src/stars1.js` imports focused supporting modules from the same `src/` tree without changing the command surface.

The generated entry point is both the direct Node target and the `npm link` command target. That keeps the execution path flat and keeps application behavior owned by `src/stars1.js` and its supporting modules.

Generated modules stay under 120 lines of code, and generated functions stay at 60 lines or less. Core star rendering behavior can live in the entry point or a dedicated rendering module, while helper code such as random sizing or formatting can live in separate modules under `src/`.

## Related Pages

- [cli.md](./cli.md)
- [janebot-flow.md](./janebot-flow.md)
- [generated-project.md](./generated-project.md)

<hr>

[Index](./index.md) · [Up](../README.md)

<hr>
