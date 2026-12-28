/**
 * Everything the home page says lives in this file.
 * First draft, taken from the README on github.com/lussos. Edit freely.
 */
export interface Link {
  readonly label: string;
  readonly url: string;
}

export interface Role {
  readonly company: string;
  readonly url: string;
  readonly title: string;
  readonly detail: string;
}

export interface Project {
  readonly name: string;
  readonly summary: string;
  readonly facts: readonly string[];
  readonly links: readonly Link[];
}

export interface Profile {
  readonly name: string;
  readonly nickname: string;
  readonly role: string;
  readonly headline: string;
  readonly intro: string;
  /** Leave empty to hide the email button. */
  readonly email: string;
  readonly github: Link;
  readonly upwork: Link;
  readonly projects: readonly Project[];
  readonly experience: readonly Role[];
  readonly skills: readonly string[];
  readonly earlierWork: readonly { readonly area: string; readonly titles: string }[];
  readonly motto: string;
}

export const profile: Profile = {
  name: 'Lyudmil Dimitrov',
  nickname: 'Lusso',
  role: 'Software engineer',
  headline: 'I design interfaces, then I build them.',
  intro:
    'More than ten years in front-end, working from Bulgaria. Angular, TypeScript and Tailwind CSS, with a background in UI/UX design and game illustration.',
  email: '',
  github: { label: 'GitHub', url: 'https://github.com/lussos' },
  upwork: { label: 'Upwork', url: 'https://www.upwork.com/freelancers/~01652d16583b914931' },
  projects: [
    {
      name: 'Ply',
      summary:
        'A CLI-first component library for Angular and Tailwind CSS. It copies TypeScript and HTML into your repository, so you own the source and there is no runtime UI package to fight.',
      facts: [
        '215 components and blocks, 125 of them free',
        'A Figma design system that matches the code',
        'An MCP server so AI agents can search and install from the catalog',
      ],
      links: [
        { label: 'ply-ui.com', url: 'https://ply-ui.com' },
        { label: 'Source', url: 'https://github.com/ply-ui-ng/ply' },
        { label: 'Live dashboard', url: 'https://demo.ply-ui.com/app/dashboard' },
      ],
    },
  ],
  experience: [
    {
      company: 'Decentralized Pictures',
      url: 'https://www.decentralized.pictures',
      title: 'Front-end developer and UI/UX designer',
      detail: 'More than 6 years',
    },
    {
      company: 'bob.ai',
      url: 'https://bob.ai',
      title: 'Lead front-end developer',
      detail: 'More than 2 years',
    },
    {
      company: 'Upwork',
      url: 'https://www.upwork.com/freelancers/~01652d16583b914931',
      title: 'Freelance contracts, Top Rated Plus',
      detail: '100% Job Success, 5.0 from 65 reviews',
    },
  ],
  skills: [
    'Angular',
    'TypeScript',
    'Tailwind CSS',
    'UI/UX design',
    'Design systems',
    'Accessibility',
    'Illustration and motion',
  ],
  earlierWork: [
    {
      area: 'Game design and illustration',
      titles:
        'Hive Command, GorTiki Quest, Running Knight, Captain Pearl, Beat The Bully, Sheep Skate, PhsihoPets',
    },
    {
      area: 'Mobile UI/UX',
      titles: 'V-Control Pro, Do A Plan, iHealthReward, FocusMgmt, Car Reminder',
    },
    {
      area: 'Web and desktop',
      titles:
        'StatPay.MD, RealtyFounder, Team Mowjow, Museum Trek, South Tyrol, Durametric, California Penalty Codes',
    },
  ],
  motto: 'I still start with a line.',
};
