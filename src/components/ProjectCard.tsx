import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/projects';
import { getScreenshot } from '../data/screenshots';
import { cn } from '../lib/cn';
import { GitHubIcon } from './BrandIcons';
import { LinkButton } from './Button';

interface ProjectCardProps {
  project: Project;
  /** Zero-based position in the archive. */
  index: number;
  /** True when this card was opened from a direct link (a skill, the journey or the hero). */
  highlighted?: boolean;
}

/** One entry of the project archive. */
export function ProjectCard({ project, index, highlighted = false }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, '0');
  const screenshot = getScreenshot(project.id);
  const host = new URL(project.liveUrl).host;

  return (
    <article
      id={`project-${project.id}`}
      aria-labelledby={`project-title-${project.id}`}
      className={cn(
        'group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-2xl border bg-surface transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-teal focus-within:border-teal',
        highlighted ? 'border-peach' : 'border-line',
      )}
    >
      <div className={cn('relative overflow-hidden border-b border-line bg-bg-2', screenshot && 'aspect-[16/10]')}>
        {screenshot ? (
          <img
            src={screenshot}
            alt={`Screenshot of ${project.name}`}
            width={1366}
            height={860}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div aria-hidden="true" className="flex h-24 items-end justify-between gap-4 px-6 py-4">
            <p className="min-w-0 truncate pb-1 font-mono text-[11px] tracking-[0.1em] text-muted">{host}</p>
            <p className="font-display text-[4.5rem] font-extrabold leading-[0.8] tracking-[-0.06em] text-peach/30 transition-colors duration-300 group-hover:text-peach/55">
              {number}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em]">
          <span className="text-peach">Project {number}</span>
          <span className="truncate text-muted">{project.category}</span>
        </div>

        <h3
          id={`project-title-${project.id}`}
          className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-[-0.02em]"
        >
          {project.name}
        </h3>
        <p className="mt-3 text-base text-muted">{project.description}</p>

        <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-fg/80">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          <LinkButton href={project.liveUrl} external icon={<ArrowUpRight size={16} />}>
            Live demo
            <span className="sr-only">of {project.name}</span>
          </LinkButton>
          {project.githubUrl && (
            <LinkButton
              href={project.githubUrl}
              external
              variant="outline"
              icon={<GitHubIcon className="size-4" />}
            >
              GitHub
              <span className="sr-only">repository of {project.name}</span>
            </LinkButton>
          )}
        </div>
      </div>
    </article>
  );
}
