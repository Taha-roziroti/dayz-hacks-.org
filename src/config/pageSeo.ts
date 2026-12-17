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
    title: 'Tarkov Cheat Provider | Tarkov Hacks',
    description:
      'Explore Escape from Tarkov product features, related tools, detailed guides and community discussions at Tarkov Hacks.',
  },
  '/products/escape-from-tarkov-cheats/': {
    title: 'Escape from Tarkov Cheats | ESP & Aimbot',
    description:
      'Explore Escape from Tarkov aimbot controls, visual features, gameplay options and monthly or lifetime access.',
  },
  '/products/hwid-spoofer/': {
    title: 'Escape from Tarkov HWID Spoofer | HWID Tool',
    description:
      'Explore the HWID spoofer, included cleaner, supported anti-cheat categories and available access plans.',
  },
  '/products/cloud-dma/': {
    title: 'Cloud DMA for Tarkov | Hyper-V Setup',
    description:
      'Explore Cloud DMA for Tarkov, its single-PC Hyper-V setup, system requirements and lifetime access.',
  },
  '/products/skin-changer-cheats/': {
    title: 'Skin Changer Cheats | Cosmetic Tool',
    description:
      "Explore the skin changer's cosmetic options, weapon skins, character outfits and available access plans.",
  },
  '/products/game-accounts/': {
    title: 'Game Accounts | Ranked, Leveled & Starter',
    description:
      'Explore ready-made game accounts, account categories and the available monthly and lifetime options.',
  },
  '/blog/': {
    title: 'Tarkov Cheat Guides & Feature Explanations',
    description:
      'Read Tarkov feature guides covering ESP, radar, Cloud DMA, game modes and product settings.',
  },
  '/blog/what-is-tarkov-esp/': {
    title: 'What Is Tarkov ESP? Player & Loot Features',
    description:
      'Learn what Tarkov ESP refers to and explore the player, Scav, quest and loot categories listed on the product page.',
  },
  '/blog/tarkov-esp-vs-radar/': {
    title: 'Tarkov ESP vs Radar: Feature Comparison',
    description:
      'Explore the ESP and radar terms listed in the Tarkov visual options and see where each appears in the feature information.',
  },
  '/blog/what-is-cloud-dma/': {
    title: 'What Is Cloud DMA? Hyper-V Explained',
    description:
      'Learn about Cloud DMA, its Hyper-V virtual environment and the setup terminology used by the supplied product.',
  },
  '/blog/tarkov-raids-vs-arena/': {
    title: 'Tarkov Raids vs Arena: Product Access Explained',
    description:
      'Read about the raid-only scope of the supplied Tarkov product and its separate Arena key.',
  },
  '/blog/tarkov-cheat-features-explained/': {
    title: 'Tarkov Cheat Features Explained | Settings Guide',
    description:
      'Explore Tarkov gameplay settings, movement options, weapon controls and configuration features listed by the supplier.',
  },
  '/forum/': {
    title: 'Tarkov Cheats Forum | Questions & Discussions',
    description:
      'Browse Tarkov discussions about product features, game compatibility, Cloud DMA and system requirements.',
  },
  '/forum/threads/tarkov-raid-vs-arena-key/': {
    title: 'Can Tarkov Raid Keys Be Used in Arena?',
    description:
      'Join the discussion about Tarkov raid product access, Arena keys and game compatibility questions.',
  },
  '/forum/threads/cloud-dma-single-pc/': {
    title: 'Does Cloud DMA Need a Second PC?',
    description:
      'Discuss Cloud DMA setup questions, Hyper-V terminology and Windows system requirements.',
  },
  '/forum/threads/tarkov-windows-requirements/': {
    title: 'Tarkov Cheats Windows 11 Requirements',
    description:
      'Discuss Windows requirements, HVCI, Core Isolation, TPM and Secure Boot settings listed for Tarkov.',
  },
  '/forum/threads/tarkov-delivery-support/': {
    title: 'Tarkov Cheat Delivery and Product Support',
    description:
      'Discuss Tarkov product delivery, loader access and common product support questions.',
  },
  '/support/': {
    title: 'Tarkov Hacks Support',
    description: 'Get help with Tarkov product checkout questions, Cloud DMA setup notes, and where to open a merchant support ticket.',
  },
  '/about/': {
    title: 'About Tarkov Hacks',
    description:
      'Learn what Tarkov Hacks covers, from Escape from Tarkov product information to feature guides and community discussions.',
  },
  '/terms/': {
    title: 'Terms of Use | Tarkov Hacks',
    description: 'Terms for using tarkov-hacks.org guides and checkout links. Refunds and licenses follow the merchant terms shown at payment.',
  },
  '/privacy/': {
    title: 'Privacy Policy | Tarkov Hacks',
    description: 'How cookies and analytics may be used on tarkov-hacks.org, and how to ask a question about your data.',
  },
  '/faq/': {
    title: 'Tarkov Hacks FAQ | Product Questions',
    description:
      'Find answers about Tarkov product features, access plans, system settings and related gaming products.',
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
