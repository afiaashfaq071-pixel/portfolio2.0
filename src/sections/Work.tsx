import { ArrowRight } from 'lucide-react';
import { Reveal } from '../animations/Reveal';
import { Container } from '../components/Container';

/**
 * The home page never lists projects. It shows one entrance, an arched doorway whose two
 * leaves part slightly on hover or focus, and a single link into the project archive.
 * The link is stretched over the whole panel, so the entire entrance is clickable or tappable.
 */
export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative py-24 md:py-32">
      <Container>
        <Reveal>
          <div className="group relative overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 focus-within:border-peach hover:border-peach">
            <div className="grid items-center gap-12 p-6 sm:p-10 lg:grid-cols-12 lg:gap-16 lg:p-16">
              <div className="min-w-0 lg:col-span-7">
                <p className="mb-5 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-peach md:text-xs">
                  <span aria-hidden="true" className="h-px w-10 bg-peach" />
                  01 — Selected work
                </p>
                <h2
                  id="work-title"
                  className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold leading-[1] tracking-[-0.035em]"
                >
                  A Collection of Things I&rsquo;ve <span className="text-peach">Built.</span>
                </h2>
                <p className="mt-5 max-w-md text-base text-muted md:text-lg">
                  Explore a collection of websites and applications I&rsquo;ve designed and developed.
                </p>

                <a
                  href="#/projects"
                  className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-teal px-5 py-3.5 font-display text-[13px] font-bold uppercase tracking-[0.08em] text-bg sm:px-7 sm:text-sm sm:tracking-[0.12em] transition-colors duration-200 after:absolute after:inset-0 after:content-[''] group-hover:bg-peach"
                >
                  Enter project archive
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1 group-focus-within:translate-x-1"
                  />
                </a>
              </div>

              {/* The doorway. Decorative only. */}
              <div aria-hidden="true" className="mx-auto w-full max-w-[14rem] sm:max-w-[16rem] lg:col-span-5 lg:max-w-[18rem]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border-2 border-peach/70 bg-peach/20">
                  {(['left', 'right'] as const).map((side) => (
                    <div
                      key={side}
                      className={
                        side === 'left'
                          ? 'absolute inset-y-0 left-0 w-1/2 border-r border-fg/20 bg-bg-2 transition-transform duration-500 ease-out group-hover:-translate-x-[24%] group-focus-within:-translate-x-[24%]'
                          : 'absolute inset-y-0 right-0 w-1/2 border-l border-fg/20 bg-bg-2 transition-transform duration-500 ease-out group-hover:translate-x-[24%] group-focus-within:translate-x-[24%]'
                      }
                    >
                      <div className="absolute inset-x-5 bottom-6 top-[22%] border border-fg/10" />
                      <span
                        className={
                          side === 'left'
                            ? 'absolute right-3 top-1/2 size-1.5 rounded-full bg-peach'
                            : 'absolute left-3 top-1/2 size-1.5 rounded-full bg-peach'
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
