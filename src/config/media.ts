/**
 * Escape from Tarkov product imagery under /images/tarkov/.
 * Logical paths end with .webp so ResponsiveImage emits {base}-{width}.webp variants.
 */
const base = '/images/tarkov';

export const TARKOV_IMAGES = {
  heroRaid: `${base}/hero-raid.webp`,
  espPlayer: `${base}/esp-player.webp`,
  espLoot: `${base}/esp-loot.webp`,
  espRadar: `${base}/esp-radar.webp`,
  menuAimbot: `${base}/menu-aimbot.webp`,
  menuWorld: `${base}/menu-world.webp`,
  menuWeapon: `${base}/menu-weapon.webp`,
  menuMisc: `${base}/menu-misc.webp`,
  gameplayEsp: `${base}/gameplay-esp.webp`,
  gameplayMenu: `${base}/gameplay-menu.webp`,
  gameplayScope: `${base}/gameplay-scope.webp`,
  raidCorridor: `${base}/raid-corridor.webp`,
  raidWarehouse: `${base}/raid-warehouse.webp`,
} as const;

export const SEO_MEDIA = {
  heroArt: TARKOV_IMAGES.heroRaid,
  heroPoster: `${base}/hero-raid-960.webp`,
  heroOperations: TARKOV_IMAGES.gameplayEsp,
  espTactical: TARKOV_IMAGES.espPlayer,
  aimbotHud: TARKOV_IMAGES.menuAimbot,
  wallhackLayout: TARKOV_IMAGES.menuWorld,
  lootIntel: TARKOV_IMAGES.espLoot,
  nightRaid: TARKOV_IMAGES.raidWarehouse,
  chamsPreview: TARKOV_IMAGES.gameplayScope,
  chamsAlt: TARKOV_IMAGES.raidCorridor,
  dmaSetup: TARKOV_IMAGES.gameplayMenu,
  mwTitle6: TARKOV_IMAGES.espPlayer,
  mwTitle3: TARKOV_IMAGES.menuWorld,
  mwTitle2: TARKOV_IMAGES.menuAimbot,
  mwTitle1: TARKOV_IMAGES.menuMisc,
  gameplayEsp: TARKOV_IMAGES.gameplayEsp,
  gameplayScope: TARKOV_IMAGES.gameplayScope,
} as const;

export const TARKOV_PRODUCT_IMAGES = {
  heroArt: {
    src: TARKOV_IMAGES.heroRaid,
    alt: 'Official Escape from Tarkov promotional artwork with PMC survivor and forest camp.',
  },
  menuVisuals: {
    src: TARKOV_IMAGES.espPlayer,
    alt: 'Tarkov player ESP interface showing character information.',
  },
  menuWorld: {
    src: TARKOV_IMAGES.menuWorld,
    alt: 'Escape from Tarkov loot ESP interface showing item categories.',
  },
  menuAimbot: {
    src: TARKOV_IMAGES.menuAimbot,
    alt: 'Escape from Tarkov aimbot configuration interface.',
  },
  menuMisc: {
    src: TARKOV_IMAGES.menuMisc,
    alt: 'Tarkov miscellaneous gameplay options menu.',
  },
  menuWeapon: {
    src: TARKOV_IMAGES.menuWeapon,
    alt: 'Tarkov weapon and recoil configuration menu.',
  },
  gameplayAimbot: {
    src: TARKOV_IMAGES.gameplayScope,
    alt: 'Tarkov scoped combat view with weapon visible.',
  },
  gameplayScope: {
    src: TARKOV_IMAGES.gameplayScope,
    alt: 'Escape from Tarkov scoped engagement in a raid.',
  },
  gameplayEsp: {
    src: TARKOV_IMAGES.gameplayEsp,
    alt: 'Escape from Tarkov gameplay with player ESP overlay.',
  },
  espRadar: {
    src: TARKOV_IMAGES.espRadar,
    alt: 'Tarkov visual options menu showing ESP and radar labels.',
  },
  raidCorridor: {
    src: TARKOV_IMAGES.raidCorridor,
    alt: 'Industrial corridor view during a Tarkov raid.',
  },
  raidWarehouse: {
    src: TARKOV_IMAGES.raidWarehouse,
    alt: 'Warehouse sightline during Escape from Tarkov raid gameplay.',
  },
  gameplayMenu: {
    src: TARKOV_IMAGES.gameplayMenu,
    alt: 'Tarkov in-game product menu interface on screen.',
  },
} as const;

/** @deprecated Prefer TARKOV_PRODUCT_IMAGES */
export const DESTINY_PRODUCT_IMAGES = TARKOV_PRODUCT_IMAGES;

/** @deprecated Prefer TARKOV_PRODUCT_IMAGES */
export const FRAGPUNK_PRODUCT_IMAGES = TARKOV_PRODUCT_IMAGES;

/** @deprecated Prefer TARKOV_PRODUCT_IMAGES */
export const BODYCAM_PRODUCT_IMAGES = {
  espBoxWarehouse: TARKOV_PRODUCT_IMAGES.raidWarehouse,
  hallwayFlashlight: TARKOV_PRODUCT_IMAGES.raidCorridor,
  espSkeletonFov: TARKOV_PRODUCT_IMAGES.espPlayer,
  espSnaplinesRadar: TARKOV_PRODUCT_IMAGES.espRadar,
  aimbotForest: TARKOV_PRODUCT_IMAGES.menuAimbot,
  espNamesCourtyard: TARKOV_PRODUCT_IMAGES.menuWorld,
  menuOverlay: TARKOV_PRODUCT_IMAGES.gameplayMenu,
  menuTactical: TARKOV_PRODUCT_IMAGES.menuAimbot,
  scopeEsp: TARKOV_PRODUCT_IMAGES.gameplayScope,
} as const;

export const HERO_VIDEO = {
  src: '',
  poster: SEO_MEDIA.heroPoster,
} as const;

export const SEO_MEDIA_LEGACY = {
  opsWide: SEO_MEDIA.heroOperations,
  raidLane: SEO_MEDIA.nightRaid,
} as const;

export const DEFAULT_OG_IMAGE_ABSOLUTE = SEO_MEDIA.heroPoster;

export const BLOG_FEATURE_IMAGES = [
  TARKOV_IMAGES.espPlayer,
  TARKOV_IMAGES.menuAimbot,
  TARKOV_IMAGES.menuWorld,
  TARKOV_IMAGES.gameplayMenu,
  TARKOV_IMAGES.gameplayEsp,
] as const;

export function blogFeatureImage(index: number): string {
  return BLOG_FEATURE_IMAGES[index % BLOG_FEATURE_IMAGES.length]!;
}