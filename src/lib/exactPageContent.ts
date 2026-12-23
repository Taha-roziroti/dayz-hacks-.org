import { marked, type Tokens } from 'marked';
import { AFFILIATE_REL, affiliateLinks, isAffiliateHref } from '../config/affiliate';
import { checkoutPath } from '../config/checkout';

/** Marker in authored markdown; replaced at render with the page product checkout path. */
export const AFFILIATE_LINK_PLACEHOLDER = 'AFFILIATE_LINK_PLACEHOLDER';

type AffiliateProduct = 'tarkov' | 'cloud-dma' | 'hwid-spoofer' | 'skin-changer' | 'ugc';

function affiliateProductForSlug(slug: string): AffiliateProduct {
  const normalized = slug.trim() || '/';
  if (normalized.includes('cloud-dma')) return 'cloud-dma';
  if (normalized.includes('hwid')) return 'hwid-spoofer';
  if (normalized.includes('skin-changer')) return 'skin-changer';
  if (normalized.includes('ugc')) return 'ugc';
  return 'tarkov';
}

/** Resolve in-article CTAs to the matching /go/ hop (same-tab redirect to checkout). */
export function resolveAffiliateHrefForSlug(slug: string): string {
  return checkoutPath(affiliateProductForSlug(slug));
}

/** Prefer same-tab /go/ hop for seamless checkout; keep absolute URL helpers for schema. */
export function resolveExternalAffiliateHrefForSlug(slug: string): string {
  return resolveAffiliateHrefForSlug(slug);
}

export function resolveMerchantAffiliateHrefForSlug(slug: string): string {
  const product = affiliateProductForSlug(slug);
  if (product === 'cloud-dma') return affiliateLinks.cloudDMA;
  if (product === 'hwid-spoofer') return affiliateLinks.hwidSpoofer;
  if (product === 'skin-changer') return affiliateLinks.skinChanger;
  if (product === 'ugc') return affiliateLinks.ugc;
  return affiliateLinks.tarkov;
}

marked.setOptions({
  gfm: true,
  breaks: false,
});

const renderer = new marked.Renderer();
renderer.link = ({ href, title, text }: Tokens.Link): string => {
  const titleAttr = title ? ` title="${title.replace(/"/g, '&quot;')}"` : '';
  const isExternal = /^https?:\/\//i.test(href);
  const isAffiliate = isAffiliateHref(href) || href === AFFILIATE_LINK_PLACEHOLDER;
  let rel = '';
  let target = '';
  if (isAffiliate) {
    rel = ` rel="${AFFILIATE_REL}"`;
  } else if (isExternal) {
    rel = ' rel="noopener noreferrer"';
    target = ' target="_blank"';
  }
  return `<a href="${href}"${titleAttr}${rel}${target}>${text}</a>`;
};
marked.use({ renderer });

/** Strip YAML frontmatter from a raw markdown file. */
export function stripFrontmatter(raw: string): string {
  if (!raw.startsWith('---')) return raw;
  const end = raw.indexOf('\n---', 3);
  if (end === -1) return raw;
  return raw.slice(end + 4).replace(/^\r?\n/, '');
}

