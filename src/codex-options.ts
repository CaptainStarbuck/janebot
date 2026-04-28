import type {
    CodexExecutionOptions,
    GeneratedProjectScaffold,
    OutputMode,
} from './types.js';
import {
    buildLimitedArguments,
    buildOpenArguments,
    buildWritableArguments,
} from './codex-args.js';

/**
 * Build the Codex execution settings for the current request.
 *
 * @param approvalPolicy Active approval mode.
 * @param outputMode Selected JaneBot output mode.
 * @param requestText User request text.
 * @param scaffold Generated project scaffold when the request creates a project.
 * @returns Codex execution settings.
 */
export function createCodexExecutionOptions(
    approvalPolicy: 'limited' | 'open',
    outputMode: OutputMode,
    requestText: string,
    scaffold: GeneratedProjectScaffold | null
): CodexExecutionOptions {
    if (scaffold !== null) {
        return {
            approvalPolicy: 'limited',
            outputMode,
            requestText,
            workingDirectory: scaffold.projectDirectory,
            writableWorkspace: true,
        };
    }

    return {
        approvalPolicy,
        outputMode,
        requestText,
        workingDirectory: null,
        writableWorkspace: false,
    };
}

/**
 * Build the Codex CLI argument list for the selected execution settings.
 *
 * @param executionOptions Derived execution settings.
 * @returns Ordered CLI argument list.
 */
export function buildCodexArguments(
    executionOptions: CodexExecutionOptions
): string[] {
    if (executionOptions.writableWorkspace) {
        return buildWritableArguments(executionOptions);
    }

    if (executionOptions.approvalPolicy === 'open') {
        return buildOpenArguments(executionOptions);
    }

    return buildLimitedArguments(executionOptions);
}
