import { SectionHeading } from './ui/SectionHeading';
import { Reveal } from './ui/Reveal';
import { profile } from '../data/profile';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 md:py-32">
      <div className="shell">
        <SectionHeading id="about-title" title={<>A bit <em>about</em> me</>} />
      </div>
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-20">
        <div className="pt-4">
          <Reveal delay={0.1}>
            <aside aria-labelledby="now-title" className="relative max-w-md rounded-2xl border border-line bg-card p-6">
              <span aria-hidden="true" className="hand absolute -top-5 right-5 rotate-[-4deg] text-2xl text-accent">right now</span>
              <h3 id="now-title" className="sr-only">Now</h3>
              <dl className="divide-y divide-line">
                {profile.now.map((row) => (
                  <div key={row.label} className="grid grid-cols-[6.5rem_1fr] gap-3 py-2.5 text-[0.9rem]">
                    <dt className="text-muted">{row.label}</dt>
                    <dd className="text-fg/90">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-muted">Last updated {profile.nowUpdated}</p>
            </aside>
          </Reveal>
        </div>

        <div className="max-w-2xl space-y-5 text-[1.05rem] leading-[1.8] text-fg/80">
          <Reveal>
            <p>
              I finished my B.Tech in Software Engineering at Marwadi University, Rajkot, in 2026, and joined TrackWizz that
              June as an Associate Software Engineer.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p>
              Most of my time goes into Java 17 and Spring Boot: REST APIs for CKYC workflows, integrations like Aadhaar Fetch
              and CKYC 2.0, and the SQL and JPA work underneath them. A good part of the job is debugging: token expiry and
              refresh problems, certificate and mTLS issues, and things that only show up once more than one pod is running.
              I like that kind of problem. There's always a real cause somewhere, you just have to be patient enough to find it.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              I'm most at home on the backend, but I've built a full-stack project with Angular too, and I'm interested in how
              bigger systems are put together: architecture, database design, and what makes an application easy to keep
              running.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-muted">
              Away from the screen I write poetry and spend time noticing animals and the outdoors. There's a little of both{' '}
              <a href="#beyond" className="link-u text-fg">further down</a>.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
