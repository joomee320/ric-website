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
  { href: '/community', label: 'Community' },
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
 * People and organisations shown on /community (docs/decisions.md D16).
 * Photos are files in public/photos/community/. Newest cohort first.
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
const participant = (file: string, name: string, hometown: string) => ({
  name,
  hometown,
  src: `/photos/community/participants/${file}`,
  alt: `Portrait of ${name}`,
});

export const COMMUNITY = {
  intro:
    'Meet the participants who have traveled with Rooted in Cambodia, and the partners in the US and Cambodia who make this program possible.',
  cohorts: [
    {
      year: '2026',
      participants: [
        participant('2026-brandon.jpg', 'Brandon (Kosal)', 'Maryland'),
        participant('2026-cameron.jpg', 'Cameron', 'Texas'),
        participant('2026-christine.jpg', 'Christine', 'Massachusetts'),
        participant('2026-keang.jpg', 'Keang', 'California'),
        participant('2026-leeda.jpg', 'Leeda', 'California'),
        participant('2026-sara.jpg', 'Sara', 'Minnesota'),
      ],
    },
    {
      year: '2025',
      participants: [
        participant('2025-kaia.jpg', 'Kaia', 'California'),
        participant('2025-kosal.jpg', 'Kosal', 'Massachusetts'),
        participant('2025-sandra.jpg', 'Sandra', 'Massachusetts'),
        participant('2025-vesna.jpg', 'Vesna', 'California'),
      ],
    },
  ],
  partners: [
    {
      name: 'Harpswell Foundation',
      location: 'Phnom Penh, Cambodia',
      bio: 'The Harpswell Foundation advances a new generation of women leaders in Southeast Asia through education, critical-thinking training, and a lifelong support network. In Phnom Penh, Harpswell operates two residential leadership centers providing safe housing and mentorship for exceptional young women attending university.',
      src: '/photos/community/partners/harpswell.jpg',
      alt: 'Harpswell Foundation',
    },
    {
      name: 'Digital Divide Data (DDD)',
      location: 'Phnom Penh, Cambodia',
      bio: 'Founded in Phnom Penh in 2001, Digital Divide Data is a pioneering impact-sourcing social enterprise that provides sustainable tech training, living-wage employment, and higher-education scholarships to underserved youth. Through its work-study model, DDD has helped thousands of young Cambodians build long-term careers in the global digital economy.',
      src: '/photos/community/partners/digital-divide-data.jpg',
      alt: 'Digital Divide Data (DDD)',
    },
  ],
} as const;

/**
 * Itinerary page images and pin positions (docs/decisions.md D15, D17). Not Doc fields.
 * Activity photos match the Doc's activities by position: the first activity
 * uses the first photo.
 * Map pins match the Doc's stops by position; x and y are percentages of the map image.
 */
export const ITINERARY_ASSETS = {
  // Pins sit on the drawn map in components/itinerary/CambodiaMap.tsx:
  // first Siem Reap, then Phnom Penh. Move them here if the drawing changes.
  mapPins: [
    { x: 32, y: 34 },
    { x: 49, y: 72 },
  ],
  // Photos from past trips, shown under the activity cards. Newest first.
  gallery: [
    { src: '/photos/itinerary/2026-royal-palace.jpg', alt: 'The 2026 cohort standing in front of the Royal Palace', caption: 'Royal Palace' },
    { src: '/photos/itinerary/2026-markets.jpg', alt: 'A produce stall at a market', caption: 'Markets' },
    { src: '/photos/itinerary/2026-tuk-tuk.jpg', alt: 'Participants riding in a tuk tuk', caption: 'Tuk tuk' },
    { src: '/photos/itinerary/2026-khmer-cooking-class.jpg', alt: 'Participants in a Khmer cooking class', caption: 'Khmer cooking class' },
    { src: '/photos/itinerary/2025-group.jpg', alt: 'The 2025 cohort standing together under a pavilion', caption: 'Cohort' },
    { src: '/photos/itinerary/2025-mehda.jpg', alt: 'A drumming session with Mehda', caption: 'Mehda' },
    { src: '/photos/itinerary/2025-tuol-tom-puong.jpg', alt: 'Buying fruit at the Tuol Tompoung market', caption: 'Tuol Tompoung' },
    { src: '/photos/itinerary/2025-artisans-angkor.jpg', alt: 'A silk workshop at Artisans Angkor', caption: 'Artisans Angkor' },
    { src: '/photos/itinerary/2025-guided-tours.jpg', alt: 'A guide leading a visit to a temple', caption: 'Guided tour' },
    { src: '/photos/itinerary/2025-food-in-market.jpg', alt: 'A meal together at a market', caption: 'Market meal' },
  ],
  activities: [
    { src: '/photos/itinerary/activity-ngo-visits.jpg', alt: 'Participants meeting with a local organization' },
    { src: '/photos/itinerary/activity-cultural.jpg', alt: 'Temple towers at Angkor' },
    { src: '/photos/itinerary/activity-wellness.jpg', alt: 'A monk blessing ceremony' },
  ],
} as const;

