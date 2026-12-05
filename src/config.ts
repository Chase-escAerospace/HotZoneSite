// Single place to edit studio and game details.
// Leave a value empty ('') if unknown; the site shows a safe fallback instead of inventing data.

export type Shot = { src: string; alt: string; w?: number; h?: number };

export type Game = {
  slug: 'hotzone' | 'farkle';
  name: string;
  short: string;          // used in navigation and form pickers
  tagline: string;
  blurb: string;          // one or two sentences for the studio home card
  genre: string;
  status: string;         // e.g. "Coming to iPhone" or "Out now on iPhone"
  appStoreUrl: string;    // empty: "App Store: Coming soon"
  icon: string;
  cardImage: string;      // studio home card art
  cardImageAlt: string;
  ogImage: string;
  theme: 'hotzone' | 'farkle';
};

export const studio = {
  name: 'Swell Game Studios LLC',
  shortName: 'Swell Game Studios',
  logo: '/images/swell-studios.jpg',
  tagline: 'Small studio. Mobile games we want to play.',
  about: 'Swell Game Studios is an independent studio making games for iPhone: one built for quick, social sessions and one for long runs of survival and base building.',
  siteUrl: 'https://swellgamestudios.com',
  ogImage: '/images/og-card.jpg',

  // Leave empty to hide email-based support routes.
  supportEmail: 'support@swellgamestudios.com',

  // Add { label, url } entries; empty list hides the social section.
  socials: [] as { label: string; url: string }[],

  // Form endpoints come from env vars (see .env.example). Empty = submission disabled.
  supportFormEndpoint: import.meta.env.PUBLIC_SUPPORT_FORM_ENDPOINT ?? '',
  feedbackFormEndpoint: import.meta.env.PUBLIC_FEEDBACK_FORM_ENDPOINT ?? '',
};

export const hotzone = {
  slug: 'hotzone',
  name: 'HOTZONE: LAST STAND',
  short: 'HOTZONE',
  tagline: 'Survive the horde. Build your base. Hold the line.',
  blurb: 'A mobile zombie-survival game: deploy into the city, build walls, turrets and traps, and upgrade your gear to hold the line.',
  genre: 'Zombie survival · base building',
  status: 'Coming to iPhone',
  appStoreUrl: '',
  icon: '/images/icon.png',
  cardImage: '/images/keyart-landscape.webp',
  cardImageAlt: 'HOTZONE: LAST STAND key art: soldiers and turrets defending a base from zombies',
  ogImage: '/images/og-card.jpg',
  theme: 'hotzone',
  heroImage: '/images/keyart-portrait.webp',
  heroImageAlt: 'HOTZONE: LAST STAND key art: soldiers and turrets defending a base from zombies',
  bannerImage: '/images/keyart-landscape.webp',
  screenshots: [
    { src: '/images/shot-main-menu.webp', alt: 'Main menu with deploy button, loadout and upgrades' },
    { src: '/images/shot-base-build.webp', alt: 'Base build mode with walls, turrets and traps on a grid' },
    { src: '/images/shot-locker.webp', alt: 'Locker showing armor and helmets by rarity' },
    { src: '/images/shot-battle-pass.webp', alt: 'Battle pass reward track with free and premium rewards' },
    { src: '/images/shot-battle-pass-gear.webp', alt: 'Battle pass premium gear' },
  ] as Shot[],
} satisfies Game & Record<string, unknown>;

export const farkle = {
  slug: 'farkle',
  name: 'Farkle Ultimate',
  short: 'Farkle Ultimate',
  tagline: 'The classic dice game, with a twist worth stealing.',
  blurb: 'Roll six dice, keep what scores, and decide when to bank. Play solo, online or with a friend, in Classic, Ultimate or Blitz.',
  genre: 'Dice · head-to-head',
  status: 'Out now on iPhone',
  appStoreUrl: 'https://apps.apple.com/app/id6840715643',
  icon: '/images/farkle/icon.webp',
  cardImage: '/images/farkle/shot-match.webp',
  cardImageAlt: 'Farkle Ultimate: six dice in a red felt dish with Keep and Bank buttons',
  ogImage: '/images/farkle/og-card.jpg',
  theme: 'farkle',
  screenshots: [
    { src: '/images/farkle/shot-play.webp', alt: 'Play screen: Farkle Ultimate logo, Classic mode, dice in the dish, Solo, Online and Play with friends', w: 540, h: 1168 },
    { src: '/images/farkle/shot-match.webp', alt: 'A Blitz match: dice in the dish with Keep +100 and Bank buttons', w: 540, h: 1168 },
    { src: '/images/farkle/shot-farkle.webp', alt: 'A Farkle: the fist slams the table and the turn is lost', w: 540, h: 1168 },
    { src: '/images/farkle/shot-results.webp', alt: 'Results: You won, both scores, XP and coins earned and a new personal record', w: 540, h: 1168 },
  ] as Shot[],
} satisfies Game & Record<string, unknown>;

export const games: Game[] = [farkle, hotzone];

export const nav = [
  { href: '/', label: 'Studio' },
  { href: '/farkle/', label: 'Farkle Ultimate' },
  { href: '/hotzone/', label: 'HOTZONE' },
  { href: '/support/', label: 'Support' },
  { href: '/privacy/', label: 'Privacy' },
];
