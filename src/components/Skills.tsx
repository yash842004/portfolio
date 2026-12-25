import { motion } from 'framer-motion';
import { Reveal, staggerChild, staggerParent } from './ui/Reveal';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/';

/** The grid shows the main tools; the full list lives in src/data/skills.ts. */
const SKILLS: { name: string; icon: string }[] = [
  { name: 'Java', icon: 'java/java-plain' },
  { name: 'Spring Boot', icon: 'spring/spring-original' },
  { name: 'Hibernate', icon: 'hibernate/hibernate-plain' },
  { name: 'PostgreSQL', icon: 'postgresql/postgresql-plain' },
  { name: 'Redis', icon: 'redis/redis-plain' },
  { name: 'Angular', icon: 'angular/angular-plain' },
  { name: 'JavaScript', icon: 'javascript/javascript-plain' },
  { name: 'Python', icon: 'python/python-plain' },
  { name: 'Azure', icon: 'azure/azure-plain' },
  { name: 'Kubernetes', icon: 'kubernetes/kubernetes-plain' },
  { name: 'Docker', icon: 'docker/docker-plain' },
  { name: 'JUnit', icon: 'junit/junit-plain' },
  { name: 'Git', icon: 'git/git-plain' },
  { name: 'Postman', icon: 'postman/postman-plain' },
  { name: 'IntelliJ', icon: 'intellij/intellij-plain' },
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="shell">
        <Reveal>
          <h2 id="skills-title" className="h-section text-ink">
            My <b>Skills</b>
          </h2>
        </Reveal>

        <motion.ul
          className="mx-auto mt-10 grid max-w-[1216px] grid-cols-2 gap-6 sm:grid-cols-3 md:mt-14 lg:grid-cols-5 lg:gap-x-[71px] lg:gap-y-10"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        >
          {SKILLS.map((s) => (
            <motion.li
              key={s.name}
              variants={staggerChild}
              className="group flex aspect-square flex-col items-center justify-center gap-5 rounded-[4px] border-2 border-ink bg-white p-4 text-ink transition-colors duration-200 hover:bg-ink hover:text-white sm:gap-7"
            >
              <span
                aria-hidden="true"
                className="mono-icon h-11 w-11 sm:h-12 sm:w-12"
                style={{ ['--icon' as string]: `url(${DEVICON}${s.icon}.svg)` }}
              />
              <span className="text-center text-base font-bold leading-tight sm:text-xl">{s.name}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
