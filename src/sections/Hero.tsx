import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { EASE_OUT } from '../animations/variants';
import { Container } from '../components/Container';
import { LinkButton } from '../components/Button';
import { Logo } from '../components/Logo';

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
        <motion.div {...rise(0)} className="mb-8 flex items-center gap-4 md:mb-10">
          <Logo decorative className="h-12 md:h-14" />
          <span aria-hidden="true" className="h-px w-10 bg-peach" />
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted md:text-xs">Portfolio</span>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="min-w-0 lg:col-span-8">
            <motion.h1
              {...rise(0.05)}
              className="font-display text-[clamp(2.6rem,14vw,7rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.045em] lg:text-[clamp(5rem,11vw,11rem)]"
            >
              <span className="block">Abdul</span>
              <span className="block">Khaliq</span>
            </motion.h1>

            <motion.p
              {...rise(0.12)}
              className="mt-7 font-display text-[clamp(1rem,3.8vw,1.75rem)] font-bold uppercase tracking-[0.2em] text-teal"
            >
              {PROFILE.role}
            </motion.p>
          </div>

          <div className="min-w-0 lg:col-span-4 lg:pb-3">
            <motion.p {...rise(0.18)} className="max-w-md text-base text-muted md:text-lg">
              {PROFILE.tagline}
            </motion.p>

            <motion.div {...rise(0.24)} className="mt-8 flex flex-wrap items-center gap-3">
              <LinkButton href="#/projects" icon={<ArrowRight size={18} />}>
                View projects
              </LinkButton>
              <LinkButton href="#contact" variant="outline">
                Contact me
              </LinkButton>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
