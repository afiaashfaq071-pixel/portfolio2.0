import type { SkillId } from './skills';

/**
 * The project archive reads from this list. To add a project, append one object below:
 * the archive, the numbering (PROJECT 01, 02, ...), the home entrance and the Skills
 * "Appears in" links all update by themselves.
 *
 * Every entry was checked against its own repository (README, package.json and source).
 * Optional screenshot: save an image named after the project `id` in src/assets/screenshots/
 * (for example `supermart.jpg`) and it appears on the card automatically.
 */
export interface Project {
  /** Lowercase, no spaces. Used for links (#/projects/<id>) and the screenshot file name. */
  id: string;
  name: string;
  category: string;
  /** One or two sentences describing only what the project really does. */
  description: string;
  /** Technologies actually used, as shown on the card. */
  stack: string[];
  /** Skills (from data/skills.ts) this project demonstrates. */
  skills: SkillId[];
  liveUrl: string;
  githubUrl?: string;
  /** Set to false to keep an entry in this file without showing it on the site. */
  published: boolean;
}

const ALL_PROJECTS: Project[] = [
  {
    id: 'supermart',
    name: 'Ali Hassan Supermart',
    category: 'E-commerce',
    description:
      'A grocery storefront with product search, filters and sorting, a cart and wishlist, checkout and a demo admin dashboard.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Framer Motion'],
    skills: ['javascript', 'react', 'tailwind'],
    liveUrl: 'https://alihassansuperstore.vercel.app/',
    githubUrl: 'https://github.com/afiaashfaq071-pixel/store',
    published: true,
  },
  {
    id: 'music-hub',
    name: 'Music Hub',
    category: 'Web app',
    description:
      'A music player interface with a song library, trending songs, popular artists, search and playback controls.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    skills: ['html5', 'css3', 'javascript'],
    liveUrl: 'https://music-hub-omega-livid.vercel.app/',
    githubUrl: 'https://github.com/afiaashfaq071-pixel/Music-Hub',
    published: true,
  },
  {
    id: 'todoly',
    name: 'Todoly',
    category: 'Productivity app',
    description: 'A task manager for adding, editing and deleting tasks, with your list saved in the browser.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
    skills: ['javascript', 'react', 'tailwind'],
    liveUrl: 'https://project-todoly.vercel.app/',
    githubUrl: 'https://github.com/afiaashfaq071-pixel/Project-Todoly',
    published: true,
  },
  {
    id: 'laws',
    name: '48 Laws of Power',
    category: 'Study guide',
    description:
      'A dark, searchable study guide to the 48 Laws of Power with explanations, examples and a progress tracker.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    skills: ['html5', 'css3', 'javascript'],
    liveUrl: 'https://laws-ashen.vercel.app/',
    githubUrl: 'https://github.com/afiaashfaq071-pixel/Laws',
    published: true,
  },
  {
    id: 'catalogue',
    name: 'Catalogue',
    category: 'Dashboard',
    description:
      'The frontend of an AI product photography and e-commerce studio, with a design system, navigation and dashboard. Later phases are not built yet.',
    stack: ['React', 'Tailwind CSS', 'React Router', 'Framer Motion'],
    skills: ['react', 'tailwind'],
    liveUrl: 'https://catalogra-six.vercel.app/',
    githubUrl: 'https://github.com/afiaashfaq071-pixel/framewell-studio',
    published: true,
  },
  {
    id: 'gulshan-banquet-hall',
    name: 'Gulshan Banquet Hall',
    category: 'Business website',
    description:
      'A website for a banquet hall in Sialkot with venues, services, events, a photo gallery, FAQs and a booking enquiry form.',
    stack: ['React', 'Tailwind CSS'],
    skills: ['react', 'tailwind'],
    liveUrl: 'https://hall2-neon.vercel.app/',
    githubUrl: 'https://github.com/afiaashfaq071-pixel/hall2',
    published: true,
  },
  {
    id: 'al-rasheed-palace',
    name: 'Al-Rasheed Palace',
    category: 'Business website',
    description: 'A single-page website for an event venue with an events showcase, venue highlights and a photo gallery.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    skills: ['react', 'tailwind'],
    liveUrl: 'https://palace-three.vercel.app/',
    githubUrl: 'https://github.com/afiaashfaq071-pixel/palace',
    published: true,
  },
  {
    id: 'gin-wingfield',
    name: 'Gin Wingfield Designs',
    category: 'Business website',
    description:
      'A cinematic website for a landscape design studio in Dubai, covering its services, projects and an enquiry form.',
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Express'],
    skills: ['react', 'tailwind'],
    liveUrl: 'https://gin-filed.vercel.app/',
    githubUrl: 'https://github.com/afiaashfaq071-pixel/gin-filed',
    published: true,
  },
  {
    id: 'atmosphere',
    name: 'Atmosphere',
    category: 'Weather app',
    description:
      'A worldwide weather dashboard powered by Open-Meteo, with city search, hourly and 7-day forecasts, favourites and city comparison.',
    stack: ['React', 'Tailwind CSS', 'Open-Meteo API'],
    skills: ['react', 'tailwind'],
    liveUrl: 'https://weather-sandy-sigma-39.vercel.app/',
    githubUrl: 'https://github.com/afiaashfaq071-pixel/weather',
    published: true,
  },
];

/** The projects visitors see, in archive order. */
export const PROJECTS: Project[] = ALL_PROJECTS.filter((project) => project.published);

export function projectsUsingSkill(skill: SkillId): Project[] {
  return PROJECTS.filter((project) => project.skills.includes(skill));
}
