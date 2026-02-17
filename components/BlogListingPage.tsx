import Image from 'next/image';
import Link from 'next/link';
import { BlogGrid } from '@/components/BlogGrid';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { Pagination } from '@/components/Pagination';
import { Section } from '@/components/Section';
import type { BlogPost, SocialLink } from '@/lib/content';

interface TagCard {
  label: string;
  image: string;
}

interface AuthorPanel {
  name: string;
  bio: string;
  image: string;
  socialLinks: SocialLink[];
}

interface BlogListingPageProps {
  title: string;
  description: string;
  posts: BlogPost[];
  featuredPosts?: BlogPost[];
  currentPage: number;
  totalPages: number;
  tagCards?: TagCard[];
  authorPanel?: AuthorPanel;
  galleryImages?: string[];
}

export function BlogListingPage({
  title,
  description,
  posts,
  featuredPosts = [],
  currentPage,
  totalPages,
  tagCards = [],
  authorPanel,
  galleryImages = []
}: BlogListingPageProps) {
  const showFeatured = currentPage === 1 && featuredPosts.length > 0;

  return (
    <>
      <Section className="bg-soft">
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-[34px] font-semibold leading-[1.1] tracking-tight text-ink md:text-[50px]">{title}</h1>
            <p className="mt-5 text-lg leading-8 text-body">{description}</p>
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href="/contact">Book a strategy call</Button>
            <Button href="/services" variant="secondary">
              Explore services
            </Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          {showFeatured ? (
            <div className="mb-12">
              <h2 className="mb-6 text-3xl font-semibold tracking-tight text-ink">Featured posts</h2>
              <BlogGrid posts={featuredPosts.slice(0, 3)} />
            </div>
          ) : null}

          <h2 className="mb-7 text-3xl font-semibold tracking-tight text-ink">All articles</h2>
          <BlogGrid posts={posts} />
          <Pagination currentPage={currentPage} totalPages={totalPages} />
        </Container>
      </Section>

      {tagCards.length ? (
        <Section>
          <Container>
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">Tags</h2>
              <Link href="/blog" className="text-sm font-semibold text-ink hover:text-primary">
                See all
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {tagCards.map((tag) => (
                <Link key={tag.label} href={`/blog?tag=${encodeURIComponent(tag.label)}`} className="group relative overflow-hidden rounded-[10px] border border-line">
                  <div className="relative aspect-[16/8]">
                    <Image src={tag.image} alt={tag.label} fill className="object-cover transition duration-300 group-hover:scale-105" sizes="(max-width: 1024px) 50vw, 25vw" />
                  </div>
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md bg-white/95 px-4 py-2 text-xs font-semibold text-ink">
                    {tag.label}
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {authorPanel ? (
        <Section className="bg-soft">
          <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.35fr]">
            <div>
              <div className="relative h-20 w-20 overflow-hidden rounded-full border border-line">
                <Image src={authorPanel.image} alt={authorPanel.name} fill className="object-cover" sizes="80px" />
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-ink">{authorPanel.name}</h2>
              <p className="mt-4 max-w-md text-base leading-8 text-body">{authorPanel.bio}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {authorPanel.socialLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md border border-line bg-white px-3 py-2 text-xs font-semibold uppercase tracking-wide text-ink hover:border-primary hover:text-primary"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            {galleryImages.length ? (
              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-ink">Gallery</h3>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {galleryImages.slice(0, 9).map((image, index) => (
                    <div key={image + index} className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-line bg-white">
                      <Image src={image} alt={`Gallery image ${index + 1}`} fill className="object-cover" sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 220px" />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </Container>
        </Section>
      ) : null}
    </>
  );
}
