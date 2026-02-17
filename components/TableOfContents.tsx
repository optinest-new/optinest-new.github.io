'use client';

import { useEffect, useState } from 'react';
import type { TocItem } from '@/lib/markdown';

interface TableOfContentsProps {
  toc: TocItem[];
}

export function TableOfContents({ toc }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(toc[0]?.id || '');

  useEffect(() => {
    const headings = toc
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (!headings.length) {
      return;
    }

    const findCurrentHeading = () => {
      const offset = 130;
      let currentId = headings[0].id;

      for (const heading of headings) {
        if (heading.getBoundingClientRect().top - offset <= 0) {
          currentId = heading.id;
        }
      }

      setActiveId(currentId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0.01
      }
    );

    headings.forEach((heading) => observer.observe(heading));
    findCurrentHeading();
    window.addEventListener('scroll', findCurrentHeading, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', findCurrentHeading);
    };
  }, [toc]);

  return (
    <aside className="h-fit rounded-[14px] border border-line bg-soft p-5 lg:sticky lg:top-24">
      <h2 className="text-base font-semibold text-ink">Table of contents</h2>
      <ul className="mt-4 space-y-1 text-sm">
        {toc.map((item) => {
          const isActive = item.id === activeId;

          return (
            <li key={item.id} className={item.level === 3 ? 'pl-4' : ''}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`flex items-start gap-2 rounded-md px-2 py-2 leading-5 transition ${
                  isActive ? 'bg-white text-ink' : 'text-body hover:text-primary'
                }`}
              >
                <span
                  className={`mt-2 block h-1.5 w-1.5 rounded-full ${
                    isActive ? 'bg-primary' : 'bg-transparent ring-1 ring-slate-300'
                  }`}
                />
                <span>{item.text}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
