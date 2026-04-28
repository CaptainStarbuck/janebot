import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { isWithinWorkspace } from './workspace-guards.js';

const SCRIPT_FILE = fileURLToPath(import.meta.url);
const SCRIPT_DIR = path.dirname(SCRIPT_FILE);

/**
 * Return true when a filesystem entry exists.
 *
 * @param targetPath Absolute or relative filesystem path.
 * @returns True when the entry exists.
 */
export async function pathExists(targetPath: string): Promise<boolean> {
    try {
        await fs.access(targetPath);
        return true;
    } catch {
        return false;
    }
}

/**
 * Read a UTF-8 file when it exists.
 *
 * @param filePath Absolute file path.
 * @returns File contents, or `null` when the file is missing.
 */
export async function readFileIfPresent(
    filePath: string
): Promise<string | null> {
    try {
        return await fs.readFile(filePath, 'utf8');
    } catch (error) {
        const typedError = error as NodeJS.ErrnoException;

        if (typedError.code === 'ENOENT') {
            return null;
        }

        throw error;
    }
}

/**
 * Resolve the package root from the compiled or source CLI entry path.
 *
 * @returns Absolute package root path.
 * @throws Error when the package root cannot be determined.
 */
export async function resolveProjectRoot(): Promise<string> {
    const candidatePaths = [SCRIPT_DIR, path.resolve(SCRIPT_DIR, '..')];
    const pathChecks = await Promise.all(
        candidatePaths.map(async (candidatePath) => ({
            candidatePath,
            hasPackageJson: await pathExists(
                path.join(candidatePath, 'package.json')
            ),
        }))
    );

    for (const pathCheck of pathChecks) {
        if (pathCheck.hasPackageJson) {
            return pathCheck.candidatePath;
        }
    }

    throw new Error('Unable to locate the project root for janebot.');
}

/**
 * Convert a path into slash-normalized text for generated prompts and docs.
 *
 * @param value Raw filesystem path.
 * @returns Slash-normalized path string.
 */
export function normalizePathSlashes(value: string): string {
    return value.replaceAll(path.sep, '/');
}

/**
 * Resolve an absolute path and reject targets outside the allowed workspace.
 *
 * @param basePath Base path used to resolve the candidate.
 * @param candidatePath Candidate path to resolve.
 * @param label Human-readable label used in error messages.
 * @returns Absolute validated path.
 * @throws Error when the path escapes the workspace.
 */
export function resolveWorkspacePath(
    basePath: string,
    candidatePath: string,
    label: string
): string {
    const resolvedPath = path.resolve(basePath, candidatePath);

    if (!isWithinWorkspace(resolvedPath)) {
        throw new Error(
            `${label} MUST STAY WITHIN /opt/codex OR /tmp. REFUSING TO WRITE OUTSIDE THE WORKSPACE.`
        );
    }

    return resolvedPath;
}
