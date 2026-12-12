import { MDXRemote } from 'next-mdx-remote/rsc';
import { mdxComponents } from '@/components/post/MdxComponents';
import { MDX_OPTIONS } from '@/lib/mdx';
import { usePost } from '../_hooks/usePost';

type PostBodyProps = {
  year: string;
  slug: string[];
};

/**
 * Post body
 * Server Component
 * @returns MDX content rendered with the shared post components
 */
export function PostBody({ year, slug }: PostBodyProps) {
  const { post } = usePost(year, slug);

  return (
    <div className="animate-rise text-[16.5px] break-keep text-foreground/90 [animation-delay:120ms]">
      <MDXRemote
        source={post.content}
        options={MDX_OPTIONS}
        components={mdxComponents}
      />
    </div>
  );
}
