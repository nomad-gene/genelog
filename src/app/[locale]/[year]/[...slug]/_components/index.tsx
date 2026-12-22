import { PostBody } from './PostBody';
import { PostHeader } from './PostHeader';
import { PostLangNotice } from './PostLangNotice';
import { PostNav } from './PostNav';
import { PostSeries } from './PostSeries';
import { PostSidebar } from './PostSidebar';
import { PostToc } from './PostToc';

type ParentViewComponentProps = {
  year: string;
  slug: string[];
};

/**
 * Post detail view
 * Server Component
 * @returns Category sidebar (xl and up), then header, series box, body, prev/next and the sticky TOC
 */
export function ParentViewComponent({ year, slug }: ParentViewComponentProps) {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 pt-16 pb-24">
      <PostSidebar year={year} slug={slug}>
        <article>
          <PostHeader year={year} slug={slug} />
          <div className="mt-12 lg:grid lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-14">
            <div className="max-w-[46rem] min-w-0">
              <PostLangNotice year={year} slug={slug} />
              <PostToc year={year} slug={slug} variant="inline" />
              <PostSeries year={year} slug={slug} />
              <PostBody year={year} slug={slug} />
              <PostNav year={year} slug={slug} />
            </div>
            <PostToc year={year} slug={slug} variant="sidebar" />
          </div>
        </article>
      </PostSidebar>
    </div>
  );
}
