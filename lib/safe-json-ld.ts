/**
 * Serialize JSON for embedding inside a `<script type="application/ld+json">` tag.
 * `JSON.stringify` does not escape `<`, so a value containing `</script>` can break out.
 * Escape HTML-sensitive characters as Unicode escapes (still valid JSON).
 */
export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}
