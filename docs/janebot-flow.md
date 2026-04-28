<hr>

[Index](./index.md) · [Up](../README.md)

<hr>

# JaneBot Flow

This page describes how JaneBot routes a request into either direct execution mode or generated-project mode.

## Direct Execution Flow

When the request does not match the generated-project trigger rules, JaneBot keeps the current project as the execution context and forwards the request to Codex immediately.

The direct execution path does not create a generated project scaffold. It is the path used for requests that should be handled as an immediate task instead of a new utility or project.

During the run, JaneBot streams Codex output live to the terminal. The default readable mode streams the normal Codex terminal output, while `--output json` streams raw JSONL events from `codex exec --json`.

The JaneBot source uses `src/index.ts` as the direct CLI entry point and delegates focused responsibilities to supporting modules under `src/`. CLI parsing, runtime configuration, generated scaffold writing, Codex argument construction, process output capture, transcript logging, and generated-project finalization each live in dedicated modules.

## Generated Project Flow

When the request text matches the generated-project trigger rules, JaneBot changes to scaffold-and-run behavior. This includes direct generation phrasing such as `create a tool` and conversational phrasing such as `give me a tool` or `I want a CLI` when the request still names a code target.

1. JaneBot resolves `BASE_FOLDER` from `.env` or falls back to `/tmp`.
2. JaneBot validates that the generated project path stays inside `/opt/codex` or `/tmp`.
3. JaneBot chooses a project id from the explicit `{id}` argument or derives one from the request text.
4. JaneBot creates the generated project folder and baseline files before Codex starts implementation.
5. JaneBot expands the original request with generation-specific guidance that points Codex at the scaffolded folder and requires real implementation during the same run.
6. JaneBot invokes Codex with the generated project folder as the working root and writable workspace.

The expanded request requires modular generated code. `src/{project-id}.js` remains the direct executable entry point, and supporting modules under `src/` hold focused core behavior or helper code when that keeps modules below the generated project size limits.

## Output Boundaries

The generated-project path is validated before JaneBot grants Codex direct write access. This keeps generated output inside the allowed workspace roots while still letting Codex complete the requested implementation immediately.

## Related Pages

- [cli.md](./cli.md)
- [generated-project.md](./generated-project.md)
- [examples.md](./examples.md)
- [stars1.md](./stars1.md)

<hr>

[Index](./index.md) · [Up](../README.md)

<hr>
