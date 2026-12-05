import { ArrowUpRight } from 'lucide-react';
import { JOURNEY, type Milestone } from '../data/journey';
import { PROJECTS, type Project } from '../data/projects';
import { Reveal } from '../animations/Reveal';
import { projectHref } from '../lib/route';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { cn } from '../lib/cn';

function MilestoneItem({ milestone, number }: { milestone: Milestone; number: string }) {
  const isCurrent = milestone.status === 'current';
  const projects = (milestone.projectIds ?? [])
    .map((id) => PROJECTS.find((project) => project.id === id))
    .filter((project): project is Project => project !== undefined);

  return (
    <li className="relative pb-12 pl-12 last:pb-0 md:pl-16">
      <span
        aria-hidden="true"
        className={cn(
          'absolute left-0 top-1 grid size-8 place-items-center rounded-full border font-mono text-[11px]',
          isCurrent ? 'border-teal bg-teal text-bg' : 'border-line bg-bg text-teal',
        )}
      >
        {number}
      </span>

      <Reveal>
        <p className={cn('mb-3 font-mono text-[11px] uppercase tracking-[0.25em]', isCurrent ? 'text-mint' : 'text-muted')}>
          {isCurrent ? 'Now' : `Chapter ${number}`}
        </p>
        <h3 className="font-display text-[clamp(1.5rem,3.2vw,2.25rem)] font-extrabold leading-[1.08] tracking-[-0.025em]">
          {milestone.title}
        </h3>
        <p className="mt-3 max-w-xl text-base text-muted md:text-lg">{milestone.body}</p>

        {projects.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {projects.map((project) => (
              <li key={project.id}>
                <a
                  href={projectHref(project.id)}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 py-2 font-mono text-xs text-fg/80 transition-colors hover:border-mint hover:text-mint"
                >
                  {project.name}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </Reveal>
    </li>
  );
}

/** A short, undated timeline. */
export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="relative py-24 md:py-32">
      <Container>
        <SectionHeading id="journey-title" eyebrow="03 — Journey" title="From fundamentals to full projects." />

        <ol className="relative mt-14 max-w-3xl md:mt-20">
          <div aria-hidden="true" className="absolute bottom-2 left-4 top-2 w-px bg-line" />
          {JOURNEY.map((milestone, i) => (
            <MilestoneItem key={milestone.id} milestone={milestone} number={String(i + 1).padStart(2, '0')} />
          ))}
        </ol>
      </Container>
    </section>
  );
}
