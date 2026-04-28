import type { ParsedRequest } from './types.js';

const PROJECT_GENERATION_VERB_PATTERN =
    /\b(create|build|generate|make|write)\b/u;
const PROJECT_GENERATION_TARGET_PATTERN =
    /\b(command|cli|tool|utility|project|script|js|javascript|ts|typescript|module|app)\b/u;
const PROJECT_GENERATION_PREFIX_PATTERN =
    /\b(give me|i want|i need)\s+(?:an?\s+)?(?:\w+\s+){0,3}?(command|cli|tool|utility|project|script|js|javascript|ts|typescript|module|app)\b/u;

/**
 * Parse CLI input into metadata used by the scaffold generator.
 *
 * @param commandId Optional explicit command id.
 * @param request User request text.
 * @returns Parsed request metadata.
 */
export function parseRequest(
    commandId: string | null,
    request: string
): ParsedRequest {
    const shouldGenerateProject = isProjectGenerationRequest(request);

    return {
        request,
        shouldGenerateProject,
        projectId:
            commandId === null
                ? deriveProjectIdFromRequest(request)
                : normalizeCommandId(commandId),
    };
}

/**
 * Validate and normalize an explicit command id.
 *
 * @param value Raw command id candidate.
 * @returns Normalized command id.
 */
export function normalizeCommandId(value: string): string {
    const normalizedValue = value.trim().toLowerCase();

    if (!normalizedValue) {
        throw new Error(
            'Missing command id. Usage: janebot {id} "Description of the project"'
        );
    }

    if (!/^[a-z0-9][a-z0-9-]*$/u.test(normalizedValue)) {
        throw new Error(
            'Invalid command id. Use lowercase letters, numbers, and hyphens only.'
        );
    }

    return slugify(normalizedValue);
}

/**
 * Convert free-form text into a short filesystem-safe slug.
 *
 * @param value Raw request text.
 * @returns Slug suitable for a generated project folder.
 */
function slugify(value: string): string {
    const normalized = value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

    return (
        normalized.split('-').filter(Boolean).slice(0, 6).join('-') ||
        'generated-task'
    );
}

/**
 * Return true when the request appears to ask for generated code or a project.
 *
 * @param request User request text.
 * @returns True when the request looks like a code-generation task.
 */
function isProjectGenerationRequest(request: string): boolean {
    const normalizedRequest = request.toLowerCase();
    const generationIntent =
        PROJECT_GENERATION_VERB_PATTERN.test(normalizedRequest);
    const codeTarget =
        PROJECT_GENERATION_TARGET_PATTERN.test(normalizedRequest);
    const conversationalGenerationIntent =
        PROJECT_GENERATION_PREFIX_PATTERN.test(normalizedRequest);

    return codeTarget && (generationIntent || conversationalGenerationIntent);
}

/**
 * Derive a filesystem-safe project id from the free-form request text.
 *
 * @param request User request text.
 * @returns Normalized generated project id.
 */
function deriveProjectIdFromRequest(request: string): string {
    const normalizedValue = slugify(request.trim().toLowerCase());

    if (!/^[a-z0-9][a-z0-9-]*$/u.test(normalizedValue)) {
        throw new Error(
            'Generated project ids must use lowercase letters, numbers, and hyphens only.'
        );
    }

    return normalizedValue;
}
