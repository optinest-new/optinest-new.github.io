import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { Section } from '@/components/Section';
import { ServiceCard } from '@/components/ServiceCard';
import { BlogCard } from '@/components/BlogCard';
import { JsonLd } from '@/components/JsonLd';
import { getAllBlogPosts, getAllServices, getPageContent, getSiteSettings } from '@/lib/content';
import { buildFaqSchema, buildMetadata } from '@/lib/seo';

interface HomeFrontmatter {
  hero: {
    title: string;
    description: string;
    image: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
  portfolio: {
    title: string;
    intro: string;
    items: Array<{ title: string; summary: string; metric: string }>;
  };
  testimonials: {
    title: string;
    items: Array<{ quote: string; name: string; role: string }>;
  };
  process: {
    title: string;
    steps: Array<{ title: string; detail: string }>;
  };
  faq: Array<{ question: string; answer: string }>;
  finalCta: {
    title: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildMetadata({ settings, route: '/' });
}

export default async function HomePage() {
  const [settings, homePage, services, posts] = await Promise.all([
    getSiteSettings(),
    getPageContent('home'),
    getAllServices(),
    getAllBlogPosts()
  ]);

  const home = homePage.frontmatter as unknown as HomeFrontmatter;
  const recentPosts = posts.slice(0, 3);
  const faqSchema = buildFaqSchema(home.faq || []);

  return (
    <>
      {home.faq?.length ? <JsonLd data={faqSchema} /> : null}

      <Section className="bg-soft pb-16 pt-14 md:pt-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <h1 className="max-w-[560px] text-[34px] font-semibold leading-[1.1] tracking-tight text-ink md:text-[52px]">
              {home.hero.title}
            </h1>
            <p className="mt-6 max-w-[540px] text-lg leading-8 text-body">{home.hero.description}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href={home.hero.primaryCtaHref}>{home.hero.primaryCtaLabel}</Button>
              <Button href={home.hero.secondaryCtaHref} variant="secondary">
                {home.hero.secondaryCtaLabel}
              </Button>
            </div>
            <div className="mt-8 grid max-w-[520px] grid-cols-[1fr_auto] overflow-hidden rounded-[10px] border border-line bg-white">
              <input
                type="email"
                aria-label="Email"
                placeholder="Subscribe for monthly growth tips"
                className="w-full border-none px-4 py-3 text-sm text-ink outline-none"
              />
              <button className="bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primaryDark">Get updates</button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl2 border border-line shadow-card">
            <Image src={home.hero.image} alt="Agency team at work" fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mb-10 flex items-end justify-between gap-5">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">Services</h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-body">
                Strategy-backed web design, web development, and SEO services engineered for measurable conversion growth.
              </p>
            </div>
            <Button href="/services" variant="secondary" className="hidden md:inline-flex">
              View all services
            </Button>
          </div>
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-soft">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">{home.portfolio.title}</h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-body">{home.portfolio.intro}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {home.portfolio.items.map((item) => (
              <article key={item.title} className="rounded-[14px] border border-line bg-white p-6 shadow-card">
                <h3 className="text-2xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-body">{item.summary}</p>
                <p className="mt-5 text-sm font-semibold text-primary">{item.metric}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">{home.testimonials.title}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {home.testimonials.items.map((item) => (
              <blockquote key={item.name} className="rounded-[14px] border border-line bg-white p-6 shadow-card">
                <p className="text-base leading-8 text-ink">{item.quote}</p>
                <footer className="mt-5">
                  <p className="text-sm font-semibold text-ink">{item.name}</p>
                  <p className="text-sm text-body">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-soft">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">{home.process.title}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {home.process.steps.map((step, index) => (
              <article key={step.title} className="rounded-[14px] border border-line bg-white p-6 shadow-card">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">Step {index + 1}</p>
                <h3 className="mt-2 text-2xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-body">{step.detail}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">Frequently asked questions</h2>
          <div className="mt-8 space-y-4">
            {home.faq.map((item) => (
              <details key={item.question} className="rounded-[12px] border border-line bg-white p-5 shadow-card">
                <summary className="cursor-pointer text-base font-semibold text-ink">{item.question}</summary>
                <p className="mt-3 text-sm leading-7 text-body">{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-soft">
        <Container>
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">Latest insights</h2>
              <p className="mt-3 text-base text-body">Fresh practical guides from our strategy and delivery team.</p>
            </div>
            <Link href="/blog" className="text-sm font-semibold text-primary hover:text-primaryDark">
              Browse all articles
            </Link>
          </div>
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {recentPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="rounded-[20px] border border-line bg-ink px-8 py-10 text-white md:px-14 md:py-14">
            <h2 className="max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">{home.finalCta.title}</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200">{home.finalCta.description}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href={home.finalCta.primaryCtaHref}>{home.finalCta.primaryCtaLabel}</Button>
              <Button href={home.finalCta.secondaryCtaHref} variant="secondary">
                {home.finalCta.secondaryCtaLabel}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
