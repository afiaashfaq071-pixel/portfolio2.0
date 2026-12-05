import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { SKILLS, SKILL_GROUPS, type Skill } from '../data/skills';
import { projectsUsingSkill } from '../data/projects';
import { Reveal } from '../animations/Reveal';
import { EASE_OUT } from '../animations/variants';
import { projectHref } from '../lib/route';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { cn } from '../lib/cn';

/** What a skill is and, worked out from the project data, which projects show it. */
function SkillDetail({ skill, compact = false }: { skill: Skill; compact?: boolean }) {
  const projects = projectsUsingSkill(skill.id);

  return (
    <div>
      <p className={compact ? 'text-base text-muted' : 'text-lg text-muted md:text-xl'}>{skill.blurb}</p>

      {projects.length > 0 && (
        <div className="mt-6">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-fg/60">Appears in</p>
          <ul className="flex flex-wrap gap-2">
            {projects.map((project) => (
              <li key={project.id}>
                <a
                  href={projectHref(project.id)}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-teal/60 px-4 py-2 font-mono text-xs text-mint transition-colors hover:bg-teal hover:text-bg"
                >
                  {project.name}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/**
 * An index of skills with no bars or percentages. Hover (or tap) a skill to read what it is
 * and which projects it appears in.
 */
export function Skills() {
  const [activeId, setActiveId] = useState<string>(SKILLS[0].id);
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const active = SKILLS.find((skill) => skill.id === activeId) ?? SKILLS[0];
  const activeGroup = SKILL_GROUPS.find((group) => group.id === active.group);

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 md:py-32">
      <Container>
        <SectionHeading
          id="skills-title"
          eyebrow="02 — Skills"
          title="What I build with."
          description="The technologies I work with, and where each one shows up in my projects."
        />

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {SKILL_GROUPS.map((group, groupIndex) => (
              <Reveal key={group.id} className={groupIndex > 0 ? 'mt-12' : ''}>
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-teal">{group.label}</p>
                <ul className="border-t border-line">
                  {SKILLS.filter((skill) => skill.group === group.id).map((skill) => {
                    const isActive = skill.id === activeId;
                    const number = String(SKILLS.indexOf(skill) + 1).padStart(2, '0');

                    return (
                      <li key={skill.id} className="border-b border-line">
                        <button
                          type="button"
                          aria-expanded={isActive}
                          onClick={() => setActiveId(skill.id)}
                          onMouseEnter={() => isDesktop && setActiveId(skill.id)}
                          onFocus={() => isDesktop && setActiveId(skill.id)}
                          className={cn(
                            'flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-200 md:py-5',
                            isActive ? 'text-fg' : 'text-fg/45 hover:text-fg/85',
                          )}
                        >
                          <span className="flex items-baseline gap-4 md:gap-6">
                            <span className="font-mono text-xs text-teal">{number}</span>
                            <span className="font-display text-[clamp(1.6rem,4.4vw,3rem)] font-extrabold leading-none tracking-[-0.03em]">
                              {skill.name}
                            </span>
                          </span>
                          <Plus
                            size={22}
                            aria-hidden="true"
                            className={cn(
                              'shrink-0 transition-transform duration-300 lg:hidden',
                              isActive && 'rotate-45 text-mint',
                            )}
                          />
                        </button>

                        {!isDesktop && (
                          <AnimatePresence initial={false}>
                            {isActive && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25, ease: EASE_OUT }}
                                className="overflow-hidden"
                              >
                                <div className="pb-6 pl-9">
                                  <SkillDetail skill={skill} compact />
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            ))}
          </div>

          {/* Desktop detail panel */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 rounded-3xl border border-line bg-surface p-8 xl:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">{activeGroup?.label}</p>
              <p className="mt-4 font-display text-[clamp(2.25rem,3.8vw,3.5rem)] font-extrabold leading-[0.98] tracking-[-0.035em]">
                {active.name}
              </p>
              <div className="mt-6" aria-live="polite">
                <SkillDetail skill={active} />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
