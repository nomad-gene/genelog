import { PostRow } from '@/components/post/PostRow';
import { SectionHeading } from '@/components/SectionHeading';
import { PATH } from '@/lib/paths';
import { useHome } from '../_hooks/useHome';

/**
 * Home recent posts
 * Server Component
 * @returns Recent posts section
 */
export function HomeRecent() {
  const { recentPosts } = useHome();

  return (
    <section className="mt-18 animate-rise [animation-delay:550ms]">
      <SectionHeading
        title="Recent"
        link={{ href: PATH.pages, label: 'all posts →' }}
      />
      {recentPosts.length > 0 ? (
        <div className="mt-2">
          {recentPosts.map((post) => (
            <PostRow key={post.url} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-6 font-mono text-sm text-muted">No posts yet.</p>
      )}
    </section>
  );
}
