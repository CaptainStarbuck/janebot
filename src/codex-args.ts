import type { CodexExecutionOptions } from './types.js';

/**
 * Add JSON output mode and request text to a Codex argument list.
 *
 * @param args Base Codex argument list.
 * @param executionOptions Derived execution settings.
 * @returns Final Codex argument list.
 */
export function appendOutputAndRequest(
    args: string[],
    executionOptions: CodexExecutionOptions
): string[] {
    if (executionOptions.outputMode === 'json') {
        args.push('--json');
    }

    args.push(executionOptions.requestText);
    return args;
}

/**
 * Build arguments for validated generated-project write access.
 *
 * @param executionOptions Derived execution settings.
 * @returns Codex arguments.
 */
export function buildWritableArguments(
    executionOptions: CodexExecutionOptions
): string[] {
    const args = ['--dangerously-bypass-approvals-and-sandbox'];

    if (executionOptions.workingDirectory !== null) {
        args.push('--cd', executionOptions.workingDirectory);
    }

    args.push('exec', '--skip-git-repo-check');
    return appendOutputAndRequest(args, executionOptions);
}

/**
 * Build arguments for direct requests that opt into open execution.
 *
 * @param executionOptions Derived execution settings.
 * @returns Codex arguments.
 */
export function buildOpenArguments(
    executionOptions: CodexExecutionOptions
): string[] {
    return appendOutputAndRequest(
        ['--full-auto', 'exec', '--skip-git-repo-check'],
        executionOptions
    );
}

/**
 * Build arguments for default read-only direct requests.
 *
 * @param executionOptions Derived execution settings.
 * @returns Codex arguments.
 */
export function buildLimitedArguments(
    executionOptions: CodexExecutionOptions
): string[] {
    return appendOutputAndRequest(
        [
            '--ask-for-approval',
            'untrusted',
            '--sandbox',
            'read-only',
            'exec',
            '--skip-git-repo-check',
        ],
        executionOptions
    );
}
