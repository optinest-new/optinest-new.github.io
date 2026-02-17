import { remark } from 'remark';
import gfm from 'remark-gfm';
import html from 'remark-html';

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function stripHtml(value: string): string {
  return value.replace(/<[^>]+>/g, '');
}

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

function injectHeadingIds(htmlContent: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const slugCount = new Map<string, number>();

  const updatedHtml = htmlContent.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/g, (_match, levelText, attrs, innerHtml) => {
    const level = Number(levelText);
    const text = decodeEntities(stripHtml(innerHtml)).replace(/\s+/g, ' ').trim();
    if (!text) {
      return _match;
    }

    const baseSlug = slugify(text) || `section-${toc.length + 1}`;
    const existingCount = slugCount.get(baseSlug) || 0;
    const uniqueSlug = existingCount === 0 ? baseSlug : `${baseSlug}-${existingCount + 1}`;
    slugCount.set(baseSlug, existingCount + 1);

    toc.push({
      id: uniqueSlug,
      text,
      level
    });

    const attrsWithoutId = String(attrs).replace(/\sid=\"[^\"]*\"/g, '');
    return `<h${level}${attrsWithoutId} id="${uniqueSlug}">${innerHtml}</h${level}>`;
  });

  return {
    html: updatedHtml,
    toc
  };
}

export async function renderMarkdown(content: string): Promise<{ html: string; toc: TocItem[] }> {
  const htmlContent = String(await remark().use(gfm).use(html).process(content));
  return injectHeadingIds(htmlContent);
}
