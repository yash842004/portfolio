import { useEffect, useRef, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { Project } from '../data/types';
import { GithubIcon } from './ui/BrandIcons';
import { EASE } from './ui/Reveal';

interface Props {
  project: Project | null;
  onClose: () => void;
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-7">
      <h3 className="mb-3 font-sans text-sm font-semibold tracking-normal text-fg">{title}</h3>
      {children}
    </section>
  );
}

export default function ProjectDetails({ project, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && dialogRef.current) {
        const items = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/75 backdrop-blur-sm md:items-center md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pd-title"
            className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border border-line bg-card md:rounded-2xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-card/95 px-6 py-4 backdrop-blur md:px-10">
              <span className="text-sm text-muted">{project.category}</span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-fg"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="px-6 pb-10 pt-8 md:px-10">
              <h2 id="pd-title" className="font-serif text-4xl font-medium tracking-normal md:text-5xl">{project.title}</h2>
              <p className="t-lead mt-4 text-muted">{project.summary}</p>

              <div className="mt-8 grid gap-0 md:grid-cols-2 md:gap-10">
                <Block title="Why"><p className="text-fg/85">{project.problem}</p></Block>
                <Block title="What I built"><p className="text-fg/85">{project.solution}</p></Block>
              </div>

              <Block title="How it fits together">
                <ol className="space-y-0" aria-label={`${project.title} architecture`}>
                  {project.architecture.map((node, i) => (
                    <li key={node.label} className="relative pl-8">
                      <span aria-hidden="true" className={`absolute left-[5px] top-0 w-px bg-line ${i === project.architecture.length - 1 ? 'h-4' : 'h-full'}`} />
                      <span aria-hidden="true" className={`absolute left-0 top-3 h-[11px] w-[11px] rounded-full border-2 ${i === 0 ? 'border-accent bg-accent' : 'border-accent bg-card'}`} />
                      <div className="pb-4">
                        <div className="inline-flex flex-col rounded-lg border border-line bg-deep-2 px-4 py-2.5">
                          <span className="font-mono text-sm text-fg">{node.label}</span>
                          {node.detail && <span className="text-xs text-muted">{node.detail}</span>}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
                {project.architectureSide && project.architectureSide.length > 0 && (
                  <p className="mt-1 pl-8 font-mono text-xs text-muted">
                    <span className="text-accent" aria-hidden="true">↳ </span>
                    {project.architectureSide.join(' · ')}
                  </p>
                )}
              </Block>

              <Block title="Built with">
                <ul className="flex flex-wrap gap-2">
                  {project.technologies.map((t) => <li key={t} className="tag">{t}</li>)}
                </ul>
              </Block>

              <Block title="What it does">
                <ul className="dash-list grid gap-3 text-fg/85 sm:grid-cols-2">
                  {project.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </Block>

              {project.challenges && project.challenges.length > 0 && (
                <Block title="What was hard">
                  <ul className="space-y-5">
                    {project.challenges.map((c) => (
                      <li key={c.challenge} className="rounded-lg border border-line bg-deep-2 p-4">
                        <p className="font-medium text-fg">{c.challenge}</p>
                        <p className="mt-2 text-muted"><span className="text-accent">→ </span>{c.solution}</p>
                      </li>
                    ))}
                  </ul>
                </Block>
              )}

              {project.contribution && (
                <Block title="My part"><p className="text-fg/85">{project.contribution}</p></Block>
              )}

              {(project.links?.github || project.links?.demo) && (
                <div className="flex flex-wrap gap-3 border-t border-line pt-7">
                  {project.links.github && (
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                      <GithubIcon size={18} /> Source code<span className="sr-only"> (opens in new tab)</span>
                    </a>
                  )}
                  {project.links.demo && (
                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="btn btn-red">
                      Live demo <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (opens in new tab)</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