/**
 * Donate flow settings (docs/decisions.md D18). PLACEHOLDER values: the raised
 * total, goal and amounts are examples until the real ones are decided.
 */
export const DONATE = {
  raised: 23495,
  goal: 100000,
  amounts: [1000, 500, 250, 100, 50, 25],
  defaultAmount: 50,
  image: { src: '/photos/donate.jpg', alt: 'Participants of Rooted in Cambodia' },
  whereItGoes: "Your gift covers participants' lodging, airfare, and wellness activities during the program in Cambodia.",
} as const;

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
      'https://docs.google.com/forms/d/e/1FAIpQLSc9O4hykBG29zdfhJwjXXnSUAU-x3EzNjn_9QHrq4mYDbRlkQ/viewform?embedded=true',
    pageUrl: 'https://forms.gle/6WfN4hxQozGHeyts5',
  },
};

/**
 * The application form at /apply/form (docs/decisions.md D19).
 * Answers are sent to the Google Form's formResponse address, so every question
 * the Form marks required must be here. The entry ids are public (they are in the
 * Form's page source). If a question is changed or added in the Google Form,
 * update this list by hand.
 *
 * step: 1 Contact, 2 Eligibility, 3 Questions.
 * kind: text = one line, long = paragraph, date = YYYY-MM-DD, choice = one of `options`,
 *       email = Google's built-in email collection (sent as `emailAddress`).
 * title: short heading shown on a collapsible question row (step 3).
 */
export type ApplicationField = {
  key: string;
  entry: string;
  step: 1 | 2 | 3;
  kind: 'text' | 'long' | 'date' | 'choice' | 'email';
  label: string;
  title?: string;
  required: boolean;
  options?: readonly string[];
};

