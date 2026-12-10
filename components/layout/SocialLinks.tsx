/**
 * Footer contact icons (docs/decisions.md D10, D14).
 * Instagram comes from CONTACT.social. Email is the mailto address from CONTACT.
 * Each link is an icon with a text label for screen readers.
 */

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4 7.5 12 13l8-5.5" />
    </svg>
  );
}

const iconClass =
  'inline-flex h-11 w-11 items-center justify-center rounded-full text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

export function SocialLinks({
  email,
  social,
}: {
  email: string;
  social: readonly { label: string; href: string }[];
}) {
  if (!email && social.length === 0) return null;
  return (
    <ul className="flex items-center justify-center gap-2">
      {social.map((item) => (
        <li key={item.href}>
          <a href={item.href} aria-label={item.label} className={iconClass}>
            {item.label === 'Instagram' ? <InstagramIcon /> : <span className="text-sm">{item.label}</span>}
          </a>
        </li>
      ))}
      {email ? (
        <li>
          <a href={`mailto:${email}`} aria-label="Email" className={iconClass}>
            <EmailIcon />
          </a>
        </li>
      ) : null}
    </ul>
  );
}
