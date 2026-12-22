import { PostRow } from '@/components/post/PostRow';
import { SectionHeading } from '@/components/SectionHeading';
import { PATH } from '@/lib/paths';
import { useHome } from '../_hooks/useHome';

/**
 * Home latest posts
 * Server Component
 * @returns Newest posts as rows, with a link to the full list
 */
export function HomeLatest() {
  const { latestPosts } = useHome();

  return (
    <section className="animate-rise [animation-delay:550ms]">
      <SectionHeading
        title="Latest"
        link={{ href: PATH.pages, label: 'ls posts/ →' }}
      />
      {latestPosts.length > 0 ? (
        <div className="mt-2">
          {latestPosts.map((post) => (
            <PostRow key={post.url} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-6 font-mono text-sm text-muted">No posts yet.</p>
      )}
    </section>
  );
}
