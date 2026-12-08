import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { EASE_OUT } from '../animations/variants';
import { Container } from '../components/Container';
import { LinkButton } from '../components/Button';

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
      className="relative flex items-center overflow-hidden pb-12 pt-10 md:pb-14 md:pt-14 lg:min-h-[min(calc(100dvh-4rem),52rem)] lg:py-14"
    >
      {/* Large AK watermark: decorative, low contrast, always behind the copy. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none lg:hidden">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.2 }}
          className="absolute -right-[6vw] bottom-[-3vw] block font-display text-[min(72vw,24rem)] font-extrabold leading-[0.8] tracking-[-0.06em] text-fg/[0.045] md:text-[min(60vw,30rem)] lg:right-[2vw] lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:text-[min(36vw,38rem)] lg:leading-none"
        >
          AK
        </motion.span>
      </div>

      {/* Desktop only: back-facing portrait with teal lighting and a diagonal peach beam.
          The beam and teal glow are part of the image, which is feathered into the dark page. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden select-none lg:block">
        <div className="hero-glow absolute inset-0" />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.15 }}
          className="hero-visual-mask absolute inset-y-0 right-0 w-[min(52vw,60rem)]"
        >
          <img
            src="/hero/desktop-visual.webp"
            alt=""
            width={972}
            height={941}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-[50%_0%]"
          />
        </motion.div>
      </div>

      <Container className="relative">
        <div className="min-w-0 max-w-2xl">
          <motion.p
            {...rise(0)}
            className="flex items-center gap-4 font-mono text-xs font-medium uppercase tracking-[0.35em] text-peach md:text-sm lg:hidden"
          >
            Hello, I am
            <span aria-hidden="true" className="h-px w-12 bg-peach/70 md:w-24" />
          </motion.p>

          <motion.h1
            {...rise(0.06)}
            className="mt-4 font-display text-[clamp(2.6rem,14vw,5.5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] md:text-[clamp(4.5rem,11vw,6.5rem)] lg:mt-0 lg:text-[clamp(5rem,10vw,10rem)]"
          >
            <span className="block">Abdul</span>
            <span className="block lg:text-peach">Khaliq</span>
          </motion.h1>

          <motion.p
            {...rise(0.12)}
            className="mt-5 font-display text-[clamp(0.95rem,3.4vw,1.5rem)] font-bold uppercase tracking-[0.28em] text-teal lg:flex lg:items-center lg:gap-5"
          >
            {PROFILE.role}
            <span aria-hidden="true" className="hidden h-px w-24 bg-peach/80 lg:block" />
          </motion.p>

          <motion.p {...rise(0.18)} className="mt-6 max-w-md text-base text-fg/80 md:text-lg lg:max-w-lg lg:text-xl lg:text-fg">
            {PROFILE.tagline.split(PROFILE.taglineHighlight).map((part, i, all) => (
              <span key={i}>
                {part}
                {i < all.length - 1 && <span className="text-peach lg:text-fg">{PROFILE.taglineHighlight}</span>}
              </span>
            ))}
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <LinkButton href="#/projects" icon={<ArrowRight size={18} />} className="w-full max-w-[18rem] sm:w-auto">
              View Projects
            </LinkButton>
            <LinkButton href="#contact" variant="outline" className="w-full max-w-[18rem] sm:w-auto">
              Contact Me
            </LinkButton>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