export const APPLICATION = {
  formResponseUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSc9O4hykBG29zdfhJwjXXnSUAU-x3EzNjn_9QHrq4mYDbRlkQ/formResponse',
  fields: [
    { key: 'firstName', entry: 'entry.1218638841', step: 1, kind: 'text', label: 'First name', required: true },
    { key: 'lastName', entry: 'entry.1781500597', step: 1, kind: 'text', label: 'Last name', required: true },
    { key: 'email', entry: 'emailAddress', step: 1, kind: 'email', label: 'Email', required: true },
    { key: 'phone', entry: 'entry.297979220', step: 1, kind: 'text', label: 'Phone number', required: true },
    { key: 'address', entry: 'entry.1157151864', step: 1, kind: 'text', label: 'What is your address?', required: true },
    { key: 'dob', entry: 'entry.1317945654', step: 2, kind: 'date', label: 'Date of birth', required: true },
    {
      key: 'beenToCambodia',
      entry: 'entry.256190224',
      step: 2,
      kind: 'choice',
      label: 'Have you ever been to Cambodia?',
      required: true,
      options: ['Yes', 'No'],
    },
    {
      key: 'social',
      entry: 'entry.90072302',
      step: 2,
      kind: 'text',
      label: 'Please provide your social media handles, such as linkedin, instagram, tiktok',
      required: false,
    },
    {
      key: 'immigrationStory',
      entry: 'entry.2040870261',
      step: 3,
      kind: 'long',
      title: 'Your family’s story',
      label: 'What’s your family immigration/refugee story from Cambodia?',
      required: true,
    },
    {
      key: 'meaning',
      entry: 'entry.1300270312',
      step: 3,
      kind: 'long',
      title: 'Being Cambodian American',
      label:
        'What does being Cambodian American mean to you, and what has shaped that part of your identity? You might reflect on family, food, language, history, traditions, how others perceive or treat you, or experiences of belonging—or not belonging. Please share specific examples that help us understand your connection to being Cambodian.',
      required: true,
    },
    {
      key: 'issue',
      entry: 'entry.1347275139',
      step: 3,
      kind: 'long',
      title: 'An issue you care about',
      label:
        'What is an issue you care deeply about, and why does it matter to you? Share how you’re involved—whether through everyday actions, supporting others, volunteering, advocacy, or other efforts.',
      required: true,
    },
    {
      key: 'challenge',
      entry: 'entry.944243692',
      step: 3,
      kind: 'long',
      title: 'A challenging moment',
      label:
        'During this trip, you may encounter strong emotions, unfamiliar situations, or moments that challenge your expectations. Tell us about a time you experienced something similar. How did you respond, what helped you move forward, and what would you do differently now?',
      required: true,
    },
    {
      key: 'question',
      entry: 'entry.437163101',
      step: 3,
      kind: 'long',
      title: 'What you hope to explore',
      label:
        'What is one question about Cambodia, your family, or your identity that you hope to explore during this experience? Why does it matter to you?',
      required: true,
    },
    {
      key: 'sixMonths',
      entry: 'entry.1893091745',
      step: 3,
      kind: 'long',
      title: 'Six months after returning',
      label:
        'Six months after returning, what would you hope is different in your life? What is one realistic step you might take to continue your connection to Cambodia?',
      required: true,
    },
    {
      key: 'whyNow',
      entry: 'entry.327150204',
      step: 3,
      kind: 'long',
      title: 'Why now',
      label:
        'Why is this the right time in your life to participate in Rooted in Cambodia? What makes this opportunity especially meaningful now?',
      required: true,
    },
    {
      key: 'introduction',
      entry: 'entry.1675174526',
      step: 3,
      kind: 'long',
      title: 'Introduce yourself',
      label: 'Please write a paragraph to introduce yourself to the Rooted in Cambodia community.',
      required: true,
    },
    {
      key: 'anythingElse',
      entry: 'entry.298345645',
      step: 3,
      kind: 'long',
      title: 'Anything else',
      label: 'Is there anything else you’d like to share with us?',
      required: true,
    },
    {
      key: 'heardFrom',
      entry: 'entry.608056623',
      step: 3,
      kind: 'text',
      label: 'How did you hear about us?',
      required: true,
    },
    {
      key: 'feedback',
      entry: 'entry.1248089779',
      step: 3,
      kind: 'long',
      title: 'Feedback on this application',
      label: 'Do you have any feedback on our application?',
      required: false,
    },
  ] as readonly ApplicationField[],
  /**
   * The design's three eligibility checks. They are answered on the page and
   * checked on the server, but never sent to Google (D19).
   */
  eligibility: [
    { key: 'isCambodianAmerican', label: 'Are you Cambodian American?' },
    {
      key: 'isAgeEligible',
      label: 'Are you between 21 and 26 years old?',
      hint: 'Participants must be between 21 and 26 years old for the entire program, including the start and end dates.',
    },
    { key: 'canAttend', label: 'Can you attend the full program dates?' },
  ] as readonly { key: string; label: string; hint?: string }[],
};
