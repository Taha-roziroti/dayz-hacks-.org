import type { SitemapItem } from '@astrojs/sitemap';

function pathnameFromUrl(url: string): string {
  const path = new URL(url).pathname;
  return path.endsWith('/') ? path : `${path}/`;
}

export function sitemapSerialize(item: SitemapItem): SitemapItem | undefined {
  const path = pathnameFromUrl(item.url);

  if (
    path.includes('/404') ||
    path.startsWith('/go/') ||
    path.includes('/rss.xml') ||
    path.startsWith('/cheats/') ||
    path === '/contact/' ||
    path === '/blogs/' ||
    path.startsWith('/blogs/') ||
    path === '/reviews/' ||
    path.startsWith('/reviews/') ||
    path.startsWith('/bodycam-') ||
    path === '/best-bodycam-cheats/' ||
    path.startsWith('/best-bodycam-cheats/') ||
    path.startsWith('/destiny-2-') ||
    path === '/products/skin-changer-cheats/' ||
    path === '/products/game-accounts/' ||
    path.startsWith('/forum/threads/') ||
    path.startsWith('/products/call-of-duty-cheats/') ||
    path === '/products/hwid-spoofer/' ||
    path === '/about/' ||
    path === '/faq/'
  ) {
    return undefined;
  }

  delete item.changefreq;
  delete item.priority;

  return item;
}
