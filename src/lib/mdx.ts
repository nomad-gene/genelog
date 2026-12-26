import { compileMDX } from 'next-mdx-remote/rsc';
import { cache } from 'react';
import rehypeKatex from 'rehype-katex';
import { rehypePrettyCode } from 'rehype-pretty-code';
import type { Options as PrettyCodeOptions } from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import { mdxComponents } from '@/components/post/MdxComponents';
import { isMediaRef, resolveMedia } from './media';

export type TocItem = {
  id: string;
  text: string;
  depth: 2 | 3;
};

// Minimal hast shapes; only what the TOC collector reads
type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: { id?: unknown };
  children?: HastNode[];
};

// Minimal mdast shapes; only what the remark plugins read and write
type MdastNode = {
  type: string;
  lang?: string | null;
  value?: string;
  url?: string;
  name?: string | null;
  attributes?: { type: string; name?: string; value?: unknown }[];
  children?: MdastNode[];
  [key: string]: unknown;
};

const prettyCodeOptions: PrettyCodeOptions = {
  // Both themes are emitted as CSS variables; the code block picks one per color mode
  theme: { light: 'github-light', dark: 'github-dark-dimmed' },
  keepBackground: false,
  defaultLang: { block: 'plaintext' },
};

/** Plain text of a hast node, like hast-util-to-string. */
function toText(node: HastNode): string {
  if (node.type === 'text') return node.value ?? '';
  return (node.children ?? []).map(toText).join('');
}

/**
 * Rehype plugin that records the h2/h3 ids rehype-slug assigned,
 * so the TOC always matches the rendered headings.
 */
function rehypeCollectToc(toc: TocItem[]) {
  return () => (tree: HastNode) => {
    const walk = (node: HastNode) => {
      if (node.type === 'element') {
        const id = node.properties?.id;
        if (
          (node.tagName === 'h2' || node.tagName === 'h3') &&
          typeof id === 'string'
        ) {
          toc.push({
            id,
            text: toText(node).trim(),
            depth: node.tagName === 'h2' ? 2 : 3,
          });
          return;
        }
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}

/**
 * Remark plugin that turns ```mermaid code blocks into <Mermaid chart="..." />,
 * so they skip syntax highlighting and render as diagrams on the client.
 */
function remarkMermaid() {
  return (tree: MdastNode) => {
    const walk = (node: MdastNode) => {
      // Leaf nodes (text, inlineMath, ...) must not gain a "children" key
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.type !== 'code' || child.lang !== 'mermaid') {
          walk(child);
          return child;
        }
        return {
          type: 'mdxJsxFlowElement',
          name: 'Mermaid',
          attributes: [
            {
              type: 'mdxJsxAttribute',
              name: 'chart',
              value: child.value ?? '',
            },
          ],
          children: [],
        };
      });
    };
    walk(tree);
  };
}

/**
 * Remark plugin that marks images inside links (`[![alt](src)](href)`,
 * reference style included) with
 * data-in-link, so MdxImage leaves them as plain images instead of adding a
 * zoom button inside the <a>.
 */
function remarkLinkedImages() {
  return (tree: MdastNode) => {
    const walk = (node: MdastNode, inLink: boolean) => {
      // imageReference covers ![alt][ref] used as link content
      if (inLink && (node.type === 'image' || node.type === 'imageReference')) {
        const data = (node.data ?? {}) as { hProperties?: object };
        node.data = {
          ...data,
          hProperties: { ...data.hProperties, dataInLink: true },
        };
      }
      const childInLink =
        inLink || node.type === 'link' || node.type === 'linkReference';
      node.children?.forEach((child) => walk(child, childInLink));
    };
    walk(tree, false);
  };
}

/**
 * Remark plugin that resolves `media:` sources against the media bucket:
 * Markdown images, reference definitions (`[ref]: media:...`) and JSX <img src>.
 */
function remarkMedia() {
  return (tree: MdastNode) => {
    const walk = (node: MdastNode) => {
      if (
        (node.type === 'image' || node.type === 'definition') &&
        node.url &&
        isMediaRef(node.url)
      ) {
        node.url = resolveMedia(node.url);
      }
      if (node.name === 'img') {
        for (const attr of node.attributes ?? []) {
          if (
            attr.name === 'src' &&
            typeof attr.value === 'string' &&
            isMediaRef(attr.value)
          ) {
            attr.value = resolveMedia(attr.value);
          }
        }
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}

/** Compiles a post body once per request and returns the rendered content with its TOC. */
export const compilePost = cache(async (source: string) => {
  const toc: TocItem[] = [];
  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [
          remarkGfm,
          remarkMath,
          remarkMermaid,
          remarkLinkedImages,
          remarkMedia,
        ],
        rehypePlugins: [
          rehypeSlug,
          rehypeCollectToc(toc),
          // Before pretty-code, so ```math blocks become formulas instead of highlighted code
          rehypeKatex,
          [rehypePrettyCode, prettyCodeOptions],
        ],
      },
    },
  });
  return { content, toc };
});
