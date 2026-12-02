'use client';

/**
 * Main navigation (docs/decisions.md D13, D14).
 * Items come from NAV_ITEMS and CTA_ITEMS in lib/site.ts, passed as props.
 *
 * UI states:
 *   - current page: the matching link gets aria-current="page"
 *   - mobile: links and buttons collapse behind a menu button
 * The pathname and the open flag need the browser, so this is a client component.
 */

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ButtonLink, type CtaItem } from '@/components/ui/ButtonLink';

export interface NavItem {
  href: string;
  label: string;
}

export function NavLinks({
  items,
  ctaItems,
}: {
  items: readonly NavItem[];
  ctaItems: readonly CtaItem[];
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openPath, setOpenPath] = useState(pathname);
  if (pathname !== openPath) {
    setOpenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="flex items-center">
      <button
        type="button"
        className="inline-flex min-h-11 items-center px-3 text-sm font-medium lg:hidden"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <div
        id="site-nav"
        className={
          open
            ? 'absolute inset-x-0 top-full z-20 flex flex-col gap-6 border-b border-line bg-white px-6 py-6 lg:static lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0'
            : 'hidden lg:flex lg:items-center lg:gap-8'
        }
      >
        <nav className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-5" aria-label="Main">
          {items.map((item) => {
            const current = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={current ? 'page' : undefined}
                className={`text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive ${
                  current ? 'font-semibold text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex flex-wrap gap-2">
          {ctaItems.map((item) => (
            <ButtonLink key={item.href} href={item.href} variant={item.variant} onClick={() => setOpen(false)}>
              {item.label}
            </ButtonLink>
          ))}
        </div>
      </div>
    </div>
  );
}
