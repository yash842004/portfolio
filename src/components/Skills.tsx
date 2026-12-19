import { useState } from 'react';
import { motion } from 'framer-motion';
import { Braces } from 'lucide-react';
import { levelLabels, skillCategories } from '../data/skills';
import type { Skill, SkillLevel } from '../data/types';
import { SectionHeading } from './ui/SectionHeading';
import { Reveal, staggerChild, staggerParent } from './ui/Reveal';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/';

const levelDot: Record<SkillLevel, string> = {
  professional: 'bg-accent',
  working: 'bg-fg/70',
  exposure: 'border border-muted bg-transparent',
};

function SkillIcon({ skill }: { skill: Skill }) {
  const [failed, setFailed] = useState(false);
  if (!skill.icon || failed) {
    return (
      <span className="grid h-7 w-7 place-items-center rounded-md bg-accent/10 text-accent" aria-hidden="true">
        <Braces size={15} />
      </span>
    );
  }
  return (
    <img
      src={`${DEVICON}${skill.icon}.svg`}
      alt=""
      width={28}
      height={28}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-7 w-7 ${skill.invertIcon ? 'icon-invert' : ''}`}
    />
  );
}

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative border-y border-line/70 bg-base-2 py-24 md:py-36">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="skills-title"
            title={<>What I <em>work</em> with</>}
            intro="Grouped roughly. The dot next to each one is an honest guess at how well I know it."
            className="md:mb-14"
          />
          <Reveal className="mb-10 md:mb-14">
            <ul aria-label="Experience levels" className="flex flex-col gap-2.5 text-sm text-muted">
              {(Object.keys(levelLabels) as SkillLevel[]).map((lvl) => (
                <li key={lvl} className="flex items-center gap-3">
                  <span aria-hidden="true" className={`h-2 w-2 rounded-full ${levelDot[lvl]}`} />
                  {levelLabels[lvl]}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="grid gap-x-10 gap-y-14 lg:grid-cols-2">
          {skillCategories.map((cat) => (
            <section key={cat.id} aria-labelledby={`sk-${cat.id}`}>
              <Reveal>
                <h3 id={`sk-${cat.id}`} className="mb-4 font-sans text-base font-semibold tracking-normal text-fg">
                  {cat.title}
                </h3>
              </Reveal>
              <motion.ul
                className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3"
                variants={staggerParent}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              >
                {cat.skills.map((skill) => (
                  <motion.li
                    key={skill.name}
                    variants={staggerChild}
                    className="group relative flex min-h-[76px] items-center gap-3 bg-card px-3.5 py-4 sm:px-4 transition-colors duration-300 hover:bg-elevated"
                  >
                    <span className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110">
                      <SkillIcon skill={skill} />
                    </span>
                    <span className="pr-3 text-[0.9rem] font-medium leading-snug text-fg">{skill.name}</span>
                    <span
                      aria-hidden="true"
                      title={levelLabels[skill.level]}
                      className={`absolute right-3 top-3 h-1.5 w-1.5 rounded-full ${levelDot[skill.level]}`}
                    />
                    <span className="sr-only">, {levelLabels[skill.level]}</span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </motion.li>
                ))}
                {/* Fill empty grid cells so the hairline grid stays clean */}
                {Array.from({ length: cat.skills.length % 2 }).map((_, i) => (
                  <li key={`m${i}`} aria-hidden="true" className="bg-card sm:hidden" />
                ))}
                {Array.from({ length: (3 - (cat.skills.length % 3)) % 3 }).map((_, i) => (
                  <li key={`f${i}`} aria-hidden="true" className="hidden bg-card sm:block" />
                ))}
              </motion.ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
