/**
 * Print CLI usage guidance, including the optional explicit command id.
 *
 * @returns Void.
 */
export function printUsage(): void {
    console.log('Usage: janebot "{text to send to codex}"');
    console.log(
        'Usage: janebot --output readable|json "{text to send to codex}"'
    );
    console.log('Usage: janebot {id} "{description of the project}"');
    console.log(
        'Usage: janebot --output readable|json {id} "{description of the project}"'
    );
    console.log(
        'Options: janebot --version | -v | --help | help | -? | --output readable|json'
    );
    console.log('Example: janebot "How many functions are in index.ts?"');
    console.log(
        'Example: janebot --output json "How many functions are in index.ts?"'
    );
    console.log(
        'Example: janebot note-sync "Create a JavaScript CLI tool that mirrors markdown notes between folders"'
    );
}
