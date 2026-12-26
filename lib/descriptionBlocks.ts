export type DescriptionBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

/**
 * Splits a plain-text Studio description into paragraphs and bullet lists.
 * Lines starting with "•" or "- " are bullets; a blank line ends a paragraph.
 */
export function parseDescription(text: string): DescriptionBlock[] {
  const blocks: DescriptionBlock[] = [];
  let startNew = true;

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) {
      startNew = true;
      continue;
    }

    const last = blocks[blocks.length - 1];
    const bullet = /^(?:•\s*|-\s+)(.+)$/.exec(line);

    if (bullet) {
      // Blank lines between bullets do not split the list.
      if (last?.type === "list") last.items.push(bullet[1]);
      else blocks.push({ type: "list", items: [bullet[1]] });
    } else if (last?.type === "paragraph" && !startNew) {
      last.text += `\n${line}`;
    } else {
      blocks.push({ type: "paragraph", text: line });
    }
    startNew = false;
  }

  return blocks;
}
