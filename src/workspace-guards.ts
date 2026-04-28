import path from 'node:path';

const WORKSPACE_ROOTS = ['/opt/codex', '/tmp'] as const;

/**
 * Return true when the target path stays within one of the allowed workspace roots.
 *
 * @param targetPath Absolute path to validate.
 * @returns True when the path is inside the workspace.
 */
export function isWithinWorkspace(targetPath: string): boolean {
    return WORKSPACE_ROOTS.some((rootPath) => {
        const relativePath = path.relative(rootPath, targetPath);

        return (
            relativePath === '' ||
            (!relativePath.startsWith('..') && !path.isAbsolute(relativePath))
        );
    });
}
