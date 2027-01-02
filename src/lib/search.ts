import type { Options, SearchOptions } from 'minisearch';

/** Fields stored in the index and returned with each hit. */
export type SearchDoc = {
  id: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  category: string;
  /** Full body text: searched, never sent back with hits */
  body: string;
  /** Start of the body, stored for excerpts so the index stays small */
  snippet: string;
};

/** A result as shown in the list, with title and excerpt split for highlighting. */
export type SearchHit = Pick<SearchDoc, 'id' | 'date'> & {
  title: HighlightPart[];
  description: HighlightPart[];
};

// Scripts where words run together (Japanese) or a word carries its
// particles and compounds (Korean "리액트를", "타입스크립트")
const CJK_RUN =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}ー]+/u;
const CJK_SPLIT = new RegExp(`(${CJK_RUN.source})`, 'u');
const WORD = /[\p{L}\p{N}]+/gu;

/**
 * Splits text into search terms, the same way for documents and queries.
 * Latin and other spaced scripts become words. Han, kana and Hangul runs become
 * overlapping two-character pieces plus their last character, so any part of a
 * word can be found: "타입스크립트" → 타입, 입스, 스크, 크립, 립트, 트 — and
 * "스크립트" or "트" matches it (prefix search covers the other single characters).
 */
export function tokenize(text: string): string[] {
  const terms: string[] = [];
  // NFC so a decomposed query or post (e.g. pasted from macOS) matches the composed form
  for (const [word] of text.normalize('NFC').matchAll(WORD)) {
    for (const part of word.split(CJK_SPLIT)) {
      if (!part) continue;
      if (!CJK_RUN.test(part)) {
        terms.push(part);
        continue;
      }
      // Code points, so a character outside the BMP is never cut in half
      const chars = Array.from(part);
      for (let i = 0; i < chars.length - 1; i++) {
        terms.push(chars[i] + chars[i + 1]);
      }
      terms.push(chars[chars.length - 1]);
    }
  }
  return terms;
}

const SEARCH_OPTIONS: SearchOptions = {
  boost: { title: 4, tags: 3, category: 2, description: 2 },
  // Lets a partial last word ("oxl", or one CJK character) match while typing
  prefix: true,
  fuzzy: (term) => (term.length >= 4 ? 0.2 : false),
  // Every term must match, so adding words narrows the results
  combineWith: 'AND',
};

/** Shared by the build-time index route and the client that loads it. */
export const SEARCH_INDEX_OPTIONS: Options<SearchDoc> = {
  fields: ['title', 'description', 'tags', 'category', 'body'],
  storeFields: ['title', 'description', 'date', 'snippet'],
  // tags is an array; join it so the tokenizer sees one string
  extractField: (doc, field) => {
    const value = doc[field as keyof SearchDoc];
    return Array.isArray(value) ? value.join(' ') : value;
  },
  tokenize,
  searchOptions: SEARCH_OPTIONS,
};

/** Text split for display; `match` parts get highlighted. */
export type HighlightPart = { text: string; match: boolean };

/**
 * Regex matching any word of the query, longest first.
 * Only literal letters and numbers are used, never query syntax.
 */
export function searchPattern(query: string) {
  const words = query.normalize('NFC').match(WORD);
  if (!words) return null;
  return new RegExp(
    '(' + words.toSorted((a, b) => b.length - a.length).join('|') + ')',
    'iu',
  );
}

// Excerpt context around a body match, in UTF-16 units
const EXCERPT_BEFORE = 20;
const EXCERPT_AFTER = 60;

function isLowSurrogate(text: string, index: number) {
  const code = text.charCodeAt(index);
  return code >= 0xdc00 && code <= 0xdfff;
}

/**
 * Text to show under a hit: the description, or a slice of the body around the
 * first match when the description doesn't contain one.
 */
export function resultExcerpt(
  description: string,
  // Missing when an index built before snippets existed is served
  snippet: string | undefined,
  query: string,
) {
  const pattern = searchPattern(query);
  // NFC like the tokenizer, so a decomposed post still finds its match
  const text = (snippet ?? '').normalize('NFC');
  if (!pattern || !text || pattern.test(description.normalize('NFC'))) {
    return description;
  }
  const match = pattern.exec(text);
  if (!match) return description;
  // The whole match plus some context, never cutting a surrogate pair in half
  let start = Math.max(0, match.index - EXCERPT_BEFORE);
  let end = match.index + match[0].length + EXCERPT_AFTER;
  if (isLowSurrogate(text, start)) start -= 1;
  if (isLowSurrogate(text, end)) end += 1;
  return (
    (start > 0 ? '…' : '') +
    text.slice(start, end) +
    (end < text.length ? '…' : '')
  );
}

/** Splits text into matching and non-matching parts for highlighting. */
export function highlightParts(text: string, query: string): HighlightPart[] {
  const pattern = searchPattern(query);
  const normalized = text.normalize('NFC');
  if (!pattern) return [{ text: normalized, match: false }];
  // A capturing split puts the matches at odd indexes
  return normalized
    .split(pattern)
    .map((part, index) => ({ text: part, match: index % 2 === 1 }))
    .filter((part) => part.text);
}

/** Body characters kept for excerpts; matches further in fall back to the description. */
const SNIPPET_LENGTH = 1500;

/** Start of the body for excerpts, cut on code points so no character is split. */
export function toSearchSnippet(body: string): string {
  return Array.from(body).slice(0, SNIPPET_LENGTH).join('');
}

/** Results shown per query. */
export const SEARCH_LIMIT = 8;

/** MDX body as plain text: no code, JSX, math, links or markdown symbols. */
export function toSearchText(mdx: string): string {
  return (
    mdx
      // Fenced code blocks (```lang ... ```) and display math ($$ ... $$)
      .replace(/^(```|~~~)[\s\S]*?^\1/gm, ' ')
      // Display math: $$ on its own lines, so a `$$` in inline code isn't taken as one
      .replace(/^\$\$\s*$[\s\S]*?^\$\$\s*$/gm, ' ')
      // Inline math ($...$); skips \$ (a literal dollar) and `$$` in inline code
      .replace(/(?<![\\$`])\$[^$`\n]+?(?<!\\)\$(?!\$)/g, ' ')
      // import/export lines
      .replace(/^(import|export)\s.*$/gm, ' ')
      // JSX/HTML tags (their text children stay)
      .replace(/<\/?[A-Za-z][^>]*>/g, ' ')
      // Images keep their alt text, links their label
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[#>*_~`|$\\[\]]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}
