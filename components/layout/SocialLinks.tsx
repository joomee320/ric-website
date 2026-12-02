/**
 * Social links in the footer (docs/decisions.md D10, D14).
 * Items come from CONTACT.social in lib/site.ts, passed as props.
 * An empty list renders nothing. URLs are still TODO in lib/site.ts.
 */

export function SocialLinks({ items }: { items: readonly { label: string; href: string }[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-3">
      {items.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            className="inline-flex min-h-11 items-center rounded-full border border-white/40 px-4 text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
