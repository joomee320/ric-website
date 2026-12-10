/**
 * Site footer (docs/decisions.md D14). Built from the hifi Home frame.
 *
 * The subscribe form drawn in the hifi is out of scope (D5) and is not rendered.
 * Instagram and email are centered icons. The call-to-action band above the
 * footer belongs to each page (CtaRow), not this component.
 */

import { SocialLinks } from './SocialLinks';

export function SiteFooter({
  email,
  social,
}: {
  email: string;
  social: readonly { label: string; href: string }[];
}) {
  return (
    <footer className="bg-footer text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-10 text-center">
        <p className="font-serif text-lg">Rooted in Cambodia</p>
        <SocialLinks email={email} social={social} />
      </div>
    </footer>
  );
}
