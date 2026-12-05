export type SkillId = 'html5' | 'css3' | 'javascript' | 'react' | 'tailwind' | 'responsive' | 'git' | 'github' | 'vercel';

export type SkillGroupId = 'frontend' | 'tools';

export interface SkillGroup {
  id: SkillGroupId;
  label: string;
}

export interface Skill {
  id: SkillId;
  name: string;
  group: SkillGroupId;
  /** What the technology is: descriptive only, no levels or percentages. */
  blurb: string;
}

export const SKILL_GROUPS: SkillGroup[] = [
  { id: 'frontend', label: 'Frontend Development' },
  { id: 'tools', label: 'Development Tools' },
];

/**
 * The skills shown on the site. Which projects each skill appears in is not listed here:
 * it is worked out from the `skills` field of every published project (see data/projects.ts),
 * so adding a project keeps this section accurate automatically.
 */
export const SKILLS: Skill[] = [
  {
    id: 'html5',
    name: 'HTML5',
    group: 'frontend',
    blurb: 'Semantic page structure: the foundation every interface is built on.',
  },
  {
    id: 'css3',
    name: 'CSS3',
    group: 'frontend',
    blurb: 'Layout, typography and motion, where an interface gets its personality.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    group: 'frontend',
    blurb: 'The language that makes interfaces respond and behave.',
  },
  {
    id: 'react',
    name: 'React.js',
    group: 'frontend',
    blurb: 'Component-based interfaces built from small, reusable pieces.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    group: 'frontend',
    blurb: 'Utility-first styling for fast, consistent, responsive design.',
  },
  {
    id: 'responsive',
    name: 'Responsive Web Design',
    group: 'frontend',
    blurb: 'Layouts designed to work properly on phones, tablets and desktops.',
  },
  {
    id: 'git',
    name: 'Git',
    group: 'tools',
    blurb: 'Version control: tracking changes and keeping a history of the work.',
  },
  {
    id: 'github',
    name: 'GitHub',
    group: 'tools',
    blurb: 'Where the source code of each project is hosted.',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    group: 'tools',
    blurb: 'Where the live demos are deployed.',
  },
];
