import process from 'node:process';

import type {
    CliInput,
    GeneratedProjectScaffold,
    ParsedRequest,
    PreparedRunState,
} from './types.js';

/**
 * Apply JaneBot's trailing exclamation mark approval shortcut.
 *
 * @param text Prompt text before approval shortcut handling.
 * @param cliInput Validated CLI input.
 * @param parsedRequest Parsed request metadata.
 * @param scaffold Optional generated project scaffold.
 * @returns Prepared run state.
 */
export function normalizeApprovalPolicy(
    text: string,
    cliInput: CliInput,
    parsedRequest: ParsedRequest,
    scaffold: GeneratedProjectScaffold | null
): PreparedRunState {
    if (!text.endsWith('!')) {
        return {
            approvalPolicy: 'limited',
            cliInput,
            parsedRequest,
            scaffold,
            text,
        };
    }

    const trimmedText = text.slice(0, -1).trimEnd();

    if (!trimmedText) {
        console.error('Error: cannot submit an empty prompt.');
        process.exit(1);
    }

    return {
        approvalPolicy: 'open',
        cliInput,
        parsedRequest,
        scaffold,
        text: trimmedText,
    };
}
