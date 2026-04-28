import type { EnvironmentValues } from './types.js';

const ENVIRONMENT_KEYS = [
    'CODEX_COMMAND',
    'JANEBOT_LOG_DIR',
    'BASE_FOLDER',
    'NODE_PACKAGE_MANAGER',
    'OS_PACKAGE_MANAGER',
] as const;

/**
 * Parse simple `KEY=VALUE` pairs from a local `.env` file.
 *
 * @param fileContents Raw `.env` text.
 * @returns Parsed environment values.
 */
export function parseEnvFile(fileContents: string): EnvironmentValues {
    const values: EnvironmentValues = {};

    for (const line of fileContents.split(/\r?\n/u)) {
        const parsedPair = parseEnvLine(line);

        if (parsedPair === null) {
            continue;
        }

        const [key, parsedValue] = parsedPair;

        if (isEnvironmentKey(key)) {
            values[key] = parsedValue;
        }
    }

    return values;
}

/**
 * Parse a single `.env` line into a key and unquoted value.
 *
 * @param line Raw `.env` line.
 * @returns Parsed pair, or `null` for comments and invalid lines.
 */
function parseEnvLine(line: string): [string, string] | null {
    const trimmedLine = line.trim();
    const separatorIndex = trimmedLine.indexOf('=');

    if (!trimmedLine || trimmedLine.startsWith('#') || separatorIndex === -1) {
        return null;
    }

    return [
        trimmedLine.slice(0, separatorIndex).trim(),
        trimmedLine
            .slice(separatorIndex + 1)
            .trim()
            .replace(/^['"]|['"]$/g, ''),
    ];
}

/**
 * Return true when a key is supported in JaneBot `.env` files.
 *
 * @param key Candidate key from `.env`.
 * @returns True when JaneBot recognizes the key.
 */
function isEnvironmentKey(key: string): key is keyof EnvironmentValues {
    return ENVIRONMENT_KEYS.includes(key as (typeof ENVIRONMENT_KEYS)[number]);
}
