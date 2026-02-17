import type { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '@/components/Container';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { Section } from '@/components/Section';
import { getPageContent, getSiteSettings } from '@/lib/content';
import { renderMarkdown } from '@/lib/markdown';
import { buildMetadata } from '@/lib/seo';

interface AboutFrontmatter {
  title: string;
  intro: string;
  heroImage: string;
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildMetadata({
    settings,
    title: `About | ${settings.siteName}`,
    description: 'Meet the team behind our web design, development, and SEO delivery process.',
    route: '/about'
  });
}

export default async function AboutPage() {
  const page = await getPageContent('about');
  const frontmatter = page.frontmatter as unknown as AboutFrontmatter;
  const rendered = await renderMarkdown(page.body);

  return (
    <>
      <Section className="bg-soft">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <h1 className="text-[34px] font-semibold leading-[1.1] tracking-tight text-ink md:text-[50px]">{frontmatter.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-body">{frontmatter.intro}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl2 border border-line shadow-card">
            <Image src={frontmatter.heroImage} alt="About our team" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-[920px]">
          <MarkdownRenderer html={rendered.html} />
        </Container>
      </Section>
    </>
  );
}
