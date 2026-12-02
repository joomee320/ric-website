/**
 * Site footer (docs/decisions.md D14). Built from the hifi Home frame.
 *
 * The subscribe form drawn in the hifi is out of scope (D5) and is not rendered.
 * Social links come from CONTACT.social via props. The call-to-action band above
 * the footer belongs to the Home page (CtaRow), not this component.
 */

import { SocialLinks } from './SocialLinks';

export function SiteFooter({ social }: { social: readonly { label: string; href: string }[] }) {
  return (
    <footer className="bg-footer text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p className="font-serif text-lg">Rooted in Cambodia</p>
        <SocialLinks items={social} />
      </div>
    </footer>
  );
}
