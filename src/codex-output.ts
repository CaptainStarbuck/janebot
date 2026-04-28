import type { spawn } from 'node:child_process';

/**
 * Collect stdout and stderr from the spawned Codex process and stream both
 * outputs to the current terminal while preserving an in-memory transcript.
 *
 * @param child Spawned child process instance.
 * @returns Captured buffer references that are mutated by the event handlers.
 */
export function captureChildOutput(child: ReturnType<typeof spawn>): {
    stdoutBuffer: { value: string };
    stderrBuffer: { value: string };
} {
    const stdoutBuffer = { value: '' };
    const stderrBuffer = { value: '' };

    child.stdout?.on('data', (chunk: Buffer) => {
        appendOutputChunk(chunk, stdoutBuffer, process.stdout);
    });
    child.stderr?.on('data', (chunk: Buffer) => {
        appendOutputChunk(chunk, stderrBuffer, process.stderr);
    });

    return { stdoutBuffer, stderrBuffer };
}

/**
 * Extract the final Codex response from the captured CLI transcript.
 *
 * @param output Raw combined output buffer.
 * @returns Final assistant response when present.
 */
export function extractFinalResponse(output: string): string | null {
    if (!output) {
        return null;
    }

    const lines = output.split(/\r?\n/u).map((line) => line.trimEnd());
    const codexIndex = lines.lastIndexOf('codex');

    if (codexIndex === -1) {
        return collectPlainStdoutResponseLines(lines);
    }

    return collectFinalResponseLines(lines, codexIndex);
}

/**
 * Append a child process output chunk to a buffer and stream.
 *
 * @param chunk Binary output chunk from the child process.
 * @param buffer Mutable output buffer.
 * @param stream Destination terminal stream.
 * @returns Void.
 */
function appendOutputChunk(
    chunk: Buffer,
    buffer: { value: string },
    stream: NodeJS.WriteStream
): void {
    const text = chunk.toString();
    buffer.value += text;
    stream.write(text);
}

/**
 * Collect deduplicated final response lines after the `codex` marker.
 *
 * @param lines Trimmed transcript lines.
 * @param codexIndex Line index for the final `codex` marker.
 * @returns Final assistant response when present.
 */
function collectFinalResponseLines(
    lines: string[],
    codexIndex: number
): string | null {
    const tokensIndex = lines.findIndex(
        (line, index) => index > codexIndex && line.startsWith('tokens used')
    );
    const endIndex = tokensIndex === -1 ? lines.length : tokensIndex;
    const responseLines: string[] = [];

    for (let index = codexIndex + 1; index < endIndex; index += 1) {
        const nextLine = lines[index].trim();

        if (nextLine && responseLines.at(-1) !== nextLine) {
            responseLines.push(nextLine);
        }
    }

    return responseLines.length ? responseLines.join('\n') : null;
}

/**
 * Collect final response lines from Codex versions that write readable answers
 * directly to stdout while transcript markers are written to stderr.
 *
 * @param lines Captured stdout lines.
 * @returns Final assistant response when present.
 */
function collectPlainStdoutResponseLines(lines: string[]): string | null {
    const responseLines = lines
        .map((line) => line.trim())
        .filter((line) => line && !line.startsWith('codex '));

    return responseLines.length ? responseLines.join('\n') : null;
}
