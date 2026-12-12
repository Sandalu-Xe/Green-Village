export function visibleCopy(html) {
  return (html.match(/<body\b[^>]*>([\s\S]*)<\/body>/i)?.[1] || html)
    // GlassActionButton renders decorative letters plus an accessible label.
    // Count the label once rather than its sizing and animation duplicates.
    .replace(/<button\b(?=[^>]*data-glass-host)(?=[^>]*data-state)[^>]*>[\s\S]*?<\/button>/gi, button => {
      const label = button.match(/<span class="sr-only">([\s\S]*?)<\/span>/)?.[1];
      if (!label) throw new Error('Glass action button has no accessible label');
      return ` ${label} `;
    })
    .replace(/<(script|style|figure)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ')
    .replace(/&(?:apos|#x27|#39);/gi, "'").replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
}
