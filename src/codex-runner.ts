import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import process from 'node:process';

import {
    buildCodexArguments,
    createCodexExecutionOptions,
} from './codex-options.js';
import { captureChildOutput } from './codex-output.js';
import { handleChildClose } from './codex-finalize.js';
import { createLogPath } from './logs.js';
import type { PreparedRunState, RuntimeConfig } from './types.js';

/**
 * Start Codex and attach close handlers for logging and generated finalization.
 *
 * @param runState Prepared JaneBot run state.
 * @param runtimeConfig Runtime preferences.
 * @returns Promise that resolves once the child process is started.
 */
export async function startCodexRun(
    runState: PreparedRunState,
    runtimeConfig: RuntimeConfig
): Promise<void> {
    await fs.mkdir(runtimeConfig.logDirectory, { recursive: true });

    const executionOptions = createCodexExecutionOptions(
        runState.approvalPolicy,
        runState.cliInput.outputMode,
        runState.text,
        runState.scaffold
    );
    const codexArguments = buildCodexArguments(executionOptions);
    const logPath = createLogPath(runtimeConfig);
    const child = spawn(runtimeConfig.codexCommand, codexArguments, {
        cwd: executionOptions.workingDirectory ?? undefined,
        stdio: ['ignore', 'pipe', 'pipe'],
    });
    const { stdoutBuffer, stderrBuffer } = captureChildOutput(child);
    stdoutBuffer.value = buildCommandPreview(
        runtimeConfig.codexCommand,
        codexArguments
    );

    child.on('error', handleChildError);
    child.on('close', (code, signal) => {
        void handleChildClose(code, signal, {
            cliInput: runState.cliInput,
            logPath,
            parsedRequest: runState.parsedRequest,
            scaffold: runState.scaffold,
            stderr: stderrBuffer.value,
            stdout: stdoutBuffer.value,
        });
    });
}

/**
 * Report an immediate process-spawn failure.
 *
 * @param error Child process launch failure.
 * @returns Void.
 */
function handleChildError(error: Error): void {
    console.error('Failed to start codex command:', error.message);
    process.exitCode = 1;
}

/**
 * Build the command preview stored in the transcript log.
 *
 * @param codexCommand Configured Codex executable name.
 * @param codexArguments Arguments passed to Codex.
 * @returns One-line command preview.
 */
function buildCommandPreview(
    codexCommand: string,
    codexArguments: string[]
): string {
    return `${codexCommand} ${codexArguments.join(' ')}\n`;
}
