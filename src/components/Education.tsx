import { Award, GraduationCap, Languages } from 'lucide-react';
import { certifications, education, spokenLanguages } from '../data/education';
import { SectionHeading } from './ui/SectionHeading';
import { Reveal } from './ui/Reveal';

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-24 md:py-32">
      <div className="shell">
        <SectionHeading id="education-title" title="Education" />

        <ul className="border-t border-line">
          {education.map((e) => (
            <li key={e.degree}>
              <Reveal className="grid gap-3 border-b border-line py-8 md:grid-cols-[56px_minmax(0,1fr)_auto] md:items-center md:gap-8">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-card text-accent" aria-hidden="true">
                  <GraduationCap size={22} strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-medium tracking-normal md:text-[1.75rem]">{e.degree}</h3>
                  <p className="mt-1 text-muted">{e.institution}</p>
                </div>
                <p className="font-mono text-sm text-fg md:text-right">
                  {e.start && e.end && (
                    <>
                      <time dateTime={e.start}>{e.start}</time> – <time dateTime={e.end}>{e.end}</time>
                    </>
                  )}
                  {e.score && <span className="block text-muted">{e.score}</span>}
                </p>
              </Reveal>
            </li>
          ))}
          {certifications.map((c) => (
            <li key={c.name}>
              <Reveal className="grid gap-3 border-b border-line py-8 md:grid-cols-[56px_minmax(0,1fr)_auto] md:items-center md:gap-8">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-card text-muted" aria-hidden="true">
                  <Award size={22} strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{c.name}</h3>
                  <p className="mt-1 text-muted">{c.issuer}</p>
                </div>
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="link-u font-mono text-sm">View certificate</a>
                ) : (
                  <p className="font-mono text-sm text-muted">Certification</p>
                )}
              </Reveal>
            </li>
          ))}
          <li>
              <Reveal className="grid gap-3 border-b border-line py-8 md:grid-cols-[56px_minmax(0,1fr)_auto] md:items-center md:gap-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-card text-muted" aria-hidden="true">
                <Languages size={22} strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="text-lg font-semibold">Languages</h3>
                <p className="mt-1 text-muted">{spokenLanguages.join(' · ')}</p>
              </div>
            </Reveal>
            </li>
        </ul>
      </div>
    </section>
  );
}
