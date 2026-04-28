import process from 'node:process';

import { validateCodexExit } from './codex-validation.js';
import {
    refreshGeneratedReadme,
    removeGeneratedLogsFolder,
} from './generated-scaffold.js';
import { writeLog } from './logs.js';
import type {
    CliInput,
    GeneratedProjectScaffold,
    ParsedRequest,
} from './types.js';
import { normalizePathSlashes } from './workspace.js';

/**
 * Finalize CLI output after the spawned Codex process exits.
 *
 * @param code Child exit code.
 * @param signal Exit signal when present.
 * @param context Captured run context needed for finalization.
 * @returns Promise that resolves when finalization finishes.
 */
export async function handleChildClose(
    code: number | null,
    signal: NodeJS.Signals | null,
    context: {
        cliInput: CliInput;
        logPath: string;
        parsedRequest: ParsedRequest;
        scaffold: GeneratedProjectScaffold | null;
        stderr: string;
        stdout: string;
    }
): Promise<void> {
    await writeLog(context.logPath, context.stdout, context.stderr);

    if (!validateCodexExit(code, signal, context)) {
        return;
    }

    if (context.scaffold !== null) {
        await finalizeGeneratedProject(context.parsedRequest, context.scaffold);
    }
}

/**
 * Refresh generated project docs and clean transient logs.
 *
 * @param parsedRequest Parsed request metadata.
 * @param scaffold Generated project scaffold metadata.
 * @returns Promise that resolves when finalization finishes.
 */
async function finalizeGeneratedProject(
    parsedRequest: ParsedRequest,
    scaffold: GeneratedProjectScaffold
): Promise<void> {
    try {
        await refreshGeneratedReadme(parsedRequest.request, scaffold);
        await removeGeneratedLogsFolder(scaffold);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error(`Failed to finalize generated project files: ${message}`);
        process.exitCode = 1;
        return;
    }

    console.log(
        `\nGenerated project folder: ${normalizePathSlashes(scaffold.projectDirectory)}`
    );
}
