export type ToolId = 'vscode' | 'git' | 'github' | 'vercel';

export interface Tool {
  id: ToolId;
  name: string;
  /** One short line on how the tool is used. */
  use: string;
}

/**
 * The development tools shown in their own section, kept apart from the technical skills.
 * They are plain items: there is nothing to expand, so nothing expands.
 */
export const TOOLS: Tool[] = [
  { id: 'vscode', name: 'VS Code', use: 'The editor I write my code in.' },
  { id: 'git', name: 'Git', use: 'Version control for every project.' },
  { id: 'github', name: 'GitHub', use: 'Hosts the source code of my projects.' },
  { id: 'vercel', name: 'Vercel', use: 'Hosts the live demos.' },
];
