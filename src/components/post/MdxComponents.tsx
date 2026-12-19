import Image from 'next/image';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { MdxImageZoom } from './MdxImageZoom';
import { MdxMermaid } from './MdxMermaid';

type HeadingProps = ComponentPropsWithoutRef<'h2'>;

/**
 * Heading with a hover anchor link
 * Server Component
 * @returns h2/h3/h4 with a "#" link to itself
 */
function Heading({
  as: Tag,
  id,
  children,
  className,
}: HeadingProps & { as: 'h2' | 'h3' | 'h4' }) {
  return (
    <Tag id={id} className={`group scroll-mt-24 ${className}`}>
      {children}
      {id ? (
        <a
          href={`#${id}`}
          aria-label="Link to this section"
          className="ml-2 font-mono text-accent opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
        >
          #
        </a>
      ) : null}
    </Tag>
  );
}

/**
 * Smart link for post bodies
 * Server Component
 * @returns Internal Link, in-page anchor, or external link in a new tab
 */
function MdxLink({ href = '', children }: ComponentPropsWithoutRef<'a'>) {
  const className =
    'font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent';

  if (href.startsWith('/')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  if (href.startsWith('#')) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

type MdxImageProps = ComponentPropsWithoutRef<'img'> & {
  // Set by remarkLinkedImages for images wrapped in a Markdown link
  'data-in-link'?: boolean;
};

/**
 * Post body image
 * Server Component
 * @returns Responsive image with optional caption; click-to-zoom unless it sits inside a link
 */
function MdxImage({ src, alt = '', 'data-in-link': inLink }: MdxImageProps) {
  if (typeof src !== 'string') return null;
  const image = (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={800}
      sizes="(min-width: 768px) 46rem, 100vw"
      className="h-auto w-full rounded-xl border border-line"
    />
  );
  return (
    <span className="my-8 block">
      {/* A button can't go inside <a>; a linked image follows its link instead */}
      {inLink ? (
        image
      ) : (
        <MdxImageZoom src={src} alt={alt}>
          {image}
        </MdxImageZoom>
      )}
      {alt ? (
        <span className="mt-2 block text-center text-sm text-muted">{alt}</span>
      ) : null}
    </span>
  );
}

/**
 * Code block frame from rehype-pretty-code
 * Server Component
 * @returns Figure with an optional file-name caption
 */
function MdxFigure(props: ComponentPropsWithoutRef<'figure'>) {
  if (!('data-rehype-pretty-code-figure' in props))
    return <figure {...props} />;
  return (
    <figure
      {...props}
      className="my-7 overflow-hidden rounded-xl border border-line bg-soft/60"
    />
  );
}

/**
 * Inline code or a highlighted code block body
 * Server Component
 * @returns Styled code element
 */
function MdxCode(props: ComponentPropsWithoutRef<'code'>) {
  // Blocks from rehype-pretty-code carry data-language; plain inline code does not
  if ('data-language' in props) {
    return (
      <code
        {...props}
        className="grid font-mono text-[13.5px] leading-[1.7] [&_span]:text-(--shiki-light) dark:[&_span]:text-(--shiki-dark) [&>[data-line]]:px-5"
      />
    );
  }
  return (
    <code className="rounded-md border border-line bg-soft px-1.5 py-0.5 font-mono text-[0.85em]">
      {props.children}
    </code>
  );
}

/**
 * Scrollable table wrapper
 * Server Component
 * @returns Table inside a horizontally scrollable frame
 */
function Table({ children }: { children?: ReactNode }) {
  return (
    <div className="my-7 overflow-x-auto rounded-xl border border-line">
      <table className="w-full border-collapse text-[15px]">{children}</table>
    </div>
  );
}

/**
 * Element map passed to MDXRemote
 * Server Component
 * @returns Components keyed by the HTML tag they replace
 */
export const mdxComponents = {
  h2: (props: HeadingProps) => (
    <Heading
      as="h2"
      {...props}
      className="mt-14 mb-4 text-[26px] leading-snug font-bold tracking-[-0.03em]"
    />
  ),
  h3: (props: HeadingProps) => (
    <Heading
      as="h3"
      {...props}
      className="mt-10 mb-3 text-[21px] leading-snug font-semibold tracking-[-0.02em]"
    />
  ),
  h4: (props: HeadingProps) => (
    <Heading as="h4" {...props} className="mt-8 mb-2 text-lg font-semibold" />
  ),
  p: (props: ComponentPropsWithoutRef<'p'>) => (
    <p {...props} className="my-5 leading-[1.85]" />
  ),
  a: MdxLink,
  strong: (props: ComponentPropsWithoutRef<'strong'>) => (
    <strong {...props} className="font-semibold text-foreground" />
  ),
  ul: ({ className = '', ...props }: ComponentPropsWithoutRef<'ul'>) => (
    <ul
      {...props}
      // keep remark-gfm's "contains-task-list" class for the checklist variant
      className={`${className} my-5 list-disc space-y-1.5 pl-6 leading-[1.8] marker:text-muted [&.contains-task-list]:list-none [&.contains-task-list]:pl-1`}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<'ol'>) => (
    <ol
      {...props}
      className="my-5 list-decimal space-y-1.5 pl-6 leading-[1.8] marker:font-mono marker:text-sm marker:text-muted"
    />
  ),
  li: (props: ComponentPropsWithoutRef<'li'>) => (
    <li
      {...props}
      className="pl-1 [&>input]:mr-2 [&>input]:translate-y-px [&>input]:accent-(--accent)"
    />
  ),
  blockquote: (props: ComponentPropsWithoutRef<'blockquote'>) => (
    <blockquote
      {...props}
      className="my-7 rounded-r-xl border-l-[3px] border-accent bg-accent/5 px-5 py-1 text-muted [&>p]:my-3"
    />
  ),
  hr: () => <hr className="my-12 border-line" />,
  img: MdxImage,
  figure: MdxFigure,
  figcaption: (props: ComponentPropsWithoutRef<'figcaption'>) => (
    <figcaption
      {...props}
      className="border-b border-line px-5 py-2.5 font-mono text-xs text-muted"
    />
  ),
  pre: (props: ComponentPropsWithoutRef<'pre'>) => (
    <pre {...props} className="overflow-x-auto py-4" />
  ),
  code: MdxCode,
  table: Table,
  th: (props: ComponentPropsWithoutRef<'th'>) => (
    <th
      {...props}
      className="border-b border-line bg-soft px-4 py-2.5 text-left font-semibold"
    />
  ),
  Mermaid: MdxMermaid,
  td: (props: ComponentPropsWithoutRef<'td'>) => (
    <td {...props} className="border-b border-line px-4 py-2.5" />
  ),
};
