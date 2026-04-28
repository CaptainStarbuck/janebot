<hr>

[Index](./index.md) · [Up](../README.md)

<hr>

# JaneBot Examples

"What can I do with JaneBot?"

Here are examples that show direct workspace analysis, sysadmin reporting, and generated CLI projects. The commands are examples of JaneBot requests and are not executed by this page.

## Direct Analysis Examples

These examples use JaneBot as a direct Codex wrapper. JaneBot does not create a generated project because the request does not ask it to create, build, generate, make, or write a script, tool, CLI, module, app, or project.

### Workspace Disk Usage Report

```bash
janebot "Review disk usage under /opt/codex and /tmp, ignore node_modules and dist folders, and report the largest project folders with likely cleanup candidates. Do not delete anything."
```

JaneBot forwards the request directly to Codex in the current workspace. Codex inspects folders within the allowed workspace paths, summarizes large directories, points out likely temporary files or generated artifacts, and reports cleanup options without changing files.

Use this when a workspace is filling up and the operator needs a quick explanation of where space is being used before deciding what to remove manually.

### Repository Documentation Audit

```bash
janebot "Audit repositories under /opt/codex/repo for missing README.md, CHANGELOG.md, or docs/index.md files, and report gaps by repository. Do not create or edit files."
```

JaneBot forwards the request directly to Codex. Codex scans repository roots under `/opt/codex/repo`, checks for required documentation files, and produces a report grouped by repository.

Use this when maintaining several local projects and checking which repositories need documentation housekeeping before a review or handoff.

## Generated Project Examples

These examples trigger generated-project mode because the request asks JaneBot to create or build a code project. JaneBot creates a project under the configured `BASE_FOLDER`, writes the standard scaffold, and asks Codex to implement the requested utility in that generated project.

### Log Digest CLI

```bash
janebot log-digest "Create a TypeScript CLI that reads log files from a user-provided folder under /opt/codex or /tmp, groups warnings and errors by source file, and writes a markdown incident digest."
```

JaneBot creates a generated project named `log-digest`. Codex implements a CLI that accepts an input folder and output markdown path, validates that both remain within the allowed workspace, scans text log files, extracts warning and error lines, groups repeated messages, and writes a concise digest.

Use this when repeated lint, test, or build logs need to be condensed into a human-readable report for troubleshooting.

### Project Inventory Reporter

```bash
janebot project-inventory "Build a JavaScript CLI that inventories projects under /opt/codex/repo, detects package managers and primary languages, and exports a CSV and markdown summary."
```

JaneBot creates a generated project named `project-inventory`. Codex implements a reporting CLI that walks repository roots, detects signals such as `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, PHP entry files, Python files, and docs folders, then writes both machine-readable CSV and readable markdown.

Use this when a workspace contains many repositories and the operator needs a current overview of technology stacks, dependency managers, and documentation coverage.

### Safe Workspace Archive Planner

```bash
janebot archive-planner "Create a Node.js CLI that analyzes folders under /opt/codex/project and /opt/codex/repo, identifies inactive generated workspaces by modified time and file patterns, and writes an archive plan without moving or deleting files."
```

JaneBot creates a generated project named `archive-planner`. Codex implements a CLI that scans only allowed workspace folders, collects modified times and project markers, classifies folders into keep, review, and archive candidates, and writes a markdown plan plus JSON metadata.

Use this when cleaning up generated or experimental work needs a repeatable review step before any operator performs manual archive or deletion work.

### Stars Example

```bash
janebot stars1 "Create an app where execution of the command will display ASCII art on the screen - a five point star with a random size of from 20 to 70 characters."
```

JaneBot creates a generated project named `stars1`. The [Stars Example](./stars1.md) gives an in-depth view of the folders and files that are created for a full generated project.

Use this when learning how JaneBot turns an explicit project id and app request into a scaffolded project with a command entry point, project documentation, and generated source files.

<hr>

[Index](./index.md) · [Up](../README.md)

<hr>
