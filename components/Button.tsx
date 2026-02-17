import Link from 'next/link';
import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  href: string;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function Button({ children, href, variant = 'primary', className = '' }: ButtonProps) {
  const styles =
    variant === 'primary'
      ? 'bg-primary text-white hover:bg-primaryDark border-primary'
      : 'bg-white text-ink hover:bg-slate-50 border-line';

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-[10px] border px-6 py-3 text-sm font-semibold transition ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}
