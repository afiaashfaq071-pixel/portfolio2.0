import { ABOUT_FACTS, ABOUT_PARAGRAPHS } from '../data/profile';
import { Reveal } from '../animations/Reveal';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';

export function About() {
  const [lead, ...rest] = ABOUT_PARAGRAPHS;

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 md:py-32">
      <Container>
        <SectionHeading id="about-title" eyebrow="05 — About" title="Frontend developer, building in public." accent="building in public" />

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-16">
          <Reveal className="space-y-6 lg:col-span-7">
            <p className="font-display text-[clamp(1.35rem,2.8vw,2rem)] font-semibold leading-[1.3] tracking-[-0.015em]">
              {lead}
            </p>
            {rest.map((paragraph) => (
              <p key={paragraph} className="max-w-2xl text-base text-muted md:text-lg">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <dl className="rounded-2xl border border-line bg-surface p-6 md:p-8">
              {ABOUT_FACTS.map((fact) => (
                <div key={fact.label} className="border-b border-line py-4 first:pt-0 last:border-b-0 last:pb-0">
                  <dt className="mb-1 font-mono text-[11px] uppercase tracking-[0.25em] text-peach">{fact.label}</dt>
                  <dd className="text-base md:text-lg">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
