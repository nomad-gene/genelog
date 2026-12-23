import type { ReactNode } from 'react';
import { CategorySidebar } from '@/components/category/CategorySidebar';
import { usePost } from '../_hooks/usePost';

type PostSidebarProps = {
  year: string;
  slug: string[];
  children: ReactNode;
};

/**
 * Category sidebar around a post
 * Server Component
 * @returns The post with the category tree beside it (xl and up), its own category highlighted
 */
export function PostSidebar({ year, slug, children }: PostSidebarProps) {
  const { post } = usePost(year, slug);

  return (
    <CategorySidebar active={post.category} from="xl" mobileBlock={false}>
      {children}
    </CategorySidebar>
  );
}
