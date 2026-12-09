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

/**
 * Photographs in public/photos (docs/decisions.md D12).
 * Home and About use these now. Itinerary and Community files are in the same
 * folder for those pages.
 */
export const PHOTOS = {
  logo: {
    src: '/photos/logo.png',
    alt: 'Rooted in Cambodia',
    width: 900,
    height: 344,
  },
  hero: {
    src: '/photos/home.jpg',
    alt: 'The Rooted in Cambodia cohort at a temple in Cambodia',
  },
  story: {
    src: '/photos/about/our-story.jpg',
    alt: 'Sophy and Navin standing in a temple doorway',
  },
  team: {
    'Sophy Yem': { src: '/photos/about/sophy-yem.jpg', alt: 'Sophy Yem' },
    'Navin Moul': { src: '/photos/about/navin-moul.jpg', alt: 'Navin Moul' },
  },
} as const;

/**
 * Trip photographs for /photo-archive (D9, D12). Newest year first.
 * Captions are the short labels under each picture. Alt text describes the photo.
 */
export const PHOTO_ARCHIVE = [
  {
    year: '2026',
    photos: [
      {
        src: '/photos/itinerary/2026-royal-palace.jpg',
        alt: 'The 2026 cohort standing in front of the Royal Palace',
        caption: 'Royal Palace',
      },
      {
        src: '/photos/itinerary/2026-markets.jpg',
        alt: 'A produce stall at a market',
        caption: 'Markets',
      },
      {
        src: '/photos/itinerary/2026-tuk-tuk.jpg',
        alt: 'Participants riding in a tuk tuk',
        caption: 'Tuk tuk',
      },
      {
        src: '/photos/itinerary/2026-khmer-cooking-class.jpg',
        alt: 'Participants in a Khmer cooking class',
        caption: 'Khmer cooking class',
      },
    ],
  },
  {
    year: '2025',
    photos: [
      {
        src: '/photos/itinerary/2025-group.jpg',
        alt: 'The 2025 cohort standing together under a pavilion',
        caption: 'Cohort',
      },
      {
        src: '/photos/itinerary/2025-mehda.jpg',
        alt: 'A drumming session with Mehda',
        caption: 'Mehda',
      },
      {
        src: '/photos/itinerary/2025-tuol-tom-puong.jpg',
        alt: 'Buying fruit at the Tuol Tompoung market',
        caption: 'Tuol Tompoung',
      },
      {
        src: '/photos/itinerary/2025-artisans-angkor.jpg',
        alt: 'A silk workshop at Artisans Angkor',
        caption: 'Artisans Angkor',
      },
      {
        src: '/photos/itinerary/2025-guided-tours.jpg',
        alt: 'A guide leading a visit to a temple',
        caption: 'Guided tour',
      },
      {
        src: '/photos/itinerary/2025-food-in-market.jpg',
        alt: 'A meal together at a market',
        caption: 'Market meal',
      },
    ],
  },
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
