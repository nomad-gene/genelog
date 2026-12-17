import { NotFoundView } from './_components/NotFoundView';

/**
 * Not-found boundary for every localized page
 * Server Component
 * @returns 404 view inside the site layout
 */
export default function NotFound() {
  return <NotFoundView />;
}