/** Keep article body; omit implementer-only image alt suggestion blocks from HTML output. */
export function articleMarkdownOnly(raw: string): string {
  const body = stripFrontmatter(raw);
  // Strip authoring comments + ##/### Image alt-text suggestions (keep trailing CTAs).
  return (
    body
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(
        /\n#{2,3}\s*Image alt-text suggestions\s*(?:\n(?:-\s+"[^"]+"\s*)+)?(?=\n#{1,3}\s|\n\[|$)/i,
        '\n',
      )
      .replace(/\nIMAGE ALT TEXT:\s*\n(?:-\s+.+\s*)+(?=\s*$|\n#{1,3}\s)/im, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim() + '\n'
  );
}

/** Extract suggested image alts from the supplied markdown (not shown on-page). */
export function extractImageAltSuggestions(raw: string): string[] {
  const body = stripFrontmatter(raw);
  const commentBlock = body.match(/<!--\s*IMAGE ALT TEXT SUGGESTIONS\s*([\s\S]*?)-->/i);
  if (commentBlock) {
    const bullets = [...(commentBlock[1] ?? '').matchAll(/^-\s+(.+)$/gm)].map((m) => m[1]!.trim());
    if (bullets.length) return bullets;
  }
  const imageAltBlock = body.match(/IMAGE ALT TEXT:\s*\n([\s\S]*?)(?=\n#{1,3}\s|$)/i);
  if (imageAltBlock) {
    const bullets = [...(imageAltBlock[1] ?? '').matchAll(/^-\s+(.+)$/gm)].map((m) => m[1]!.trim());
    if (bullets.length) return bullets;
  }
  const match = body.match(/#{2,3}\s*Image alt-text suggestions\s*\n([\s\S]*?)(?=\n#{1,3}\s|\n\[|$)/i);
  if (!match) return [];
  const section = match[1] ?? '';
  const quoted = [...section.matchAll(/^-\s+"([^"]+)"/gm)].map((m) => m[1]!);
  if (quoted.length) return quoted;
  const comment = section.match(/<!--([\s\S]*?)-->/);
  if (!comment) return [];
  return [...comment[1]!.matchAll(/^\s*\d+\.\s+(.+)$/gm)].map((m) => m[1]!.trim());
}

export function renderExactMarkdown(raw: string): string {
  const md = articleMarkdownOnly(raw);
  return marked.parse(md, { async: false }) as string;
}

function renderMdFragment(md: string): string {
  const trimmed = md.trim();
  if (!trimmed) return '';
  return marked.parse(trimmed, { async: false }) as string;
}

export type ExactArticleSection = {
  heading: string;
  html: string;
};

export type ExactArticleParts = {
  h1: string;
  /** Plain-text lead for the hero (first paragraph). */
  leadText: string;
  /** Full lead HTML (everything before the first h2). */
  leadHtml: string;
  sections: ExactArticleSection[];
};

/** Split authored markdown into hero H1/lead plus h2 sections for interleaved media. */
export function parseExactArticle(raw: string): ExactArticleParts {
  const md = articleMarkdownOnly(raw);
  const h1Match = md.match(/^#\s+(.+)\s*$/m);
  const h1 = (h1Match?.[1] ?? '').trim();
  const withoutH1 = md.replace(/^#\s+.+\s*\r?\n+/, '');
  const chunks = withoutH1.split(/^##\s+/m);
  const leadMd = (chunks[0] ?? '').trim();
  const leadHtml = renderMdFragment(leadMd);
  const leadText =
    leadMd
      .split(/\n\n+/)
      .map((block) => block.trim())
      .find((block) => block.length > 0 && !block.startsWith('#') && !block.startsWith('[') && !block.startsWith('|') && !block.startsWith('-') && !block.startsWith('*'))
      ?.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_`]/g, '')
      .trim() ?? '';

  const sections: ExactArticleSection[] = chunks.slice(1).map((chunk) => {
    const nl = chunk.search(/\r?\n/);
    const heading = (nl === -1 ? chunk : chunk.slice(0, nl)).trim();
    const body = nl === -1 ? '' : chunk.slice(nl + 1).trim();
    return { heading, html: renderMdFragment(body) };
  });

  return { h1, leadText, leadHtml, sections };
}

export function parseExactFrontmatter(raw: string): {
  title: string;
  description: string;
  slug: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    return { title: '', description: '', slug: '' };
  }
  const block = match[1]!;
  const title = block.match(/^title:\s*"(.*)"$/m)?.[1] ?? '';
  const description = block.match(/^description:\s*"(.*)"$/m)?.[1] ?? '';
  const slug = block.match(/^slug:\s*"(.*)"$/m)?.[1] ?? '';
  return { title, description, slug };
}
