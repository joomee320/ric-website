/**
 * Site settings that live in code, not in the content Doc (docs/decisions.md D9, D10).
 *
 * Pages read these and pass them to components as props, like CMS content.
 * Nothing here is secret: it is all shown on the public site.
 */

/** Navigation, in the order of the Home page design. */
export const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/itinerary', label: 'Itinerary' },
  { href: '/photo-archive', label: 'Photo archive' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
] as const;

/** Call-to-action buttons shown next to the navigation. */
export const CTA_ITEMS = [
  { href: '/donate', label: 'Donate', variant: 'soft' },
  { href: '/apply', label: 'Apply Now', variant: 'solid' },
] as const;

/**
 * Contact details for /contact and the footer (D10).
 * Email and Instagram are the public details on rootedincambodia.weebly.com.
 */
export const CONTACT = {
  email: 'rootedincambodia@gmail.com',
  social: [{ label: 'Instagram', href: 'https://www.instagram.com/rootedincambodia/' }],
};

/**
 * Third-party embeds (docs/spec.md → Tech stack: Donations, Applications).
 * Page URLs are the public Givebutter campaign and Google Form from the current site.
 * embedUrl is the form address used once EmbedFrame renders an iframe.
 */
export const EMBEDS = {
  givebutter: { embedUrl: '', pageUrl: 'https://givebutter.com/RootedinCambodia' },
  applicationForm: {
    embedUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSfraX78C7Oq6UovaXcmwdbqkRgnZ8bx0HWI3lwMl0cHi3-D1A/viewform?embedded=true',
    pageUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSfraX78C7Oq6UovaXcmwdbqkRgnZ8bx0HWI3lwMl0cHi3-D1A/viewform',
  },
};
