import type { ReactNode } from 'react';
import { Code, GitBranch } from 'lucide-react';
import { TOOLS, type ToolId } from '../data/tools';
import { Reveal } from '../animations/Reveal';
import { Container } from '../components/Container';
import { GitHubIcon, VercelIcon } from '../components/BrandIcons';
import { SectionHeading } from '../components/SectionHeading';

const ICONS: Record<ToolId, ReactNode> = {
  vscode: <Code size={28} aria-hidden="true" />,
  git: <GitBranch size={28} aria-hidden="true" />,
  github: <GitHubIcon className="size-7" />,
  vercel: <VercelIcon className="size-7" />,
};

/** The four development tools, together and apart from the technical skills. */
export function Tools() {
  return (
    <section id="tools" aria-labelledby="tools-title" className="relative py-24 md:py-32">
      <Container>
        <SectionHeading id="tools-title" eyebrow="03 — Tools" title="Development Tools" accent="Tools" />

        <Reveal className="mt-12 md:mt-16">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLS.map((tool) => (
              <li key={tool.id} className="rounded-xl border border-line bg-surface p-6 md:p-7">
                <span className={tool.id === 'git' || tool.id === 'vercel' ? 'text-peach' : 'text-teal'}>{ICONS[tool.id]}</span>
                <p className="mt-8 font-display text-2xl font-extrabold tracking-[-0.02em]">{tool.name}</p>
                <p className="mt-2 text-sm text-muted md:text-base">{tool.use}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
