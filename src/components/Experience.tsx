import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { experience } from '../data/experience';
import { SectionHeading } from './ui/SectionHeading';
import { Reveal } from './ui/Reveal';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmt = (iso: string) => {
  const [y, m] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
};

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-24 md:py-36">
      <div className="shell">
        <SectionHeading id="experience-title" title="Work" />

        <ol ref={ref} className="relative">
          {/* Track + animated red progress */}
          <li aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-line lg:left-[223px]">
            <motion.span style={{ scaleY: progress }} className="absolute inset-0 origin-top bg-accent" />
          </li>

          {experience.map((job) => (
            <li key={`${job.company}-${job.start}`} className="relative grid gap-6 pl-10 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12 lg:pl-0">
              <span
                aria-hidden="true"
                className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-accent bg-base shadow-[0_0_0_5px_rgba(230,57,70,0.12)] lg:left-[216px]"
              />

              <Reveal className="lg:sticky lg:top-28 lg:self-start">
                <p className="font-mono text-sm text-fg">
                  <time dateTime={job.start}>{fmt(job.start)}</time> –{' '}
                  {job.end ? <time dateTime={job.end}>{fmt(job.end)}</time> : 'Present'}
                </p>
                {!job.end && (
                  <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" /> Current
                  </span>
                )}
              </Reveal>

              <Reveal delay={0.08}>
                <article className="rounded-2xl border border-line bg-card p-6 transition-colors duration-300 hover:border-[#3A3A40] md:p-10 lg:ml-6">
                  <header className="mb-5">
                    <h3 className="t-h3 font-serif font-medium tracking-normal">{job.role}</h3>
                    <p className="mt-2 font-display text-lg font-medium text-accent">
                      {job.company}
                      {job.location && <span className="text-muted"> · {job.location}</span>}
                    </p>
                  </header>
                  <p className="t-lead max-w-3xl text-fg/90">{job.description}</p>

                  <div className="mt-10 grid gap-10 md:grid-cols-2">
                    <div>
                      <h4 className="mb-4 font-sans text-sm font-semibold tracking-normal text-fg">What I do</h4>
                      <ul className="dash-list muted-dots space-y-3 text-[0.95rem] text-muted">
                        {job.responsibilities.map((r) => <li key={r}>{r}</li>)}
                      </ul>
                    </div>
                    {job.highlights && job.highlights.length > 0 && (
                      <div>
                        <h4 className="mb-4 font-sans text-sm font-semibold tracking-normal text-fg">Highlights</h4>
                        <ul className="dash-list space-y-3 text-[0.95rem] text-fg/85">
                          {job.highlights.map((h) => <li key={h}>{h}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>

                  <ul aria-label="Technologies" className="mt-10 flex flex-wrap gap-2 border-t border-line pt-8">
                    {job.technologies.map((t) => <li key={t} className="tag">{t}</li>)}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
