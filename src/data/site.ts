/**
 * Central content config for Vivek Verma’s portfolio.
 * Edit this file (and src/content/notes/) to update copy without touching layout components.
 *
 * Social / email stay TBD until real values exist.
 * Never invent metrics, usernames, or achievements here.
 * Copy rule: no em dashes. Use commas, periods, or rephrase.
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
  status: 'now' | 'previously';
  url?: string;
};

export type CurrentItem = {
  title: string;
  note: string;
  url?: string;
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
    'Vivek Verma. Engineer and builder in Delhi. Coupa, Crebit, formerly Head of Engineering at Grip Invest. IIT Delhi.',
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
  /** Brand-scale signal: the name is the headline. */
  heading: site.name,
  /** One sentence of role truth. Dot separators, no invented claims. */
  signal:
    'Coupa · Crebit · former Head of Engineering, Grip Invest · IIT Delhi · Delhi',
  ctas: [
    { label: 'Selected work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ],
} as const;

/** Thin present-tense rail. Coupa, Crebit, and this site only. */
export const currently = {
  label: 'Currently',
  items: [
    {
      title: 'Coupa',
      note: 'SEM Analytics.',
      url: 'https://www.coupa.com/',
    },
    {
      title: 'Crebit',
      note: 'Contributor.',
      url: 'https://www.getcrebit.com/',
    },
    {
      title: 'This site',
      note: 'A quiet place for work and thinking.',
    },
  ] satisfies CurrentItem[],
} as const;

/** Selected work: role title + one sentence each. Facts only. */
export const experiences: Experience[] = [
  {
    id: 'coupa',
    company: 'Coupa',
    role: 'SEM Analytics',
    status: 'now',
    url: 'https://www.coupa.com/',
    summary:
      'Analytical clarity for spend and procurement at Coupa.',
  },
  {
    id: 'crebit',
    company: 'Crebit',
    role: 'Contributor',
    status: 'now',
    url: 'https://www.getcrebit.com/',
    summary:
      'Building with Crebit as a current focus of craft.',
  },
  {
    id: 'grip',
    company: 'Grip Invest',
    role: 'Head of Engineering',
    status: 'previously',
    url: 'https://www.gripinvest.in/',
    summary:
      'Led engineering for a team of about twenty-five: hiring, culture, and delivery.',
  },
];

export const thinking = {
  label: 'Thinking',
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

export const notesSection = {
  label: 'Notes',
  heading: 'Notes',
  empty: 'No published notes yet.',
  indexIntro: 'Short writing, published when ready.',
} as const;

export const contact = {
  label: 'Contact',
  blurb: 'Open to thoughtful conversations about products and teams.',
  email: {
    label: 'Email',
    address: null as string | null,
    tbdLabel: 'Email (TBD)',
  },
  socials: [
    { label: 'LinkedIn', href: null, tbd: true },
    { label: 'GitHub', href: null, tbd: true },
  ] satisfies SocialLink[],
} as const;

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Thinking', href: '#thinking' },
  { label: 'Contact', href: '#contact' },
] as const;

export const footer = {
  line: `${site.name} · ${site.location}`,
} as const;
