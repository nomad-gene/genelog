import GithubSlugger from 'github-slugger';

export type TocItem = {
  id: string;
  text: string;
  depth: 2 | 3;
};

const FENCE = /^(```|~~~)/;
const HEADING = /^(#{1,6})\s+(.+?)\s*#*\s*$/;

/** Turns inline markdown into the plain text that rehype-slug sees. */
function toPlainText(markdown: string) {
  return markdown
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1') // links and images
    .replace(/`([^`]*)`/g, '$1') // inline code
    .replace(/(\*\*|__|\*|_|~~)(.+?)\1/g, '$2') // emphasis
    .replace(/<[^>]+>/g, '') // inline html / jsx
    .trim();
}

/**
 * Builds the table of contents (h2, h3) from an MDX body.
 * Every heading level is slugged in order, exactly like rehype-slug,
 * so duplicate titles get the same `-1`, `-2` suffixes as the rendered ids.
 */
export function extractToc(content: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  let inFence = false;

  for (const line of content.split('\n')) {
    if (FENCE.test(line.trim())) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = HEADING.exec(line);
    if (!match) continue;

    const depth = match[1].length;
    const text = toPlainText(match[2]);
    const id = slugger.slug(text);
    if (depth === 2 || depth === 3) items.push({ id, text, depth });
  }

  return items;
}
