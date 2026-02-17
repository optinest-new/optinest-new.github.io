import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/Container';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { Section } from '@/components/Section';
import { ServiceCard } from '@/components/ServiceCard';
import { getAllServices, getPageContent, getSiteSettings } from '@/lib/content';
import { renderMarkdown } from '@/lib/markdown';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildMetadata({
    settings,
    title: `Services | ${settings.siteName}`,
    description: 'Web design, web development, and SEO services designed to increase qualified pipeline.',
    route: '/services'
  });
}

export default async function ServicesPage() {
  const [services, servicesPage] = await Promise.all([getAllServices(), getPageContent('services')]);
  const rendered = await renderMarkdown(servicesPage.body);
  const frontmatter = servicesPage.frontmatter as unknown as { title?: string; intro?: string };
  const heading = frontmatter.title || 'Digital marketing services built for measurable growth';
  const intro =
    frontmatter.intro ||
    'Every engagement combines conversion strategy, web design, web development, and SEO execution so your marketing stack can scale with confidence.';

  return (
    <>
      <Section className="bg-soft">
        <Container className="max-w-[900px]">
          <h1 className="text-[34px] font-semibold leading-[1.1] tracking-tight text-ink md:text-[50px]">{heading}</h1>
          <p className="mt-5 text-lg leading-8 text-body">{intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/services/web-design" className="rounded-[10px] border border-line bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-primary hover:text-primary">
              Web Design
            </Link>
            <Link
              href="/services/web-development"
              className="rounded-[10px] border border-line bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-primary hover:text-primary"
            >
              Web Development
            </Link>
            <Link href="/services/seo" className="rounded-[10px] border border-line bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-primary hover:text-primary">
              SEO Growth
            </Link>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="space-y-14">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <div className="mx-auto max-w-[920px]">
            <MarkdownRenderer html={rendered.html} />
          </div>
        </Container>
      </Section>
    </>
  );
}
