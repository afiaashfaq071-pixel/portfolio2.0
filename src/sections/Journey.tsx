import { JOURNEY, type Milestone } from '../data/journey';
import { Reveal } from '../animations/Reveal';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { cn } from '../lib/cn';

function MilestoneItem({ milestone, number }: { milestone: Milestone; number: string }) {
  const isCurrent = milestone.status === 'current';
  return (
    <li className="relative pb-12 pl-12 last:pb-0 md:pl-16">
      <span
        aria-hidden="true"
        className={cn(
          'absolute left-0 top-1 grid size-8 place-items-center rounded-full border font-mono text-[11px]',
          isCurrent ? 'border-teal bg-teal text-bg' : 'border-peach/60 bg-bg text-peach',
        )}
      >
        {number}
      </span>

      <Reveal>
        <p className={cn('mb-3 font-mono text-[11px] uppercase tracking-[0.25em]', isCurrent ? 'text-teal' : 'text-peach')}>
          {isCurrent ? 'Now' : `Chapter ${number}`}
        </p>
        <h3 className="font-display text-[clamp(1.5rem,3.2vw,2.25rem)] font-extrabold leading-[1.08] tracking-[-0.025em]">
          {milestone.title}
        </h3>
        <p className="mt-3 max-w-xl text-base text-muted md:text-lg">{milestone.body}</p>

      </Reveal>
    </li>
  );
}

/** A short, undated timeline. */
export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="relative py-24 md:py-32">
      <Container>
        <SectionHeading id="journey-title" eyebrow="04 — Journey" title="From fundamentals to full projects." accent="full projects" />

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
