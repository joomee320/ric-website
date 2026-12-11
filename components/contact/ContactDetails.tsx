/**
 * Contact details (docs/decisions.md D10).
 * Presentational only. Email and social links arrive as props from lib/site.ts.
 * The subscribe form on the current public site is out of scope (D5).
 */

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4 7.5 12 13l8-5.5" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

const cardClass =
  'flex h-full flex-col gap-5 rounded-lg border border-line bg-white p-6 transition-colors hover:border-olive focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive';

export function ContactDetails({
  email,
  social,
}: {
  email: string;
  social: readonly { label: string; href: string }[];
}) {
  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2">
      <li>
        <a href={`mailto:${email}`} className={cardClass}>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-olive-soft text-olive">
            <EmailIcon />
          </span>
          <span>
            <span className="block font-serif text-2xl text-ink">Email</span>
            <span className="mt-1 block text-sm break-all text-muted">{email}</span>
          </span>
        </a>
      </li>
      {social.map((item) => (
        <li key={item.href}>
          <a href={item.href} className={cardClass}>
            {item.label === 'Instagram' ? (
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-olive-soft text-olive">
                <InstagramIcon />
              </span>
            ) : null}
            <span>
              <span className="block font-serif text-2xl text-ink">{item.label}</span>
              <span className="mt-1 block text-sm text-muted">Photos and updates from the program</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
