import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS, projectNumber } from '../data/projects';
import { EASE_OUT } from '../animations/variants';
import { projectHref } from '../lib/route';
import { Container } from '../components/Container';
import { LinkButton } from '../components/Button';
import { Logo } from '../components/Logo';

const FEATURED = PROJECTS.slice(0, 4);

/** Short entrance for the hero copy. Starts immediately: there is no loading screen. */
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: EASE_OUT, delay },
});

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-dvh items-center pb-16 pt-28 md:pb-24 md:pt-32"
    >
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <motion.div {...rise(0)} className="mb-8 flex items-center gap-4">
              <Logo decorative className="size-12 md:size-14" />
              <span aria-hidden="true" className="h-px w-10 bg-line" />
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted md:text-xs">
                Portfolio
              </span>
            </motion.div>

            <motion.h1
              {...rise(0.05)}
              className="font-display text-[clamp(2.6rem,14vw,7rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.045em] lg:text-[clamp(4.5rem,8.6vw,9rem)]"
            >
              <span className="block">Abdul</span>
              <span className="block">Khaliq</span>
            </motion.h1>

            <motion.p
              {...rise(0.12)}
              className="mt-7 font-display text-[clamp(1rem,3.8vw,1.6rem)] font-bold uppercase tracking-[0.2em] text-teal"
            >
              {PROFILE.role}
            </motion.p>

            <motion.p {...rise(0.18)} className="mt-5 max-w-md text-base text-muted md:text-lg">
              {PROFILE.tagline}
            </motion.p>

            <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
              <LinkButton href="#/projects" icon={<ArrowRight size={18} />}>
                View projects
              </LinkButton>
              <LinkButton href="#contact" variant="outline">
                Contact me
              </LinkButton>
            </motion.div>
          </div>

          <motion.aside
            {...rise(0.3)}
            aria-label="Selected projects"
            className="min-w-0 rounded-3xl border border-line bg-surface p-6 md:p-8 lg:col-span-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-4 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-muted">Selected work</span>
              <a href="#/projects" className="inline-flex min-h-11 items-center text-mint transition-colors hover:text-fg">
                All {PROJECTS.length} projects
              </a>
            </div>

            <ul className="mt-5 divide-y divide-line">
              {FEATURED.map((project, i) => (
                <li key={project.id}>
                  <a
                    href={projectHref(project.id)}
                    className="group flex min-h-14 items-center gap-4 py-3"
                  >
                    <span className="font-mono text-xs text-teal">{projectNumber(i)}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-lg font-bold leading-tight transition-colors group-hover:text-mint">
                        {project.name}
                      </span>
                      <span className="block truncate font-mono text-[11px] text-muted">{project.category}</span>
                    </span>
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-muted transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-mint"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.aside>
        </div>
      </Container>
    </section>
  );
}
