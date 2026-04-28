import path from 'node:path';

import { escapeTemplateLiteral } from './markdown.js';
import type { GeneratedProjectScaffold } from './types.js';
import { normalizePathSlashes } from './workspace.js';

/**
 * Build a generated Prettier ignore file for convenience formatting support.
 *
 * @returns Prettier ignore file content.
 */
export function buildGeneratedPrettierIgnore(): string {
    return `# this file is required for ignores because the feature isn't supported in prettier.config.cjs yet.
.git
dist
node_modules
`;
}

/**
 * Build a generated Git ignore file for the scaffold root.
 *
 * @returns Git ignore file content.
 */
export function buildGeneratedGitIgnore(): string {
    return `dist
logs
node_modules

*.log
.eslintcache
.env
.env.*
!.env.example
`;
}

/**
 * Build a baseline generated entry point file for project-generation requests.
 *
 * @param request Original request text.
 * @param scaffold Resolved generated project paths.
 * @returns Entry point source content.
 */
export function buildGeneratedEntryPoint(
    request: string,
    scaffold: GeneratedProjectScaffold
): string {
    const message = `Replace this placeholder in ${scaffold.projectId}.js with logic for: ${request}`;

    return `#!/usr/bin/env node

/**
 * Main entry point for the generated ${escapeTemplateLiteral(scaffold.projectId)} project.
 *
 * Replace this placeholder implementation with the generated project logic that
 * satisfies the original request.
 *
 * @returns {void}
 */
function main() {
  console.log(\`${escapeTemplateLiteral(message)}\`);
}

main();
`;
}

/**
 * Build a baseline package manifest that exposes the generated command.
 *
 * @param scaffold Resolved generated project paths.
 * @returns Package manifest content.
 */
export function buildGeneratedPackageJson(
    scaffold: GeneratedProjectScaffold
): string {
    const relativeEntryPointPath = normalizePathSlashes(
        path.relative(scaffold.projectDirectory, scaffold.entryPointPath)
    );

    return `${JSON.stringify(
        {
            name: scaffold.projectId,
            version: '0.1.0',
            private: true,
            type: 'module',
            bin: {
                [scaffold.projectId]: `./${relativeEntryPointPath}`,
            },
        },
        null,
        4
    )}
`;
}
