import Link from 'next/link';
import { Container } from '@/components/Container';
import type { SiteSettings } from '@/lib/content';

interface SiteFooterProps {
  settings: SiteSettings;
}

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' }
];

export function SiteFooter({ settings }: SiteFooterProps) {
  return (
    <footer className="border-t border-line bg-soft">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-semibold text-ink">{settings.siteName}</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-body">{settings.defaultDescription}</p>
        </div>
        <div>
          <p className="text-base font-semibold text-ink">Navigation</p>
          <ul className="mt-4 space-y-3">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-body transition hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-base font-semibold text-ink">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-body">
            <li>
              <a href={`mailto:${settings.contactEmail}`} className="hover:text-primary">
                {settings.contactEmail}
              </a>
            </li>
            {settings.phone ? <li>{settings.phone}</li> : null}
            <li>{settings.address}</li>
          </ul>
        </div>
      </Container>
      <Container className="border-t border-line py-6 text-xs text-body">
        <p>2026 {settings.siteName}. Crafted for performance-first marketing websites.</p>
      </Container>
    </footer>
  );
}
