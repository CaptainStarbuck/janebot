# Conversion Plan

## Introduction

JaneBot was created to the specs provided in `janebot/instructions.md` and corrected significantly using the "REVISION:" section in that file. The entire JaneBot project is available in the local `janebot` folder.

Those instructions and the generated projects are still incorrect in important ways. This `hey-hey` project will correct that by merging the useful behavior from the original `hey-cli` project and `janebot`. The end goal is for this project to replace `janebot`.

## Target behavior

The `hey` CLI command wraps the `codex` CLI command. It passes a string from the CLI to the agent invoked by Codex, and the agent executes the task.

Example:

`hey "how many hours are there in the time zones between sydney australia and new york?"`

Expected result:

> Sydney and New York are usually **14 to 16 hours apart**, depending on daylight saving time in each place.

Another example:

`hey "create a JS that outputs the number of hours between two provided TZ codes. save that in /tmp/tzdiff!"`

In the original `hey-cli` design, the exclamation point authorized file system changes for tasks that needed them.

JaneBot was intended to extend `hey-cli` by generating a project folder, installation support, execution code, and documentation.

Example:

`janebot tz-diff "create a JS that outputs the number of hours between two provided TZ codes."`

That should result in a folder `tz-diff` containing `src/tz-diff.js` and any supporting files needed for that generated project.

## Current problems

See folder `tod2` for examples.

- `docs.md` is created, but it is only partially correct.
- `install.js` only outputs error text and does not install anything.
- `run.js` only describes what should happen and does not implement it.
- The project-specific code file, such as `tod2.js`, correctly executes `run.js`, but that behavior is no longer the target design.

## Core direction for hey-hey

Any useful functionality from `janebot/janebot.js` will be moved into `src/index.ts`.

This includes:

1. Require the command-line request text to be wrapped in quotes.
2. Read preferences from `.env`.
3. Create the target folder for new code and generated project documentation.

## Configuration additions

4. Add `.env` property `NODE_PACKAGE_MANAGER` with allowed values `npm` and `pnpm`.
5. Add `.env` property `OS_PACKAGE_MANAGER` with allowed values `apt` and `none`.

## Agreed corrections to generated project structure

6. Replace generated `docs.md` with two files:
    - `README.md` for user-facing information that explains what the generated project does and how to use it.
    - `docs/details.md` for technical implementation details about the generated project.
7. Treat `src/{id}.js` as the entry point for all generated project functionality. `hey-hey` may create additional modules under `src/` when dedicated feature support or cleaner structure requires them.
8. Remove `run.js` from the generated project design. Its responsibilities should be handled directly by `src/{id}.js` and any supporting modules.

## Agreed installer boundary

9. `hey-hey` is a project generator, not an installer.
10. The job of `hey-hey` is complete when it creates:
    - the generated project files
    - code that uses any required dependencies
    - documentation that explains setup and usage
    - an `install.js` helper when setup work is needed
11. `install.js` is optional. Generated projects may include it when dependency installation or environment setup is required.
12. The user chooses whether to run `install.js`. Running that script is the permission step for dependency installation.
13. `hey-hey` should not inspect the current machine and selectively install missing dependencies as part of generation. Instead, the generated project should contain the information and tooling needed to install dependencies on the current system or a different one later.
14. Code generation must include installation instructions in the generated project's `README.md`, and `install.js` should be presented as an optional setup helper rather than as part of generation itself.
15. If `install.js` is present, its purpose should be explicit: use it only when the generated project requires dependency installation or environment setup.

## Installer behavior requirements

16. When `install.js` is generated, it must install dependencies based on the requirements of the generated project.

Examples:

- If PHP 8.4 is required, the installer may use `OS_PACKAGE_MANAGER` to install the correct package.
- If an npm package is required, the installer may use `NODE_PACKAGE_MANAGER` to install that package.

## Permission model

17. The exclamation-point permission model from the original `hey-cli` does not need to carry forward into `hey-hey`.
18. `hey-hey` always creates folders and writes project files, so those writes are part of its normal behavior.
19. For generated projects created by `hey-hey`, assume they have permission to do what they were created to do. A more granular permission model for generated utilities may be added later if needed.

## Intelligent processing support

20. If a generated project requires intelligent processing, `src/{id}.js` should call a separate module in its generated code folder that wraps and executes the required query behavior.
21. That module may incorporate code derived from `hey-hey` itself when appropriate.
22. The response from that query may be:
    - code returned for execution
    - text returned for processing or direct output by `{id}.js`

Examples:

- A project that processes local data deterministically does not need a remote model.
- A project that sends data to a remote LLM for analysis may return that response directly to the user.
- Some requests may require Codex to create additional code within the generated project, execute that code, and incorporate the result into the final output.

## Next implementation steps

23. Update `src/index.ts` to absorb the useful project-generation behavior from `janebot/janebot.js`.

-   - Command id normalization and slug generation via `normalizeCommandId()` and `slugify()` so generated project names and command names stay filesystem-safe.
-   - Template-safe string escaping via `escapeTemplateLiteral()` for generated source and documentation content.
-   - Workspace path enforcement via `isWithinWorkspace()` so configured output paths stay inside `/opt/codex` or `/tmp`.
-   - Local `.env` parsing and runtime config loading via `parseEnvFile()` and `loadRuntimeConfig()`, including validated runtime path resolution.
-   - Path resolution for generated project folders, `src/` entry-point locations, and generated package manifests using `path.join()` and `path.resolve()`.
-   - Request parsing utilities such as `parseRequest()` that turn free-form requests into structured generation metadata.
-   - File creation helpers via `writeFile()` with optional executable permissions for generated scripts.
-   - File existence handling via `pathExists()` and `readFileIfPresent()` so existing scaffold targets can be safely reused.
-   - Generated project assembly via `createGeneratedProjectScaffold()`, including folder creation and coordinated writing of scaffold files.
-   - Generated scaffold content builders such as `buildGeneratedPackageJson()`, `buildGeneratedEntryPoint()`, `buildGeneratedReadme()`, and `buildGeneratedDetails()` that support the current README/details/entry-point generation flow.
-   - CLI argument validation in `getQuotedRequest()` and `main()` that enforces quoted request input and reports clear usage errors.

24. Remove `run.js` generation and route execution through `src/{id}.js` as the generated entry point.

## ReBranding Anomalies

- The legacy `/janebot` folder still contains the original JaneBot package, docs, and instructions. Those references are intentionally left in place until that folder is removed from the repo.
- The sample generated `tod2` files still reference the older `/opt/codex/janebot` output layout and pre-migration scaffold format. They are examples of legacy output, not the current JaneBot CLI flow.
