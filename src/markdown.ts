/**
 * Escape markdown-significant characters used in generated placeholder docs.
 *
 * @param value Raw string value.
 * @returns Escaped value for generated markdown text.
 */
export function escapeMarkdown(value: string): string {
    return value.replaceAll('\\', '\\\\').replaceAll('`', '\\`');
}

/**
 * Escape template-literal sensitive characters for generated source output.
 *
 * @param value Raw string value.
 * @returns Escaped value for use inside generated templates.
 */
export function escapeTemplateLiteral(value: string): string {
    return value
        .replaceAll('\\', '\\\\')
        .replaceAll('`', '\\`')
        .replaceAll('${', '\\${');
}
