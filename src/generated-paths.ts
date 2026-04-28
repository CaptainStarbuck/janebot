import path from 'node:path';

import type { GeneratedProjectScaffold } from './types.js';
import { normalizePathSlashes } from './workspace.js';

/**
 * Return relative paths shown in generated project docs.
 *
 * @param scaffold Resolved generated project paths.
 * @returns Slash-normalized paths relative to the generated root.
 */
export function getRelativeGeneratedPaths(scaffold: GeneratedProjectScaffold): {
    entryPoint: string;
    details: string;
} {
    return {
        entryPoint: normalizePathSlashes(
            path.relative(scaffold.projectDirectory, scaffold.entryPointPath)
        ),
        details: normalizePathSlashes(
            path.relative(scaffold.projectDirectory, scaffold.detailsPath)
        ),
    };
}
