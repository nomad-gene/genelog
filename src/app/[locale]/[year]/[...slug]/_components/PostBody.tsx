import { getPostContent } from '../_hooks/usePost';

type PostBodyProps = {
  year: string;
  slug: string[];
};

/**
 * Post body
 * Server Component
 * @returns MDX content rendered with the shared post components
 */
export async function PostBody({ year, slug }: PostBodyProps) {
  const { content } = await getPostContent(year, slug);

  return (
    <div className="animate-rise text-[16.5px] break-keep text-foreground/90 [animation-delay:120ms]">
      {content}
    </div>
  );
}
