import { normalizeApprovalPolicy } from './approval.js';
import { buildGenerationPrompt } from './generated-prompt.js';
import { createGeneratedProjectScaffold } from './generated-scaffold.js';
import { parseRequest } from './request.js';
import type {
    CliInput,
    GeneratedProjectScaffold,
    ParsedRequest,
    PreparedRunState,
    RuntimeConfig,
} from './types.js';

/**
 * Prepare the Codex request text and optional generated project scaffold.
 *
 * @param cliInput Validated CLI input.
 * @param runtimeConfig Runtime preferences.
 * @returns Run state, or `null` when validation already reported an error.
 */
export async function prepareRunState(
    cliInput: CliInput,
    runtimeConfig: RuntimeConfig
): Promise<PreparedRunState | null> {
    const parsedRequest = parseRequest(cliInput.commandId, cliInput.request);
    const scaffold = await createScaffoldWhenNeeded(
        parsedRequest,
        runtimeConfig
    );

    if (parsedRequest.shouldGenerateProject && scaffold === null) {
        return null;
    }

    const promptText = scaffold
        ? buildGenerationPrompt(
              parsedRequest.request,
              scaffold,
              runtimeConfig.nodePackageManager,
              runtimeConfig.osPackageManager
          )
        : parsedRequest.request;

    return normalizeApprovalPolicy(
        promptText,
        cliInput,
        parsedRequest,
        scaffold
    );
}

/**
 * Create a generated project scaffold for generation requests.
 *
 * @param parsedRequest Parsed request metadata.
 * @param runtimeConfig Runtime preferences.
 * @returns Generated scaffold, or `null` when scaffold creation fails.
 */
async function createScaffoldWhenNeeded(
    parsedRequest: ParsedRequest,
    runtimeConfig: RuntimeConfig
): Promise<GeneratedProjectScaffold | null> {
    if (!parsedRequest.shouldGenerateProject) {
        return null;
    }

    try {
        return await createGeneratedProjectScaffold(
            parsedRequest,
            runtimeConfig.baseFolder
        );
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error(
            `Failed to create generated project scaffold: ${message}`
        );
        process.exitCode = 1;
        return null;
    }
}
