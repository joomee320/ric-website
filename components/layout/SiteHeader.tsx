/**
 * Site header (docs/decisions.md D14). Built from the hifi Home frame.
 *
 * Composition:
 *   logo (link to /)
 *   NavLinks      Home, About Us, Itinerary, Photo archive, FAQ, Contact
 *   ButtonLink×2  Donate (soft), Apply Now (solid)
 * Presentational only: items arrive as props from app/layout.tsx.
 * Program Info stays off the nav (D9); it is shown on /apply.
 */

import Image from 'next/image';
import Link from 'next/link';
import { NavLinks, type NavItem } from './NavLinks';
import type { CtaItem } from '@/components/ui/ButtonLink';

export function SiteHeader({
  navItems,
  ctaItems,
  logo,
}: {
  navItems: readonly NavItem[];
  ctaItems: readonly CtaItem[];
  logo: { src: string; alt: string; width: number; height: number };
}) {
  return (
    <header className="relative border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3 md:px-8">
        <Link
          href="/"
          className="shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="h-12 w-auto"
          />
        </Link>
        <div className="ml-auto">
          <NavLinks items={navItems} ctaItems={ctaItems} />
        </div>
      </div>
    </header>
  );
}
