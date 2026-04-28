/**
 * Build the generated project modularity policy shared by docs and prompts.
 *
 * @returns Markdown bullets that describe generated source structure limits.
 */
export function buildGeneratedModulePolicy(): string {
    return `- Keep each generated code module under 120 lines of code.
- Keep every generated function at 60 lines or less.
- Use \`src/{project-id}.js\` as the direct CLI entry point and application flow coordinator.
- Put core feature behavior in the entry point or dedicated feature modules under \`src/\`.
- Put housekeeping utilities and common support code in separate modules under \`src/\`.
- Group supporting modules by responsibility, such as text manipulation, networking, error handling, logging, UI, file system, configuration, constants, data types, or AI.`;
}
