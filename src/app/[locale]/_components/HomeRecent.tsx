import { SectionHeading } from '@/components/SectionHeading';
import { PATH } from '@/lib/paths';

export function HomeRecent() {
  return (
    <section className="mt-18 animate-rise [animation-delay:550ms]">
      <SectionHeading
        title="Recent"
        link={{ href: PATH.pages, label: 'all posts →' }}
      />
      <p className="mt-6 font-mono text-sm text-muted">No posts yet.</p>
    </section>
  );
}
