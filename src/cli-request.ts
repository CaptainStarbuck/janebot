import { normalizeCommandId } from './request.js';
import type { CliInput, OutputMode } from './types.js';
import { printUsage } from './usage.js';

/**
 * Parse the single-request CLI form.
 *
 * @param request Raw request argument.
 * @param outputMode Selected output mode.
 * @returns Parsed CLI input, or `null` when the request is empty.
 */
export function parsePromptOnlyInput(
    request: string,
    outputMode: OutputMode
): CliInput | null {
    const text = request.trim();

    if (!text) {
        console.error('Error: cannot submit an empty prompt.');
        printUsage();
        return null;
    }

    return { commandId: null, outputMode, request: text };
}

/**
 * Parse the explicit command id plus request CLI form.
 *
 * @param commandId Raw explicit command id.
 * @param request Raw request argument.
 * @param outputMode Selected output mode.
 * @returns Parsed CLI input, or `null` when validation fails.
 */
export function parseExplicitIdInput(
    commandId: string,
    request: string,
    outputMode: OutputMode
): CliInput | null {
    const text = request.trim();

    if (!commandId.trim() || !text) {
        printEmptyExplicitInputError(commandId);
        return null;
    }

    try {
        normalizeCommandId(commandId);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error(`Error: ${message}`);
        printUsage();
        return null;
    }

    return { commandId, outputMode, request: text };
}

/**
 * Print validation feedback for missing explicit-id form values.
 *
 * @param commandId Raw explicit command id.
 * @returns Void.
 */
function printEmptyExplicitInputError(commandId: string): void {
    const message = !commandId.trim()
        ? 'command id cannot be empty.'
        : 'cannot submit an empty prompt.';

    console.error(`Error: ${message}`);
    printUsage();
}
