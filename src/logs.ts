import fs from 'node:fs/promises';
import path from 'node:path';

import type { RuntimeConfig } from './types.js';

/**
 * Build a timestamped log file path.
 *
 * @param config Validated runtime configuration.
 * @returns Absolute log file path.
 */
export function createLogPath(config: RuntimeConfig): string {
    const timestamp = new Date()
        .toISOString()
        .replace(/[-:.TZ]/g, '')
        .slice(0, 14);

    return path.join(config.logDirectory, `codex-${timestamp}.log`);
}

/**
 * Persist captured Codex output for later inspection.
 *
 * @param logPath Absolute log file path.
 * @param stdout Captured standard output.
 * @param stderr Captured standard error.
 * @returns Promise that resolves when the log write attempt finishes.
 */
export async function writeLog(
    logPath: string,
    stdout: string,
    stderr: string
): Promise<void> {
    const sections = buildLogSections(stdout, stderr);

    try {
        await fs.writeFile(logPath, sections.join('\n\n'), 'utf8');
    } catch (error) {
        console.error(`Unable to write log file ${logPath}:`, error);
    }
}

/**
 * Build non-empty transcript sections for log output.
 *
 * @param stdout Captured standard output.
 * @param stderr Captured standard error.
 * @returns Log sections to write.
 */
function buildLogSections(stdout: string, stderr: string): string[] {
    const sections: string[] = [];
    const trimmedStdout = stdout.trimEnd();
    const trimmedStderr = stderr.trimEnd();

    if (trimmedStdout) {
        sections.push(trimmedStdout);
    }

    if (trimmedStderr) {
        sections.push('--- stderr ---', trimmedStderr);
    }

    return sections;
}
