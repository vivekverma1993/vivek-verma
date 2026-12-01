/**
 * Central content config for Vivek Verma’s portfolio.
 * Edit this file (and src/content/notes/) to update copy without touching layout components.
 *
 * Social / email stay TBD until real values exist.
 * Never invent metrics, usernames, or achievements here.
 */

export type SocialLink = {
  label: string;
  href: string | null;
  tbd?: boolean;
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  summary: string;
  status: 'featured' | 'now' | 'previously';
  url?: string;
};

export type Exploration = {
  title: string;
  summary: string;
};

export type Interest = {
  title: string;
  note: string;
};

export const site = {
  name: 'Vivek Verma',
  shortName: 'Vivek',
  title: 'Vivek Verma',
  description:
    'Personal portfolio of Vivek Verma. Engineer and builder based in Delhi. Products, teams, and thoughtful craft.',
  location: 'Delhi',
  education: 'IIT Delhi',
  /** Public site URL used for SEO, sitemap, and RSS. Override via SITE env at build. */
  url: 'https://vivekverma1993.github.io/vivek-verma',
  /** Relative path under public/ for a portrait. Leave null until a photo is added. */
  photo: null as string | null,
  /** Optional OG image under public/. Falls back to site branding. */
  ogImage: '/og.svg',
  lang: 'en',
} as const;

export const hero = {
  kicker: `Portfolio · ${site.location}`,
  heading: `Hello, I’m ${site.shortName}.`,
  deck: 'I build technology, teams and things that matter.',
  aside:
    'Engineer and builder. Formerly Head of Engineering at Grip Invest. Contributor at Crebit. Now at Coupa on SEM Analytics. IIT Delhi.',
} as const;

export const about = {
  label: 'About',
  heading: 'Quiet confidence, clear craft.',
  paragraphs: [
    'I care about shipping thoughtfully: products people rely on, and teams that can keep raising the bar. Based in Delhi, I move between product depth and engineering leadership.',
    'This site is a short introduction: where I’ve built, what I’m building now, and how to reach me.',
  ],
} as const;

/** Crebit is visually featured; Coupa is current employer; Grip is prior leadership. */
export const experiences: Experience[] = [
  {
    id: 'crebit',
    company: 'Crebit',
    role: 'Contributor',
    status: 'featured',
    url: 'https://www.getcrebit.com/',
    summary:
      'Building with Crebit. Given visual prominence here as a current focus of craft and collaboration, not a résumé bullet.',
  },
  {
    id: 'coupa',
    company: 'Coupa',
    role: 'SEM Analytics',
    status: 'now',
    url: 'https://www.coupa.com/',
    summary:
      'Working on SEM Analytics at Coupa, bringing analytical clarity to spend and procurement contexts.',
  },
  {
    id: 'grip',
    company: 'Grip Invest',
    role: 'Head of Engineering',
    status: 'previously',
    url: 'https://www.gripinvest.in/',
    summary:
      'Led engineering for a team of about twenty-five: hiring, culture, and delivery in a high-growth environment.',
  },
];

export const building = {
  label: 'Building & exploring',
  heading: 'Work in motion',
  intro:
    'A small list of things I am building or exploring outside the day job. Entries stay short until they earn a longer note.',
  items: [
    {
      title: 'This site',
      summary:
        'An editorial portfolio I can keep honest: content in one place, no invented metrics, room to grow notes over time.',
    },
  ] satisfies Exploration[],
} as const;

export const thinking = {
  label: 'Things I think about',
  heading: 'Questions that stay open',
  items: [
    {
      title: 'Product depth',
      note: 'How analytical products stay clear when the data and the stakes both get larger.',
    },
    {
      title: 'Engineering leadership',
      note: 'Hiring, culture, and delivery without turning craft into process theater.',
    },
    {
      title: 'Building in public, carefully',
      note: 'Sharing enough to be useful, without performing a résumé on every page.',
    },
  ] satisfies Interest[],
} as const;

export const beyond = {
  label: 'Beyond work',
  heading: 'A little outside the desk',
  paragraphs: [
    'I live and work from Delhi. Outside of shipping software, I am still figuring out what belongs on this page, so this section stays intentionally light.',
    'If something personal becomes worth sharing here, it will show up in content, not as decoration.',
  ],
} as const;

export const notesSection = {
  label: 'Notes',
  heading: 'Writing, when it is ready',
  empty:
    'No published notes yet. When something is worth sharing, it will appear here from the notes collection. Nothing invented for the sake of looking busy.',
  indexIntro: 'Short writing from the portfolio. Only published when ready.',
} as const;

export const contact = {
  label: 'Contact',
  heading: 'Say hello.',
  blurb: 'Open to thoughtful conversations about building products and teams.',
  email: {
    label: 'Email',
    address: null as string | null,
    tbdLabel: 'Email (TBD)',
  },
  socials: [
    { label: 'LinkedIn', href: null, tbd: true },
    { label: 'GitHub', href: null, tbd: true },
    { label: 'X / Twitter', href: null, tbd: true },
  ] satisfies SocialLink[],
} as const;

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Building', href: '#building' },
  { label: 'Thinking', href: '#thinking' },
  { label: 'Notes', href: '#notes' },
  { label: 'Contact', href: '#contact' },
] as const;

export const footer = {
  line: `${site.name} · Delhi`,
} as const;

export const statusLabel: Record<Experience['status'], string> = {
  featured: 'Featured',
  now: 'Now',
  previously: 'Previously',
};
