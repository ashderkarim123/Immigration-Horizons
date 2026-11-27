import { site } from "@/lib/content/site";

/** Search results cut titles at roughly 60 characters. */
export const SEO_TITLE_LIMIT = 60;

/**
 * Title tag for a CMS-authored article. Editors write headline-length titles
 * (often 80–100 characters), which Google truncates mid-phrase. The visible
 * `<h1>` keeps the full headline; only the `<title>` is shortened.
 *
 * Brand suffix when it fits, headline alone when it does not, and a
 * word-boundary cut with an ellipsis when even the headline is too long.
 */
export function articleSeoTitle(headline: string, brand: string = site.name): string {
  const title = headline.trim().replace(/\s+/g, " ");
  const branded = `${title} | ${brand}`;
  if (branded.length <= SEO_TITLE_LIMIT) return branded;
  if (title.length <= SEO_TITLE_LIMIT) return title;

  const room = SEO_TITLE_LIMIT - 1; // leave a character for the ellipsis
  const cut = title.slice(0, room);
  const lastSpace = cut.lastIndexOf(" ");
  const trimmed = (lastSpace > room * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,:;–—-]+$/, "");
  return `${trimmed}…`;
}
