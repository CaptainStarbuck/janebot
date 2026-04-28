import path from 'node:path';

import type { GeneratedProjectScaffold } from './types.js';
import { resolveWorkspacePath } from './workspace.js';

/**
 * Build all filesystem paths that make up a generated scaffold.
 *
 * @param projectId Normalized generated project id.
 * @param baseFolder Absolute parent folder for generated projects.
 * @returns Generated project scaffold metadata.
 */
export function createScaffoldPaths(
    projectId: string,
    baseFolder: string
): GeneratedProjectScaffold {
    const projectDirectory = resolveWorkspacePath(
        baseFolder,
        projectId,
        'Generated project folder'
    );
    const sourceDirectory = path.join(projectDirectory, 'src');
    const docsDirectory = path.join(projectDirectory, 'docs');

    return {
        projectId,
        projectDirectory,
        sourceDirectory,
        docsDirectory,
        docsIndexPath: path.join(docsDirectory, 'index.md'),
        entryPointPath: path.join(sourceDirectory, `${projectId}.js`),
        generatedPackageJsonPath: path.join(projectDirectory, 'package.json'),
        gitIgnorePath: path.join(projectDirectory, '.gitignore'),
        prettierIgnorePath: path.join(projectDirectory, '.prettierignore'),
        prettierConfigPath: path.join(projectDirectory, 'prettier.config.js'),
        readmePath: path.join(projectDirectory, 'README.md'),
        detailsPath: path.join(docsDirectory, 'details.md'),
    };
}
