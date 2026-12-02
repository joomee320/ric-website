/**
 * A link styled as a button (docs/decisions.md D14).
 * Used for Donate / Apply in the header, the hero, and the home call-to-action band.
 *
 * Variants (Figma: hifi Home):
 *   soft   pale fill, used for Donate
 *   solid  olive fill, used for Apply Now
 */

import Link from 'next/link';

export type ButtonVariant = 'soft' | 'solid';

export type CtaItem = {
  href: string;
  label: string;
  variant: ButtonVariant;
};

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  soft: 'bg-olive-soft text-ink hover:bg-olive-soft/80',
  solid: 'bg-olive text-white hover:bg-olive/90',
};

export function ButtonLink({
  href,
  variant,
  children,
  onClick,
}: {
  href: string;
  variant: ButtonVariant;
  children: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center justify-center rounded-md px-4 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive ${VARIANT_CLASS[variant]}`}
    >
      {children}
    </Link>
  );
}
