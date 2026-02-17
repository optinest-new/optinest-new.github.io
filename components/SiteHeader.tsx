import Link from 'next/link';
import { Container } from '@/components/Container';
import type { SiteSettings } from '@/lib/content';

interface SiteHeaderProps {
  settings: SiteSettings;
}

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' }
];

export function SiteHeader({ settings }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
      <Container className="flex h-[74px] items-center justify-between md:h-[82px]">
        <Link href="/" className="text-[26px] font-semibold tracking-tight text-ink md:text-[32px]">
          {settings.siteName.split(' ')[0]}
        </Link>
        <nav className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-semibold text-ink transition hover:text-primary">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="hidden rounded-lg bg-soft px-4 py-2 text-sm font-semibold text-ink hover:bg-line md:inline-flex">
          Start Project
        </Link>

        <details className="relative md:hidden">
          <summary className="list-none rounded-lg border border-line bg-soft px-4 py-2 text-sm font-semibold text-ink hover:bg-line">
            Menu
          </summary>
          <div className="absolute right-0 top-[calc(100%+10px)] w-56 rounded-[12px] border border-line bg-white p-3 shadow-card">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-md px-3 py-2 text-sm font-semibold text-ink hover:bg-soft">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </details>
      </Container>
    </header>
  );
}
