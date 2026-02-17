import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Button } from '@/components/Button';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/Container';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { Section } from '@/components/Section';
import { getAllServices, getServiceBySlug, getSiteSettings } from '@/lib/content';
import { renderMarkdown } from '@/lib/markdown';
import { buildMetadata } from '@/lib/seo';

interface ServicePageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const services = await getAllServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const [settings, service] = await Promise.all([getSiteSettings(), getServiceBySlug(params.slug)]);

  if (!service) {
    return buildMetadata({ settings, route: '/services' });
  }

  return buildMetadata({
    settings,
    title: `${service.title} | ${settings.siteName}`,
    description: service.description,
    route: `/services/${service.slug}`,
    image: service.coverImage
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const service = await getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  const rendered = await renderMarkdown(service.body);

  return (
    <>
      <Section className="bg-soft">
        <Container className="max-w-[940px]">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: service.title, href: `/services/${service.slug}` }
            ]}
          />
          <h1 className="text-[34px] font-semibold leading-[1.1] tracking-tight text-ink md:text-[50px]">{service.title}</h1>
          <p className="mt-5 text-lg leading-8 text-body">{service.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={service.ctaHref || '/contact'}>{service.ctaLabel || 'Get proposal'}</Button>
            <Button href="/contact" variant="secondary">
              Talk to the team
            </Button>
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
