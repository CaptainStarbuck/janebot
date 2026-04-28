import fs from 'node:fs/promises';

import {
    buildGeneratedGitIgnore,
    buildGeneratedPackageJson,
    buildGeneratedPrettierIgnore,
} from './generated-files.js';
import {
    buildGeneratedDetails,
    buildGeneratedDocsIndex,
    buildGeneratedReadme,
} from './generated-readme.js';
import type { GeneratedProjectScaffold, ParsedRequest } from './types.js';

/**
 * Write baseline generated project files after directories are ready.
 *
 * @param parsed Parsed request metadata.
 * @param scaffold Generated project scaffold metadata.
 * @param sourcePrettierConfigPath JaneBot root Prettier config path.
 * @returns Promise that resolves when all files are written.
 */
export async function writeScaffoldFiles(
    parsed: ParsedRequest,
    scaffold: GeneratedProjectScaffold,
    sourcePrettierConfigPath: string
): Promise<void> {
    await Promise.all([
        writeFile(
            scaffold.generatedPackageJsonPath,
            buildGeneratedPackageJson(scaffold)
        ),
        writeFile(scaffold.gitIgnorePath, buildGeneratedGitIgnore()),
        fs.copyFile(sourcePrettierConfigPath, scaffold.prettierConfigPath),
        writeFile(scaffold.prettierIgnorePath, buildGeneratedPrettierIgnore()),
        writeFile(
            scaffold.readmePath,
            buildGeneratedReadme(parsed.request, scaffold, {
                installHelperExists: false,
            })
        ),
        writeFile(scaffold.docsIndexPath, buildGeneratedDocsIndex(scaffold)),
        writeFile(
            scaffold.detailsPath,
            buildGeneratedDetails(parsed.request, scaffold)
        ),
    ]);
}

/**
 * Write a generated file and optionally mark it executable.
 *
 * @param filePath Absolute file path to write.
 * @param content File contents.
 * @param executable Whether the file should be marked executable.
 * @returns Promise that resolves when the write is complete.
 */
export async function writeFile(
    filePath: string,
    content: string,
    executable = false
): Promise<void> {
    await fs.writeFile(filePath, content, 'utf8');

    if (executable) {
        await fs.chmod(filePath, 0o755);
    }
}
