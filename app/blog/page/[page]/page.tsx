import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogListingPage } from '@/components/BlogListingPage';
import { getAllBlogPosts, getPageContent, getSiteSettings, paginatePosts, type SocialLink } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';

interface BlogPagedProps {
  params: {
    page: string;
  };
}

interface HomeBlogData {
  blogTags?: Array<{ label: string; image: string }>;
  authorPanel?: {
    name: string;
    bio: string;
    image: string;
    socialLinks: SocialLink[];
  };
  galleryImages?: string[];
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  const totalPages = Math.max(1, Math.ceil(posts.length / 9));

  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) => ({
    page: String(index + 2)
  }));
}

export async function generateMetadata({ params }: BlogPagedProps): Promise<Metadata> {
  const settings = await getSiteSettings();
  const page = Number(params.page);

  return buildMetadata({
    settings,
    title: `Blog Page ${page} | ${settings.siteName}`,
    description: `Page ${page} of blog articles about web design, development, and SEO.`,
    route: `/blog/page/${page}`
  });
}

export default async function BlogPagedPage({ params }: BlogPagedProps) {
  const pageNumber = Number(params.page);

  if (!Number.isFinite(pageNumber) || pageNumber < 2) {
    notFound();
  }

  const [posts, homePage] = await Promise.all([getAllBlogPosts(), getPageContent('home')]);
  const paginated = paginatePosts(posts, pageNumber, 9);

  if (pageNumber > paginated.totalPages) {
    notFound();
  }

  const homeData = homePage.frontmatter as unknown as HomeBlogData;

  return (
    <BlogListingPage
      title={`Actionable digital growth insights: page ${paginated.currentPage}`}
      description="Practical notes from our web design and development team on SEO, conversion architecture, and content systems."
      posts={paginated.posts}
      currentPage={paginated.currentPage}
      totalPages={paginated.totalPages}
      tagCards={homeData.blogTags || []}
      authorPanel={homeData.authorPanel}
      galleryImages={homeData.galleryImages || []}
    />
  );
}
