import { PRODUCT_BASE } from '../config/site';

/** Normalize internal paths to match trailingSlash: 'always' and canonical URLs. */
export function withTrailingSlash(path: string): string {
  if (!path || path.startsWith('http') || path.startsWith('#') || path.startsWith('mailto:')) {
    return path;
  }
  const [pathname, hash = ''] = path.split('#');
  const normalized = pathname === '/' || pathname.endsWith('/') ? pathname : `${pathname}/`;
  return hash ? `${normalized}#${hash}` : normalized;
}

export const LEGACY_PATH_MAP: Record<string, string> = {
  '/cheats': PRODUCT_BASE,
  '/cheats/': PRODUCT_BASE,
  '/contact': '/support/',
  '/contact/': '/support/',
  '/blogs': '/blog/',
  '/blogs/': '/blog/',
  '/fragpunk-cheats-price': PRODUCT_BASE,
  '/fragpunk-cheats-price/': PRODUCT_BASE,
  '/destiny-cheats-price': PRODUCT_BASE,
  '/destiny-cheats-price/': PRODUCT_BASE,
  '/destiny-2-cheats-price': PRODUCT_BASE,
  '/destiny-2-cheats-price/': PRODUCT_BASE,
  '/cloud-dma': '/products/cloud-dma/',
  '/cloud-dma/': '/products/cloud-dma/',
  '/cloud-dma-for-destiny-2': '/products/cloud-dma/',
  '/cloud-dma-for-destiny-2/': '/products/cloud-dma/',
  '/cloud-dma-requirements': '/products/cloud-dma/',
  '/cloud-dma-requirements/': '/products/cloud-dma/',
  '/destiny-2-cheat-system-requirements': PRODUCT_BASE,
  '/destiny-2-cheat-system-requirements/': PRODUCT_BASE,
  '/destiny-2-cheat-setup': PRODUCT_BASE,
  '/destiny-2-cheat-setup/': PRODUCT_BASE,
  '/destiny-2-cheats-review': '/blog/',
  '/destiny-2-cheats-review/': '/blog/',
  '/destiny-2-cheat-ban-policy': '/blog/tarkov-raids-vs-arena/',
  '/destiny-2-cheat-ban-policy/': '/blog/tarkov-raids-vs-arena/',
};

export function normalizeInternalPath(href: string): string {
  if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('/go/')) {
    return href;
  }

  const hashIndex = href.indexOf('#');
  const rawPath = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : '';

  let pathname = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  pathname = LEGACY_PATH_MAP[pathname] ?? pathname;

  return withTrailingSlash(pathname) + hash;
}

export const ROUTES = {
  home: '/',
  buyingGuide: '/',
  aimbot: PRODUCT_BASE,
  esp: PRODUCT_BASE,
  pricing: PRODUCT_BASE,
  cloudDma: '/products/cloud-dma/',
  cloudDmaRequirements: '/products/cloud-dma/',
  setup: PRODUCT_BASE,
  review: '/blog/',
  banPolicy: '/blog/tarkov-raids-vs-arena/',
  blog: '/blog/',
  blogs: '/blog/',
  reviews: '/blog/',
  forum: '/forum/',
  products: PRODUCT_BASE,
  productsStorefront: PRODUCT_BASE,
  productsUtilities: PRODUCT_BASE,
  hwid: '/products/hwid-spoofer/',
  faq: '/faq/',
  terms: '/terms/',
  about: '/about/',
  support: '/support/',
  privacy: '/privacy/',
} as const;

export function cheatPath(slug: string): string {
  return productPath(slug);
}

export function productPath(slug: string): string {
  return `/products/${slug}/`;
}
