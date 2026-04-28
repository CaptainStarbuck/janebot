import process from 'node:process';

import { getLocalCliCommand, printUsage } from './cli.js';
import { readProjectVersion } from './package-info.js';

/**
 * Handle local help or version requests without invoking Codex.
 *
 * @param argv CLI arguments after the executable name.
 * @returns True when a local command was handled.
 */
export async function handleLocalCommand(argv: string[]): Promise<boolean> {
    const localCommand = getLocalCliCommand(argv);

    if (localCommand === null) {
        return false;
    }

    if (localCommand.kind === 'help') {
        printUsage();
        return true;
    }

    try {
        console.log(await readProjectVersion());
        return true;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error(`Failed to read project version: ${message}`);
        process.exit(1);
        throw error;
    }
}
