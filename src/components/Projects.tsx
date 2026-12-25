import { useCallback, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, SquareArrowOutUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import type { Project } from '../data/types';
import ProjectDetails from './ProjectDetails';
import { Reveal } from './ui/Reveal';

/** Stand-in for a screenshot: the project's request flow, drawn as a small diagram. */
function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className="relative overflow-hidden rounded-[12px] bg-white p-6 text-ink sm:p-8">
      <div aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-soft" />
      <div className="relative flex items-center justify-between">
        <span className="rounded-[4px] bg-ink px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-white">
          {project.category}
        </span>
        <span className="text-xs font-semibold text-body">Request flow</span>
      </div>
      <ol className="relative mx-auto mt-6 max-w-[320px] space-y-0" aria-label={`${project.title} request flow`}>
        {project.architecture.map((node, i) => (
          <li key={node.label}>
            <div className="rounded-[6px] border-2 border-ink bg-white px-4 py-2.5 text-center">
              <p className="text-sm font-bold leading-tight">{node.label}</p>
              {node.detail && <p className="mt-0.5 text-xs text-body">{node.detail}</p>}
            </div>
            {i < project.architecture.length - 1 && (
              <ArrowDown size={16} className="mx-auto my-1 text-ink" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Projects() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const returnFocus = useRef<HTMLButtonElement | null>(null);
  const current = projects.find((p) => p.slug === openSlug) ?? null;
  const close = useCallback(() => {
    setOpenSlug(null);
    returnFocus.current?.focus();
  }, []);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section bg-ink text-white">
      <div className="shell">
        <Reveal>
          <h2 id="projects-title" className="h-section">
            My <b>Projects</b>
          </h2>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-[1216px] gap-16 md:mt-16 lg:gap-24">
          {projects.map((p, i) => {
            const flip = i % 2 === 1;
            const link = p.links?.github || p.links?.demo;
            return (
              <Reveal key={p.slug}>
                <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
                  <div className={`w-full lg:max-w-[530px] ${flip ? 'lg:order-2 lg:justify-self-end' : ''}`}>
                    <ProjectVisual project={p} />
                  </div>
                  <div className={flip ? 'lg:order-1' : ''}>
                    <p className="text-[2.5rem] font-extrabold leading-none sm:text-5xl">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="mt-6 text-2xl font-bold sm:mt-7 sm:text-[2rem] sm:leading-[1.25]">{p.title}</h3>
                    <p className="mt-5 max-w-[36rem] text-base leading-[1.65] text-muted sm:mt-7">{p.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                      {p.technologies.map((t) => <li key={t} className="tag">{t}</li>)}
                    </ul>
                    <div className="mt-6 flex flex-wrap items-center gap-5 sm:mt-7">
                      <button
                        type="button"
                        onClick={(e) => {
                          returnFocus.current = e.currentTarget;
                          setOpenSlug(p.slug);
                        }}
                        className="inline-flex min-h-11 items-center gap-2 font-semibold text-white underline-offset-4 hover:underline"
                      >
                        Read more <SquareArrowOutUpRight size={18} aria-hidden="true" />
                      </button>
                      {link && (
                        <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-semibold text-accent">
                          Source <ArrowUpRight size={18} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectDetails project={current} onClose={close} />
    </section>
  );
}
