import { buildGeneratedModulePolicy } from './generated-policy.js';
import { getRelativeGeneratedPaths } from './generated-paths.js';
import { escapeMarkdown } from './markdown.js';
import type { GeneratedProjectScaffold } from './types.js';
import { normalizePathSlashes } from './workspace.js';

/**
 * Build technical implementation notes for a generated project folder.
 *
 * @param request Original request text.
 * @param scaffold Resolved generated project paths.
 * @returns Technical details markdown content.
 */
export function buildGeneratedDetails(
    request: string,
    scaffold: GeneratedProjectScaffold
): string {
    const paths = getRelativeGeneratedPaths(scaffold);
    const modulePolicy = buildGeneratedModulePolicy();

    return `# ${escapeMarkdown(scaffold.projectId)} details

## Request

\`${escapeMarkdown(request)}\`

## Implementation Scope

- Main entry point: \`${escapeMarkdown(paths.entryPoint)}\`
- Linkable command target: \`${escapeMarkdown(paths.entryPoint)}\`
- Generated package manifest: \`package.json\`
- User-facing guidance belongs in \`README.md\`.
- Determine all dependencies required by generated imports and CLI execution before finalizing the generated project.
- If \`install.js\` is created, it must install every required dependency with the configured package managers.

## Module Policy

${modulePolicy.replaceAll('{project-id}', scaffold.projectId)}

## Paths

${buildGeneratedPathList(scaffold)}

## Notes

The generated folder was created before invoking Codex so code generation can target a concrete workspace path.
`;
}

/**
 * Build a generated docs index that links to technical project notes.
 *
 * @param scaffold Resolved generated project paths.
 * @returns Docs index markdown content.
 */
export function buildGeneratedDocsIndex(
    scaffold: GeneratedProjectScaffold
): string {
    return `# Documentation

- [details.md](./details.md) - Technical implementation notes for ${escapeMarkdown(scaffold.projectId)}.
`;
}

/**
 * Build absolute path bullets for generated technical notes.
 *
 * @param scaffold Resolved generated project paths.
 * @returns Markdown bullet list.
 */
function buildGeneratedPathList(scaffold: GeneratedProjectScaffold): string {
    return [
        ['Project folder', scaffold.projectDirectory],
        ['Entry point target', scaffold.entryPointPath],
        ['Source directory', scaffold.sourceDirectory],
        ['Package manifest', scaffold.generatedPackageJsonPath],
        ['User documentation', scaffold.readmePath],
        ['Technical documentation', scaffold.detailsPath],
    ]
        .map(
            ([label, filePath]) =>
                `- ${label}: \`${escapeMarkdown(normalizePathSlashes(filePath))}\``
        )
        .join('\n');
}
