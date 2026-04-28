import path from 'node:path';

import { buildGeneratedModulePolicy } from './generated-policy.js';
import type { GeneratedProjectScaffold } from './types.js';
import { normalizePathSlashes } from './workspace.js';

/**
 * Add generation-path guidance to the Codex request after scaffolding the folder.
 *
 * @param request Original request text.
 * @param scaffold Created scaffold metadata.
 * @param nodePackageManager Preferred Node package manager for setup instructions.
 * @param osPackageManager Preferred operating system package manager for setup instructions.
 * @returns Expanded request for Codex.
 */
export function buildGenerationPrompt(
    request: string,
    scaffold: GeneratedProjectScaffold,
    nodePackageManager: 'npm' | 'pnpm',
    osPackageManager: 'apt' | 'none'
): string {
    const modulePolicy = buildGeneratedModulePolicy().replaceAll(
        '{project-id}',
        scaffold.projectId
    );
    const relativeEntryPoint = normalizePathSlashes(
        path.relative(scaffold.projectDirectory, scaffold.entryPointPath)
    );

    return `${request}

Write the generated project into ${normalizePathSlashes(scaffold.projectDirectory)}.
Use ${normalizePathSlashes(scaffold.entryPointPath)} as the main entry point for all generated project functionality.
Implement the original request during this Codex run. Do not leave placeholder logic, TODO-only stubs, or instructions that defer the real implementation to a later generation step.
The user must be able to run that file directly with node ${relativeEntryPoint}.
Use ${normalizePathSlashes(scaffold.entryPointPath)} as the direct CLI entry point. It may coordinate application flow while core functionality and helper or housekeeping code live in supporting modules under ${normalizePathSlashes(scaffold.sourceDirectory)}.
Apply this generated project module policy:
${modulePolicy}
Keep the command surface direct: use ${normalizePathSlashes(scaffold.generatedPackageJsonPath)} to expose the command name ${scaffold.projectId} through npm link, with the bin entry pointing at ${normalizePathSlashes(scaffold.entryPointPath)}.
The generated entry point must own the application flow rather than starting another generated launcher or spawning a child process solely to run the main functionality.
Keep README.md user-facing and keep ${normalizePathSlashes(scaffold.detailsPath)} focused on implementation details.
Use ${normalizePathSlashes(scaffold.docsIndexPath)} as the generated documentation index and keep it linked to ${normalizePathSlashes(scaffold.detailsPath)}.
Determine all dependencies required by generated imports and by CLI execution before finalizing the generated project.
If dependency installation or environment setup is required, create install.js and make it install every required dependency for the generated project.
When install.js installs Node dependencies, it must use ${nodePackageManager}.
When install.js installs operating system dependencies, it must use ${osPackageManager} when that value is supported, and it must not emit OS package manager commands when the value is none.
Include dependencies that are required indirectly by the generated entry point, helper modules, package.json bin mapping, or command-line invocation flow.
If linting creates a logs folder in the generated project, delete that logs folder before finishing.
Use ${nodePackageManager} for any generated Node package installation commands or setup guidance.
Use ${osPackageManager} for any generated operating system package installation guidance, and avoid OS package manager commands when the value is none.`;
}
