import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { cache } from 'react';

const ROOT = process.cwd();
const CONTENT_ROOT = path.join(ROOT, 'content');
const BLOG_DIR = path.join(CONTENT_ROOT, 'blog');
const PAGES_DIR = path.join(CONTENT_ROOT, 'pages');
const SERVICES_DIR = path.join(CONTENT_ROOT, 'services');
const SETTINGS_FILE = path.join(CONTENT_ROOT, 'settings', 'site.md');

export interface SocialLink {
  label: string;
  url: string;
}

export interface SiteSettings {
  siteName: string;
  siteUrl: string;
  defaultTitle: string;
  defaultDescription: string;
  logoPath: string;
  socialLinks: SocialLink[];
  contactEmail: string;
  phone: string;
  address: string;
  ogImageDefault: string;
}

export interface BlogPostFrontmatter {
  title: string;
  description: string;
  date: string;
  author: string;
  category: string;
  tags: string[];
  coverImage: string;
  readingTime?: string;
  draft?: boolean;
  canonicalUrl?: string;
  featured?: boolean;
}

export interface BlogPost extends BlogPostFrontmatter {
  slug: string;
  content: string;
  readingTime: string;
}

export interface ServicePage {
  slug: string;
  title: string;
  description: string;
  excerpt?: string;
  coverImage?: string;
  ctaLabel?: string;
  ctaHref?: string;
  body: string;
}

export interface FlatPage {
  slug: string;
  frontmatter: Record<string, unknown>;
  body: string;
}

function estimateReadingTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

function parseBlogPost(fileName: string, fileContent: string): BlogPost {
  const { data, content } = matter(fileContent);
  const frontmatter = data as BlogPostFrontmatter;
  const slug = fileName.replace(/\.md$/, '');

  return {
    slug,
    content,
    ...frontmatter,
    tags: Array.isArray(frontmatter.tags) ? frontmatter.tags.map((tag) => String(tag)) : [],
    readingTime: frontmatter.readingTime || estimateReadingTime(content)
  };
}

const loadSiteSettings = cache(async (): Promise<SiteSettings> => {
  const raw = await fs.readFile(SETTINGS_FILE, 'utf8');
  const { data } = matter(raw);
  const input = data as Partial<SiteSettings>;

  return {
    siteName: input.siteName || 'Optinest Digital',
    siteUrl: input.siteUrl || 'https://example.com',
    defaultTitle: input.defaultTitle || 'Optinest Digital | Web Design and Development Agency',
    defaultDescription:
      input.defaultDescription ||
      'Conversion-focused web design, development, and SEO services for growth-ready businesses.',
    logoPath: input.logoPath || '/images/logo-wordmark.svg',
    socialLinks: Array.isArray(input.socialLinks) ? input.socialLinks : [],
    contactEmail: input.contactEmail || 'hello@example.com',
    phone: typeof input.phone === 'string' ? input.phone : '',
    address: input.address || 'Remote',
    ogImageDefault: input.ogImageDefault || '/images/og-default.jpg'
  };
});

export async function getSiteSettings(): Promise<SiteSettings> {
  return loadSiteSettings();
}

const loadPageContent = cache(async (slug: string): Promise<FlatPage> => {
  const filePath = path.join(PAGES_DIR, `${slug}.md`);
  const raw = await fs.readFile(filePath, 'utf8');
  const { data, content } = matter(raw);
  return {
    slug,
    frontmatter: data as Record<string, unknown>,
    body: content
  };
});

export async function getPageContent(slug: string): Promise<FlatPage> {
  return loadPageContent(slug);
}

const loadAllServices = cache(async (): Promise<ServicePage[]> => {
  const files = await fs.readdir(SERVICES_DIR);
  const services = await Promise.all(
    files
      .filter((file) => file.endsWith('.md'))
      .map(async (file) => {
        const raw = await fs.readFile(path.join(SERVICES_DIR, file), 'utf8');
        const { data, content } = matter(raw);
        const frontmatter = data as Record<string, string>;

        return {
          slug: file.replace(/\.md$/, ''),
          title: frontmatter.title || 'Service',
          description: frontmatter.description || '',
          excerpt: frontmatter.excerpt,
          coverImage: frontmatter.coverImage,
          ctaLabel: frontmatter.ctaLabel,
          ctaHref: frontmatter.ctaHref,
          body: content
        } satisfies ServicePage;
      })
  );

  return services.sort((a, b) => a.title.localeCompare(b.title));
});

export async function getAllServices(): Promise<ServicePage[]> {
  return loadAllServices();
}

const loadServiceBySlug = cache(async (slug: string): Promise<ServicePage | null> => {
  try {
    const raw = await fs.readFile(path.join(SERVICES_DIR, `${slug}.md`), 'utf8');
    const { data, content } = matter(raw);
    const frontmatter = data as Record<string, string>;

    return {
      slug,
      title: frontmatter.title || 'Service',
      description: frontmatter.description || '',
      excerpt: frontmatter.excerpt,
      coverImage: frontmatter.coverImage,
      ctaLabel: frontmatter.ctaLabel,
      ctaHref: frontmatter.ctaHref,
      body: content
    };
  } catch {
    return null;
  }
});

export async function getServiceBySlug(slug: string): Promise<ServicePage | null> {
  return loadServiceBySlug(slug);
}

const loadAllBlogPosts = cache(async (): Promise<BlogPost[]> => {
  const files = await fs.readdir(BLOG_DIR);

  const posts = await Promise.all(
    files
      .filter((file) => file.endsWith('.md'))
      .map(async (file) => {
        const raw = await fs.readFile(path.join(BLOG_DIR, file), 'utf8');
        return parseBlogPost(file, raw);
      })
  );

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
});

export async function getAllBlogPosts(options?: { includeDrafts?: boolean }): Promise<BlogPost[]> {
  const includeDrafts = Boolean(options?.includeDrafts);
  const posts = await loadAllBlogPosts();
  return includeDrafts ? posts : posts.filter((post) => !post.draft);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const posts = await loadAllBlogPosts();
  const post = posts.find((item) => item.slug === slug);
  return post && !post.draft ? post : null;
}

export function paginatePosts(posts: BlogPost[], page: number, perPage = 9) {
  const total = posts.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const start = (currentPage - 1) * perPage;

  return {
    posts: posts.slice(start, start + perPage),
    currentPage,
    totalPages,
    total,
    perPage,
    hasPrev: currentPage > 1,
    hasNext: currentPage < totalPages
  };
}

export function getRelatedPosts(post: BlogPost, posts: BlogPost[], limit = 3): BlogPost[] {
  const currentTags = new Set(post.tags.map((tag) => tag.toLowerCase()));

  return posts
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => {
      const sameCategory = candidate.category.toLowerCase() === post.category.toLowerCase() ? 2 : 0;
      const sharedTags = candidate.tags.reduce((score, tag) => {
        return currentTags.has(tag.toLowerCase()) ? score + 1 : score;
      }, 0);

      return { candidate, score: sameCategory + sharedTags };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.candidate);
}

export function formatDisplayDate(isoDate: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric'
  }).format(new Date(isoDate));
}
