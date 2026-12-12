import type { Metadata } from 'next';
import { ParentViewComponent } from './_components';
import { getPostMetadata, getPostStaticParams } from './_hooks/usePost';

type PostPageProps = {
  params: Promise<{ year: string; slug: string[] }>;
};

// Only URLs of existing posts are valid; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostStaticParams();
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { year, slug } = await params;
  return getPostMetadata(year, slug);
}

/**
 * Post detail route
 * Server Component
 * @returns Post page
 */
export default async function PostPage({ params }: PostPageProps) {
  const { year, slug } = await params;

  return <ParentViewComponent year={year} slug={slug} />;
}
