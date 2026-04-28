import fs from 'node:fs/promises';
import path from 'node:path';

import { resolveProjectRoot } from './workspace.js';

/**
 * Read the package version from the project package.json file.
 *
 * @returns The validated package version string.
 * @throws Error when the version field is missing or not a string.
 */
export async function readProjectVersion(): Promise<string> {
    const projectRoot = await resolveProjectRoot();
    const packageJsonText = await fs.readFile(
        path.join(projectRoot, 'package.json'),
        'utf8'
    );
    const packageMetadata: unknown = JSON.parse(packageJsonText);

    if (!hasPackageVersion(packageMetadata)) {
        throw new Error('Unable to read version from package.json.');
    }

    return packageMetadata.version;
}

/**
 * Return true when parsed package metadata includes a usable version.
 *
 * @param packageMetadata Parsed package.json value.
 * @returns True when a non-empty string version exists.
 */
function hasPackageVersion(
    packageMetadata: unknown
): packageMetadata is { version: string } {
    return (
        typeof packageMetadata === 'object' &&
        packageMetadata !== null &&
        'version' in packageMetadata &&
        typeof packageMetadata.version === 'string' &&
        packageMetadata.version.length > 0
    );
}
