/**
 * Contact details (docs/decisions.md D10).
 * Presentational only. Email and social links arrive as props from lib/site.ts.
 * The subscribe form on the current public site is out of scope (D5).
 */

export function ContactDetails({
  email,
  social,
}: {
  email: string;
  social: readonly { label: string; href: string }[];
}) {
  return (
    <div className="mt-8 space-y-6">
      <div>
        <h2 className="font-serif text-2xl text-ink">Email</h2>
        <a
          href={`mailto:${email}`}
          className="mt-2 inline-flex min-h-11 items-center text-olive underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
        >
          {email}
        </a>
      </div>
      {social.length > 0 ? (
        <ul className="space-y-2">
          {social.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex min-h-11 items-center text-olive underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
