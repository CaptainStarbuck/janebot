import path from 'node:path';

import { parseEnvFile } from './env-parser.js';
import type { RuntimeConfig } from './types.js';
import {
    readFileIfPresent,
    resolveProjectRoot,
    resolveWorkspacePath,
} from './workspace.js';

const DEFAULT_CODEX_COMMAND = 'codex';
const DEFAULT_LOG_DIR = '/tmp';
const DEFAULT_BASE_FOLDER = '/tmp';

/**
 * Load runtime preferences from the project `.env` file.
 *
 * @returns Validated runtime configuration.
 */
export async function loadRuntimeConfig(): Promise<RuntimeConfig> {
    const projectRoot = await resolveProjectRoot();
    const envPath = path.join(projectRoot, '.env');
    const envFileContents = await readFileIfPresent(envPath);
    const envValues = envFileContents ? parseEnvFile(envFileContents) : {};
    const codexCommand =
        envValues.CODEX_COMMAND?.trim() ?? DEFAULT_CODEX_COMMAND;

    if (!codexCommand) {
        throw new Error('CODEX_COMMAND in .env cannot be empty.');
    }

    return {
        codexCommand,
        logDirectory: resolveConfiguredPath(
            envValues.JANEBOT_LOG_DIR,
            projectRoot,
            DEFAULT_LOG_DIR,
            'JANEBOT_LOG_DIR'
        ),
        baseFolder: resolveConfiguredPath(
            envValues.BASE_FOLDER,
            projectRoot,
            DEFAULT_BASE_FOLDER,
            'BASE_FOLDER'
        ),
        nodePackageManager: resolveNodePackageManager(
            envValues.NODE_PACKAGE_MANAGER
        ),
        osPackageManager: resolveOsPackageManager(envValues.OS_PACKAGE_MANAGER),
    };
}

/**
 * Validate the configured Node package manager for generated project setup.
 *
 * @param configuredValue Optional `.env` package manager value.
 * @returns Supported Node package manager name.
 */
function resolveNodePackageManager(
    configuredValue: string | undefined
): 'npm' | 'pnpm' {
    const normalizedValue = configuredValue?.trim().toLowerCase() ?? 'npm';

    if (normalizedValue === 'npm' || normalizedValue === 'pnpm') {
        return normalizedValue;
    }

    throw new Error(
        'NODE_PACKAGE_MANAGER in .env must be either "npm" or "pnpm".'
    );
}

/**
 * Validate the configured operating system package manager for generated setup.
 *
 * @param configuredValue Optional `.env` OS package manager value.
 * @returns Supported operating system package manager name.
 */
function resolveOsPackageManager(
    configuredValue: string | undefined
): 'apt' | 'none' {
    const normalizedValue = configuredValue?.trim().toLowerCase() ?? 'none';

    if (normalizedValue === 'apt' || normalizedValue === 'none') {
        return normalizedValue;
    }

    throw new Error(
        'OS_PACKAGE_MANAGER in .env must be either "apt" or "none".'
    );
}

/**
 * Return an absolute and validated configured path.
 *
 * @param configuredPath Optional `.env` path value.
 * @param projectRoot Absolute package root path.
 * @param fallbackPath Default path when the setting is absent.
 * @param label Human-readable label used in error messages.
 * @returns Absolute workspace-safe path.
 */
function resolveConfiguredPath(
    configuredPath: string | undefined,
    projectRoot: string,
    fallbackPath: string,
    label: string
): string {
    return resolveWorkspacePath(
        projectRoot,
        configuredPath?.trim() ?? fallbackPath,
        label
    );
}
