import process from 'node:process';

import { extractFinalResponse } from './codex-output.js';
import type { CliInput } from './types.js';

/**
 * Validate Codex process output and exit metadata.
 *
 * @param code Child exit code.
 * @param signal Exit signal when present.
 * @param context Captured run context.
 * @returns True when the run can continue to finalization.
 */
export function validateCodexExit(
    code: number | null,
    signal: NodeJS.Signals | null,
    context: { cliInput: CliInput; stderr: string; stdout: string }
): boolean {
    if (signal) {
        console.error(`codex command terminated with signal: ${signal}`);
        process.exitCode = 1;
        return false;
    }

    if (typeof code === 'number' && code !== 0) {
        console.error(`codex command exited with status ${code}`);
        process.exitCode = code;
        return false;
    }

    return validateCodexOutput(context);
}

/**
 * Validate that Codex returned usable output for the selected mode.
 *
 * @param context Captured run context.
 * @returns True when output validation passes.
 */
function validateCodexOutput(context: {
    cliInput: CliInput;
    stderr: string;
    stdout: string;
}): boolean {
    if (!context.stdout.trim() && !context.stderr.trim()) {
        console.error('No response captured from codex.');
        process.exitCode = 1;
        return false;
    }

    if (
        context.cliInput.outputMode === 'readable' &&
        !extractFinalResponse(context.stdout)
    ) {
        console.error('No final response captured from codex.');
        process.exitCode = 1;
        return false;
    }

    return true;
}
