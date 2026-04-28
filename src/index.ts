#!/usr/bin/env node
import process from 'node:process';

import { getCliInput } from './cli.js';
import { loadRuntimeConfig } from './config.js';
import { handleLocalCommand } from './local-command.js';
import { prepareRunState } from './run-state.js';
import { startCodexRun } from './codex-runner.js';

/**
 * Run the `janebot` CLI.
 *
 * @returns Promise that resolves when the process work has been scheduled.
 */
async function main(): Promise<void> {
    if (await handleLocalCommand(process.argv.slice(2))) {
        return;
    }

    const runtimeConfig = await readRuntimeConfigOrExit();
    const cliInput = getCliInput(process.argv.slice(2));

    if (cliInput === null) {
        process.exitCode = 1;
        return;
    }

    const runState = await prepareRunState(cliInput, runtimeConfig);

    if (runState !== null) {
        await startCodexRun(runState, runtimeConfig);
    }
}

/**
 * Load runtime preferences or terminate with a clear error.
 *
 * @returns Validated runtime configuration.
 */
async function readRuntimeConfigOrExit(): ReturnType<typeof loadRuntimeConfig> {
    try {
        return await loadRuntimeConfig();
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error(`Failed to load runtime preferences: ${message}`);
        process.exit(1);
        throw error;
    }
}

await main();
