<hr>

[Index](./index.md) · [Up](../README.md)

<hr>

# JaneBot CLI

This page describes the supported `janebot` CLI argument forms and the request-handling behavior behind them.

## Argument Forms

- `janebot "{request}"` sends one quoted request string with no explicit command id.
- `janebot --output readable|json "{request}"` sends one quoted request string with an explicit output mode.
- `janebot {id} "{request}"` sends a normalized explicit id plus one quoted request string.
- `janebot --output readable|json {id} "{request}"` combines an explicit output mode with an explicit generated project id.
- `janebot --version` and `janebot -v` print the project version from `package.json` and exit locally.
- `janebot --help`, `janebot help`, and `janebot -?` print CLI usage guidance and exit locally.

The request text must be quoted so the shell passes it to JaneBot as a single argument.

The version and help forms are handled inside JaneBot and are not forwarded to Codex.

## Source Layout

JaneBot keeps `src/index.ts` as the executable CLI entry point. Supporting modules under `src/` handle local commands, argument parsing, request classification, runtime configuration, workspace path validation, generated project scaffold files, generation prompts, Codex arguments, child process output capture, transcript logging, and generated-project cleanup.

The source layout follows the same modularity policy JaneBot applies to generated projects. Modules stay under 120 lines, functions stay at 60 lines or less, and the direct entry point coordinates flow rather than holding all implementation details.

## Output Modes

JaneBot streams Codex output live to the terminal while the run is in progress and still writes the complete transcript to `JANEBOT_LOG_DIR`.

- `--output readable` is the default mode. JaneBot streams the human-readable Codex terminal output live.
- `--output json` passes `--json` to `codex exec` and streams raw JSONL events directly.

The JSON event stream can expose Codex event and tool-transaction details, but it does not expose hidden chain-of-thought. If you run Codex directly outside JaneBot, `codex --no-alt-screen` can preserve terminal scrollback for interactive sessions, but it does not change JaneBot's non-interactive wrapper behavior.

## Direct Request Execution

When the user runs `janebot "{request}"`, JaneBot treats the quoted text as the full request payload. If the request does not match the generated-project trigger logic, JaneBot forwards the request to Codex immediately as a direct task without creating a generated project folder first.

This is the plain execution path for requests that do not look like code-generation work such as creating a tool, building a script, or generating a CLI.

## Generated Project Trigger Rules

JaneBot switches into generated-project mode when the request text looks like code-generation work. The current trigger logic requires a code or project target plus either a direct generation verb or a conversational generation prefix:

1. The request includes a code or project target such as `command`, `cli`, `tool`, `utility`, `project`, `script`, `js`, `javascript`, `ts`, `typescript`, `module`, or `app`.
2. The request also includes either:
    - a generation-style keyword such as `create`, `build`, `generate`, `make`, or `write`
    - a conversational prefix such as `give me`, `I want`, or `I need`

Examples that trigger generated-project mode include:

- `janebot "create a CLI to summarize CSV files"`
- `janebot "give me a JavaScript tool that compares two folders"`
- `janebot "I want a TypeScript app that renames screenshots"`

When both conditions match, JaneBot creates a generated project under the validated `BASE_FOLDER`, writes the baseline scaffold, and runs Codex in that generated folder during the same command.

## Project Id Rules

If the user runs `janebot {id} "{request}"`, JaneBot normalizes `{id}` and uses it as the generated project id, folder name, entry-point file name, and linked command name.

If the user omits `{id}` and the request still triggers project generation, JaneBot derives the project id from the request text by slugifying it into lowercase hyphenated text. The derived id is trimmed to a short filesystem-safe form, and if no usable text remains JaneBot falls back to `generated-task`.

## Related Pages

- [janebot-flow.md](./janebot-flow.md)
- [generated-project.md](./generated-project.md)
- [examples.md](./examples.md)
- [stars1.md](./stars1.md)

<hr>

[Index](./index.md) · [Up](../README.md)

<hr>
