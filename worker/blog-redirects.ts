/** Legacy /blogs/ paths redirect to the Tarkov /blog/ hub. */
export const CANONICAL_ORIGIN = 'https://tarkov-hacks.org';

/** Absolute 301 target, or null if this path is not a legacy blog URL. Query strings are dropped. */
export function legacyBlogRedirect(pathname: string): string | null {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/blogs' || path.startsWith('/blogs/')) {
    return `${CANONICAL_ORIGIN}/blog/`;
  }
  return null;
}
