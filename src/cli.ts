import type { CliInput, LocalCliCommand, OutputMode } from './types.js';
import { parseExplicitIdInput, parsePromptOnlyInput } from './cli-request.js';
import { printUsage } from './usage.js';
export { printUsage } from './usage.js';

/**
 * Detect local-only CLI commands that must not be forwarded to Codex.
 *
 * @param argv CLI arguments after the executable name.
 * @returns Local command metadata when matched, otherwise `null`.
 */
export function getLocalCliCommand(argv: string[]): LocalCliCommand | null {
    if (argv.length !== 1) {
        return null;
    }

    const [value] = argv;

    if (value === '--version' || value === '-v') {
        return { kind: 'version' };
    }

    if (value === '--help' || value === 'help' || value === '-?') {
        return { kind: 'help' };
    }

    return null;
}

/**
 * Normalize CLI arguments into either a quoted request or an explicit id plus request.
 *
 * @param argv CLI arguments after the executable name.
 * @returns Parsed CLI input, or `null` when validation fails.
 */
export function getCliInput(argv: string[]): CliInput | null {
    const parsedOutput = parseOutputMode(argv);

    if (parsedOutput === null) {
        return null;
    }

    return parseRequestArguments(parsedOutput.argv, parsedOutput.outputMode);
}

/**
 * Parse and strip the optional `--output` argument pair.
 *
 * @param argv CLI arguments after the executable name.
 * @returns Remaining argv with selected output mode, or `null` on errors.
 */
function parseOutputMode(
    argv: string[]
): { argv: string[]; outputMode: OutputMode } | null {
    if (argv[0] !== '--output') {
        return { argv: [...argv], outputMode: 'readable' };
    }

    const selectedMode = argv[1];

    if (selectedMode !== 'readable' && selectedMode !== 'json') {
        console.error('Error: --output must be either readable or json.');
        printUsage();
        return null;
    }

    return { argv: argv.slice(2), outputMode: selectedMode };
}

/**
 * Parse the request and optional explicit project id arguments.
 *
 * @param argv CLI arguments after local options are removed.
 * @param outputMode Selected output mode.
 * @returns Parsed CLI input, or `null` on validation errors.
 */
function parseRequestArguments(
    argv: string[],
    outputMode: OutputMode
): CliInput | null {
    if (argv.length === 0 || argv.length > 2) {
        printArgumentCountError(argv.length);
        return null;
    }

    if (argv.length === 1) {
        return parsePromptOnlyInput(argv[0], outputMode);
    }

    return parseExplicitIdInput(argv[0], argv[1], outputMode);
}

/**
 * Print the correct validation message for an invalid argument count.
 *
 * @param argumentCount Number of remaining arguments.
 * @returns Void.
 */
function printArgumentCountError(argumentCount: number): void {
    if (argumentCount === 0) {
        console.error('Error: no text provided.');
    } else {
        console.error(
            'Error: use janebot [--output readable|json] "{request}" or janebot [--output readable|json] {id} "{request}".'
        );
    }

    printUsage();
}
