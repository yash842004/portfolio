import { Briefcase, GraduationCap } from 'lucide-react';
import type { ReactNode } from 'react';
import { experience } from '../data/experience';
import { education } from '../data/education';
import { Reveal } from './ui/Reveal';

function formatMonth(iso: string) {
  const [y, m] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1).toLocaleString('en-US', { month: 'short', year: 'numeric' });
}

interface CardProps {
  icon: ReactNode;
  title: string;
  dates: string;
  children: ReactNode;
}

function Card({ icon, title, dates, children }: CardProps) {
  return (
    <article className="rounded-[10px] border border-white/35 p-5 transition-colors duration-200 hover:border-transparent hover:bg-ink-2 sm:p-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex items-center gap-4 sm:gap-7">
          <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-ink">
            {icon}
          </span>
          <h3 className="text-xl font-semibold tracking-[-0.01em] text-white sm:text-2xl">{title}</h3>
        </div>
        <p className="shrink-0 text-sm font-semibold text-muted sm:text-base">{dates}</p>
      </header>
      <div className="mt-5 text-[0.95rem] leading-[1.65] text-muted sm:mt-7 sm:text-base">{children}</div>
    </article>
  );
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section bg-ink text-white">
      <div className="shell">
        <Reveal>
          <h2 id="experience-title" className="h-section">
            My <b>Experience</b>
          </h2>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-[1168px] gap-8 md:mt-14">
          {experience.map((job) => (
            <Reveal key={job.company}>
              <Card
                icon={<Briefcase size={16} />}
                title={`${job.role} at ${job.company}`}
                dates={`${formatMonth(job.start)} – ${job.end ? formatMonth(job.end) : 'Present'}`}
              >
                <p>{job.description}</p>
                {job.highlights?.length ? (
                  <ul className="dash-list mt-4 space-y-2">
                    {job.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                ) : null}
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {job.technologies.map((t) => <li key={t} className="tag">{t}</li>)}
                </ul>
              </Card>
            </Reveal>
          ))}

          {education.map((ed) => (
            <Reveal key={ed.degree}>
              <Card
                icon={<GraduationCap size={17} />}
                title={`${ed.degree}, ${ed.institution.split(',')[0]}`}
                dates={[ed.start, ed.end].filter(Boolean).join(' – ')}
              >
                <p>
                  {ed.institution}
                  {ed.score ? ` · ${ed.score}` : ''}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
