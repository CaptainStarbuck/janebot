import fs from 'node:fs/promises';
import path from 'node:path';

import { createScaffoldPaths } from './generated-scaffold-paths.js';
import { writeFile, writeScaffoldFiles } from './generated-scaffold-writer.js';
import { buildGeneratedReadme } from './generated-readme.js';
import { buildGeneratedEntryPoint } from './generated-files.js';
import type { GeneratedProjectScaffold, ParsedRequest } from './types.js';
import { pathExists, resolveProjectRoot } from './workspace.js';

/**
 * Create the target folder and baseline documentation for generation requests.
 *
 * @param parsed Parsed request metadata.
 * @param baseFolder Absolute base folder that will contain the generated project.
 * @returns Created project scaffold metadata.
 */
export async function createGeneratedProjectScaffold(
    parsed: ParsedRequest,
    baseFolder: string
): Promise<GeneratedProjectScaffold> {
    const projectRoot = await resolveProjectRoot();
    const scaffold = createScaffoldPaths(parsed.projectId, baseFolder);
    const sourcePrettierConfigPath = path.join(
        projectRoot,
        'prettier.config.js'
    );

    await createScaffoldDirectories(scaffold);
    await writeEntryPointWhenMissing(parsed, scaffold);
    await writeScaffoldFiles(parsed, scaffold, sourcePrettierConfigPath);

    return scaffold;
}

/**
 * Refresh the generated README so it reflects the files Codex actually created.
 *
 * @param request Original request text.
 * @param scaffold Generated project scaffold metadata.
 * @returns Promise that resolves when the README is updated.
 */
export async function refreshGeneratedReadme(
    request: string,
    scaffold: GeneratedProjectScaffold
): Promise<void> {
    const installHelperPath = path.join(
        scaffold.projectDirectory,
        'install.js'
    );
    const installHelperExists = await pathExists(installHelperPath);

    await writeFile(
        scaffold.readmePath,
        buildGeneratedReadme(request, scaffold, { installHelperExists })
    );
}

/**
 * Remove generated lint logs so scaffolded projects do not retain transient reports.
 *
 * @param scaffold Generated project scaffold metadata.
 * @returns Promise that resolves when cleanup completes.
 */
export async function removeGeneratedLogsFolder(
    scaffold: GeneratedProjectScaffold
): Promise<void> {
    const logsDirectory = path.join(scaffold.projectDirectory, 'logs');

    await fs.rm(logsDirectory, { recursive: true, force: true });
}

/**
 * Create source and documentation directories for a scaffold.
 *
 * @param scaffold Generated project scaffold metadata.
 * @returns Promise that resolves when directories exist.
 */
async function createScaffoldDirectories(
    scaffold: GeneratedProjectScaffold
): Promise<void> {
    await Promise.all([
        fs.mkdir(scaffold.sourceDirectory, { recursive: true }),
        fs.mkdir(scaffold.docsDirectory, { recursive: true }),
    ]);
}

/**
 * Write the placeholder entry point only when it does not exist.
 *
 * @param parsed Parsed request metadata.
 * @param scaffold Generated project scaffold metadata.
 * @returns Promise that resolves when the entry point is ready.
 */
async function writeEntryPointWhenMissing(
    parsed: ParsedRequest,
    scaffold: GeneratedProjectScaffold
): Promise<void> {
    if (await pathExists(scaffold.entryPointPath)) {
        return;
    }

    await writeFile(
        scaffold.entryPointPath,
        buildGeneratedEntryPoint(parsed.request, scaffold),
        true
    );
}
