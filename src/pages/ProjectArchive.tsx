import { ArrowLeft } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { Container } from '../components/Container';
import { ProjectCard } from '../components/ProjectCard';

interface ProjectArchiveProps {
  /** Id of a project to highlight when the page was opened from a direct link. */
  focus: string | null;
}

/** The dedicated archive. It simply maps over the project data, so new projects appear on their own. */
export function ProjectArchive({ focus }: ProjectArchiveProps) {
  return (
    <section aria-labelledby="archive-title" className="pb-14 pt-8 md:pb-20 md:pt-12">
      <Container>
        <a
          href="#work"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-peach"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to home
        </a>

        <header className="mt-6 max-w-3xl">
          <p className="mb-5 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-peach md:text-xs">
            <span aria-hidden="true" className="h-px w-10 bg-peach" />
            {PROJECTS.length} projects
          </p>
          <h1
            id="archive-title"
            className="font-display text-[clamp(2.75rem,8vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]"
          >
            Project archive
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted md:text-lg">
            Everything I have built, each with a live demo, its source code and the technologies used.
          </p>
        </header>

        <ul className="mt-8 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <li key={project.id}>
              <ProjectCard project={project} index={index} highlighted={project.id === focus} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
