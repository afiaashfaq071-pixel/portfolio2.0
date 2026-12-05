import { PROJECTS } from './projects';

export type MilestoneStatus = 'done' | 'current';

export interface Milestone {
  id: string;
  title: string;
  body: string;
  status: MilestoneStatus;
  /** Optional shortcuts to projects that belong to this chapter. */
  projectIds?: string[];
}

/**
 * Three short chapters. Deliberately undated: only things that can be checked in the
 * project list are stated, so there are no invented years, jobs or clients.
 */
export const JOURNEY: Milestone[] = [
  {
    id: 'fundamentals',
    title: 'Learning the fundamentals',
    body: 'I started with HTML, CSS and JavaScript, building complete pages without frameworks.',
    status: 'done',
    projectIds: ['music-hub', 'laws'],
  },
  {
    id: 'react',
    title: 'Moving to React and Tailwind CSS',
    body: 'I moved to component-based interfaces with React and styled them with Tailwind CSS.',
    status: 'done',
    projectIds: ['supermart', 'todoly'],
  },
  {
    id: 'shipping',
    title: 'Shipping complete projects',
    body: `${PROJECTS.length} projects are now live on Vercel with their source on GitHub, from a grocery store to a weather dashboard.`,
    status: 'current',
  },
];
