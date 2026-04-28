/**
 * Supported JaneBot output modes for surfaced Codex execution output.
 */
export type OutputMode = 'readable' | 'json';

/**
 * Runtime preferences used to invoke Codex and store local transcripts.
 */
export interface RuntimeConfig {
    codexCommand: string;
    logDirectory: string;
    baseFolder: string;
    nodePackageManager: 'npm' | 'pnpm';
    osPackageManager: 'apt' | 'none';
}

/**
 * Raw environment values parsed from the local `.env` file.
 */
export interface EnvironmentValues {
    CODEX_COMMAND?: string;
    JANEBOT_LOG_DIR?: string;
    BASE_FOLDER?: string;
    NODE_PACKAGE_MANAGER?: string;
    OS_PACKAGE_MANAGER?: string;
}

/**
 * Structured metadata derived from the quoted CLI request.
 */
export interface ParsedRequest {
    request: string;
    shouldGenerateProject: boolean;
    projectId: string;
}

/**
 * Validated CLI input after argument parsing.
 */
export interface CliInput {
    commandId: string | null;
    outputMode: OutputMode;
    request: string;
}

/**
 * Supported local-only CLI commands that JaneBot resolves without invoking Codex.
 */
export type LocalCliCommand =
    | {
          kind: 'version';
      }
    | {
          kind: 'help';
      };

/**
 * Filesystem metadata for a generated project scaffold created from a request.
 */
export interface GeneratedProjectScaffold {
    projectId: string;
    projectDirectory: string;
    entryPointPath: string;
    sourceDirectory: string;
    docsDirectory: string;
    docsIndexPath: string;
    generatedPackageJsonPath: string;
    gitIgnorePath: string;
    prettierIgnorePath: string;
    prettierConfigPath: string;
    readmePath: string;
    detailsPath: string;
}

/**
 * Dynamic README options derived from the generated project contents.
 */
export interface GeneratedReadmeOptions {
    installHelperExists: boolean;
}

/**
 * Codex execution settings derived from the current request type.
 */
export interface CodexExecutionOptions {
    approvalPolicy: 'limited' | 'open';
    outputMode: OutputMode;
    requestText: string;
    workingDirectory: string | null;
    writableWorkspace: boolean;
}

/**
 * Prepared state needed to launch a Codex run.
 */
export interface PreparedRunState {
    approvalPolicy: 'limited' | 'open';
    cliInput: CliInput;
    parsedRequest: ParsedRequest;
    scaffold: GeneratedProjectScaffold | null;
    text: string;
}
