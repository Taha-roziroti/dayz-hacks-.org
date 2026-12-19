/**
 * Central titles/descriptions for high-traffic routes.
 * Matches supplied markdown frontmatter.
 */
export interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Demo Catalog | Site Shell',
    description:
      'Placeholder homepage for the site shell: product hubs, guides, forum links, and checkout wiring.',
  },
  '/products/escape-from-tarkov-cheats/': {
    title: 'Product Alpha | Demo Listing',
    description:
      'Placeholder primary product page with sample modules, plans, and checkout CTA.',
  },
  '/products/hwid-spoofer/': {
    title: 'Utility Tool | Demo Listing',
    description: 'Placeholder utility product page with sample options and access plans.',
  },
  '/products/cloud-dma/': {
    title: 'Hardware path | Demo Listing',
    description: 'Placeholder hardware-oriented product page with sample requirements text.',
  },
  '/products/skin-changer-cheats/': {
    title: 'Cosmetic tool | Demo Listing',
    description: 'Placeholder cosmetic product page with sample feature bullets.',
  },
  '/products/game-accounts/': {
    title: 'Accounts listing | Demo',
    description: 'Placeholder accounts product page with sample categories and plans.',
  },
  '/blog/': {
    title: 'Guides hub | Site Shell',
    description: 'Placeholder guides index with article listings.',
  },
  '/blog/what-is-tarkov-esp/': {
    title: 'Guide: Overlay basics | Site Shell',
    description: 'Placeholder article about overlay terminology.',
  },
  '/blog/tarkov-esp-vs-radar/': {
    title: 'Guide: Overlay vs radar | Site Shell',
    description: 'Placeholder comparison article.',
  },
  '/blog/what-is-cloud-dma/': {
    title: 'Guide: Remote hardware | Site Shell',
    description: 'Placeholder hardware explainer.',
  },
  '/blog/tarkov-raids-vs-arena/': {
    title: 'Guide: Mode access | Site Shell',
    description: 'Placeholder article on access scopes.',
  },
  '/blog/tarkov-cheat-features-explained/': {
    title: 'Guide: Settings tour | Site Shell',
    description: 'Placeholder walkthrough of settings groups.',
  },
  '/forum/': {
    title: 'Community forum | Site Shell',
    description: 'Placeholder forum hub listing discussions.',
  },
  '/forum/threads/tarkov-raid-vs-arena-key/': {
    title: 'Thread: Mode keys | Site Shell',
    description: 'Placeholder thread about access keys.',
  },
  '/forum/threads/cloud-dma-single-pc/': {
    title: 'Thread: Single machine setup | Site Shell',
    description: 'Placeholder thread about hardware setup.',
  },
  '/forum/threads/tarkov-windows-requirements/': {
    title: 'Thread: OS requirements | Site Shell',
    description: 'Placeholder thread about OS settings.',
  },
  '/forum/threads/tarkov-delivery-support/': {
    title: 'Thread: Delivery & support | Site Shell',
    description: 'Placeholder thread about delivery.',
  },
  '/support/': {
    title: 'Support | Site Shell',
    description: 'Placeholder support hub for checkout and setup questions.',
  },
  '/about/': {
    title: 'About | Site Shell',
    description: 'Placeholder about page describing the neutral site shell and checkout flow.',
  },
  '/terms/': {
    title: 'Terms of Use | Site Shell',
    description: 'Placeholder terms for using this demo site and checkout links.',
  },
  '/privacy/': {
    title: 'Privacy Policy | Site Shell',
    description: 'Placeholder privacy policy for cookies and analytics on this demo site.',
  },
  '/faq/': {
    title: 'FAQ | Site Shell',
    description: 'Placeholder frequently asked questions for the demo catalog and checkout flow.',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}