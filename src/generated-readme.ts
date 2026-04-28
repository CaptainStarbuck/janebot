import { getRelativeGeneratedPaths } from './generated-paths.js';
import { escapeMarkdown } from './markdown.js';
import type {
    GeneratedProjectScaffold,
    GeneratedReadmeOptions,
} from './types.js';
export {
    buildGeneratedDetails,
    buildGeneratedDocsIndex,
} from './generated-details.js';

/**
 * Build user-facing documentation for a generated project folder.
 *
 * @param request Original request text.
 * @param scaffold Resolved generated project paths.
 * @param options File-aware README rendering options.
 * @returns README markdown content.
 */
export function buildGeneratedReadme(
    request: string,
    scaffold: GeneratedProjectScaffold,
    options: GeneratedReadmeOptions
): string {
    const paths = getRelativeGeneratedPaths(scaffold);
    const installationSection = options.installHelperExists
        ? buildInstallationSection()
        : '';
    const installFileBullet = options.installHelperExists
        ? '\n- `install.js` is available as an optional setup helper when dependency installation or environment preparation is required.'
        : '';

    return `# ${escapeMarkdown(scaffold.projectId)}

## What This Project Does

This generated project folder was created by \`janebot\` for the following request:

\`${escapeMarkdown(request)}\`

## How To Use It

- Review the generated logic in \`${escapeMarkdown(paths.entryPoint)}\`.
- Run the entry point with Node.js:

\`\`\`bash
node ${escapeMarkdown(paths.entryPoint)}
\`\`\`
${installationSection}

## Project Files

- \`${escapeMarkdown(paths.entryPoint)}\` is the generated project entry point and executable command target.
- \`package.json\` defines the generated command name and project metadata.${installFileBullet}
- \`README.md\` explains what the project does and how to use it.
- \`${escapeMarkdown(paths.details)}\` records implementation details for maintainers.
- Supporting source modules live under \`src/\` when the generated project needs dedicated core or helper code.

## Status

The generated project folder, entry point, package manifest, and documentation are created during the same JaneBot run that implements the original request.
`;
}

/**
 * Build optional setup helper guidance for generated READMEs.
 *
 * @returns Installation markdown content.
 */
function buildInstallationSection(): string {
    return `
## Installation

- Run the generated setup helper when the target system still needs dependency installation or environment setup:

\`\`\`bash
node install.js
\`\`\`

- Review the generated project files before running setup commands on a target system.
`;
}
