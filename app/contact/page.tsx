import type { Metadata } from 'next';
import { Container } from '@/components/Container';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { Section } from '@/components/Section';
import { getPageContent, getSiteSettings } from '@/lib/content';
import { renderMarkdown } from '@/lib/markdown';
import { buildMetadata } from '@/lib/seo';

interface ContactFrontmatter {
  title: string;
  intro: string;
  successMessage: string;
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildMetadata({
    settings,
    title: `Contact | ${settings.siteName}`,
    description: 'Start a project with our web design and development team.',
    route: '/contact'
  });
}

export default async function ContactPage() {
  const [settings, contactPage] = await Promise.all([getSiteSettings(), getPageContent('contact')]);
  const frontmatter = contactPage.frontmatter as unknown as ContactFrontmatter;
  const rendered = await renderMarkdown(contactPage.body);
  const mailtoAction = `mailto:${settings.contactEmail}?subject=${encodeURIComponent(`New project inquiry - ${settings.siteName}`)}`;

  return (
    <>
      <Section className="bg-soft">
        <Container className="max-w-[900px]">
          <h1 className="text-[34px] font-semibold leading-[1.1] tracking-tight text-ink md:text-[50px]">{frontmatter.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-body">{frontmatter.intro}</p>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <form
            action={mailtoAction}
            method="post"
            encType="text/plain"
            className="space-y-5 rounded-[16px] border border-line bg-white p-8 shadow-card"
          >
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-semibold text-ink">
                Name
              </label>
              <input id="name" name="name" required className="w-full rounded-[10px] border border-line px-4 py-3 text-sm text-ink outline-none focus:border-primary" />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-ink">
                Email
              </label>
              <input id="email" name="email" type="email" required className="w-full rounded-[10px] border border-line px-4 py-3 text-sm text-ink outline-none focus:border-primary" />
            </div>
            <div>
              <label htmlFor="budget" className="mb-2 block text-sm font-semibold text-ink">
                Budget range
              </label>
              <select id="budget" name="budget" className="w-full rounded-[10px] border border-line px-4 py-3 text-sm text-ink outline-none focus:border-primary">
                <option>$5k - $10k</option>
                <option>$10k - $25k</option>
                <option>$25k - $50k</option>
                <option>$50k+</option>
              </select>
            </div>
            <div>
              <label htmlFor="details" className="mb-2 block text-sm font-semibold text-ink">
                Project details
              </label>
              <textarea id="details" name="details" rows={5} required className="w-full rounded-[10px] border border-line px-4 py-3 text-sm text-ink outline-none focus:border-primary" />
            </div>
            <button type="submit" className="rounded-[10px] bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primaryDark">
              Send inquiry
            </button>
            <p className="text-xs text-body">
              Submitting opens your default email app with your message prefilled.
            </p>
            <p className="text-xs text-body">{frontmatter.successMessage}</p>
          </form>

          <aside className="rounded-[16px] border border-line bg-soft p-8">
            <h2 className="text-2xl font-semibold text-ink">Contact details</h2>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-body">
              <li>
                <span className="font-semibold text-ink">Email:</span>{' '}
                <a className="hover:text-primary" href={`mailto:${settings.contactEmail}`}>
                  {settings.contactEmail}
                </a>
              </li>
              {settings.phone ? (
                <li>
                  <span className="font-semibold text-ink">Phone:</span> {settings.phone}
                </li>
              ) : null}
              <li>
                <span className="font-semibold text-ink">Office:</span> {settings.address}
              </li>
            </ul>
          </aside>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container className="max-w-[920px]">
          <MarkdownRenderer html={rendered.html} />
        </Container>
      </Section>
    </>
  );
}
