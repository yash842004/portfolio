import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import type { Project } from '../data/types';
import { SectionHeading } from './ui/SectionHeading';
import { EASE } from './ui/Reveal';
import { GithubIcon } from './ui/BrandIcons';
import ProjectDetails from './ProjectDetails';

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (btn: HTMLButtonElement) => void }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay: index * 0.08 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition-[border-color,box-shadow,transform] duration-500 hover:border-accent/50 hover:shadow-[0_30px_80px_-40px_rgba(230,57,70,0.45)] motion-safe:hover:-translate-y-1"
      aria-labelledby={`pc-${project.slug}`}
    >
      {/* Visual header: number + architecture strip (no fake screenshots) */}
      <div className="relative overflow-hidden border-b border-line bg-base-2 px-6 pb-6 pt-7">
        <div aria-hidden="true" className="tech-grid absolute inset-0 opacity-70" />
        <div aria-hidden="true" className="red-glow absolute -right-24 -top-24 h-64 w-64 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        <div className="relative flex items-start justify-between">
          <span className="text-xs text-muted">{project.category}</span>
        </div>
        <ol aria-label="Architecture" className="relative mt-6 flex flex-wrap items-center gap-x-1.5 gap-y-2 font-mono text-[0.68rem] text-muted">
          {project.architecture.map((node, i) => (
            <li key={node.label} className="flex items-center gap-1.5">
              <span className="rounded border border-line bg-base/80 px-2 py-1 transition-colors duration-300 group-hover:border-[#3A3A40]">
                {node.label}
              </span>
              {i < project.architecture.length - 1 && <span aria-hidden="true" className="text-accent">→</span>}
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 id={`pc-${project.slug}`} className="font-serif text-[1.75rem] font-medium tracking-normal">{project.title}</h3>
        <p className="mt-3 text-[0.95rem] text-muted">{project.summary}</p>
        <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((t) => <li key={t} className="tag">{t}</li>)}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-8">
          <button
            type="button"
            onClick={(e) => onOpen(e.currentTarget)}
            className="group/btn inline-flex min-h-11 items-center gap-2 font-semibold text-fg"
            aria-haspopup="dialog"
          >
            <span className="link-u">Read more</span>
            <ArrowUpRight size={18} aria-hidden="true" className="text-accent transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
          </button>
          {project.links?.github && (
            <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-fg">
              <GithubIcon size={16} /> Source<span className="sr-only"> (opens in new tab)</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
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
    <section id="projects" aria-labelledby="projects-title" className="relative border-y border-line/70 bg-base-2 py-24 md:py-36">
      <div className="shell">
        <SectionHeading
          id="projects-title"
          title="Projects"
          intro="A few things I've built, mostly backend. Click one for the details: what it does, how it's put together."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              index={i}
              onOpen={(btn) => {
                returnFocus.current = btn;
                setOpenSlug(p.slug);
              }}
            />
          ))}
        </div>
        <p className="mt-12 text-center">
          <a href="https://github.com/yash842004" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold">
            <span className="link-u">More on GitHub</span>
            <ArrowUpRight size={18} className="text-accent" aria-hidden="true" />
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </p>
      </div>

      <ProjectDetails
        project={current}
        onClose={close}
      />
    </section>
  );
}
