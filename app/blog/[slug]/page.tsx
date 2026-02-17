import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogGrid } from '@/components/BlogGrid';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/Container';
import { JsonLd } from '@/components/JsonLd';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { Section } from '@/components/Section';
import { TableOfContents } from '@/components/TableOfContents';
import {
  formatDisplayDate,
  getAllBlogPosts,
  getBlogPostBySlug,
  getRelatedPosts,
  getSiteSettings
} from '@/lib/content';
import { renderMarkdown } from '@/lib/markdown';
import { buildBlogPostingSchema, buildBreadcrumbSchema, buildMetadata } from '@/lib/seo';

interface BlogDetailProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogDetailProps): Promise<Metadata> {
  const [settings, post] = await Promise.all([getSiteSettings(), getBlogPostBySlug(params.slug)]);

  if (!post) {
    return buildMetadata({ settings, route: '/blog' });
  }

  const metadata = buildMetadata({
    settings,
    title: `${post.title} | ${settings.siteName}`,
    description: post.description,
    route: `/blog/${post.slug}`,
    image: post.coverImage,
    type: 'article'
  });

  if (post.canonicalUrl) {
    metadata.alternates = {
      canonical: post.canonicalUrl
    };
  }

  return metadata;
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const [settings, post, posts] = await Promise.all([
    getSiteSettings(),
    getBlogPostBySlug(params.slug),
    getAllBlogPosts()
  ]);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post, posts, 3);
  const rendered = await renderMarkdown(post.content);

  const blogSchema = buildBlogPostingSchema({
    siteUrl: settings.siteUrl,
    title: post.title,
    description: post.description,
    slug: post.slug,
    datePublished: post.date,
    author: post.author,
    image: post.coverImage
  });

  const breadcrumbSchema = buildBreadcrumbSchema({
    siteUrl: settings.siteUrl,
    items: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.title, path: `/blog/${post.slug}` }
    ]
  });

  return (
    <>
      <JsonLd data={blogSchema} />
      <JsonLd data={breadcrumbSchema} />

      <Section className="bg-soft">
        <Container className="max-w-[980px]">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Blog', href: '/blog' },
              { label: post.title, href: `/blog/${post.slug}` }
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">{post.category}</p>
          <h1 className="mt-3 text-[34px] font-semibold leading-[1.1] tracking-tight text-ink md:text-[50px]">{post.title}</h1>
          <p className="mt-5 text-lg leading-8 text-body">{post.description}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-body">
            <span className="font-semibold text-ink">{post.author}</span>
            <span>{formatDisplayDate(post.date)}</span>
            <span>{post.readingTime}</span>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-10 lg:grid-cols-[1fr_280px]">
          <article>
            <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-[14px] border border-line shadow-card">
              <Image src={post.coverImage} alt={post.title} fill className="object-cover" sizes="(max-width: 1200px) 100vw, 900px" priority />
            </div>
            <MarkdownRenderer html={rendered.html} />
          </article>

          {rendered.toc.length ? (
            <div className="hidden lg:block">
              <TableOfContents toc={rendered.toc} />
            </div>
          ) : null}
        </Container>
      </Section>

      {relatedPosts.length ? (
        <Section className="bg-soft">
          <Container>
            <h2 className="mb-7 text-3xl font-semibold tracking-tight text-ink">Related posts</h2>
            <BlogGrid posts={relatedPosts} />
          </Container>
        </Section>
      ) : null}
    </>
  );
}
