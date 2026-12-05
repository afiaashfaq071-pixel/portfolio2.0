import { ArrowRight } from 'lucide-react';
import { PROJECTS, projectNumber } from '../data/projects';
import { Reveal } from '../animations/Reveal';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';

/**
 * The home page does not list projects. It offers one entrance to the project archive:
 * a panel of numbered tiles that lift slightly on hover, then a single click opens the archive.
 */
export function Work() {
  const count = PROJECTS.length;

  return (
    <section id="work" aria-labelledby="work-title" className="relative py-24 md:py-32">
      <Container>
        <SectionHeading
          id="work-title"
          eyebrow="01 — Projects"
          title="Every project in one archive."
          description="Browse all of my projects with live demos, source code and the technologies behind each one."
        />

        <Reveal className="mt-12 md:mt-16">
          <a
            href="#/projects"
            aria-label={`Enter the project archive: ${count} projects`}
            className="group block rounded-[2rem] border border-line bg-surface p-6 transition-colors duration-300 hover:border-teal md:p-10"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">Project archive</p>
                <p className="mt-4 font-display text-[clamp(3rem,9vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">
                  {String(count).padStart(2, '0')}
                  <span className="mt-2 block text-[0.34em] font-bold uppercase tracking-[0.2em] text-teal">
                    Projects
                  </span>
                </p>
                <span className="mt-9 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-teal px-6 py-3 text-sm font-bold tracking-wide text-bg transition-colors duration-200 group-hover:bg-mint">
                  Enter the archive
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </div>

              <ul aria-hidden="true" className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
                {PROJECTS.map((project, i) => (
                  <li
                    key={project.id}
                    className="flex aspect-[5/3] flex-col justify-between rounded-2xl border border-line bg-bg-2 p-3.5 transition-[transform,border-color] duration-300 group-hover:-translate-y-1.5 group-hover:border-teal/60 sm:aspect-[4/5] md:p-4"
                    style={{ transitionDelay: `${i * 30}ms` }}
                  >
                    <span className="font-mono text-xs text-teal">{projectNumber(i)}</span>
                    <span className="font-display text-sm font-bold leading-tight md:text-base">{project.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
