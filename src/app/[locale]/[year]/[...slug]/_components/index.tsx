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
    <div className="mx-auto w-full max-w-6xl flex-1 px-[23px] pt-8 pb-24 md:px-6 md:pt-12">
      <PostSidebar year={year} slug={slug}>
        <article className="mx-auto max-w-[62.5rem]">
          <PostHeader year={year} slug={slug} />
          <div className="mt-6 lg:mt-9 lg:grid lg:grid-cols-[minmax(0,1fr)_12rem] lg:gap-10">
            <PostToc year={year} slug={slug}>
              <PostLangNotice year={year} slug={slug} />
              <PostSeries year={year} slug={slug} />
              <PostBody year={year} slug={slug} />
              <PostNav year={year} slug={slug} />
            </PostToc>
          </div>
        </article>
      </PostSidebar>
    </div>
  );
}
