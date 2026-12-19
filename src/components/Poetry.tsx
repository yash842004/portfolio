import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { poems } from '../data/poems';
import { EASE, Reveal } from './ui/Reveal';
import { OrigamiCrane } from './fx/LineArt';

export default function Poetry() {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-20">
      <Reveal>
        <div className="lg:sticky lg:top-28">
          <h3 className="mb-6 font-sans text-base font-semibold tracking-normal text-fg">Poetry</h3>
          <Quote size={28} aria-hidden="true" className="mb-5 text-accent" />
          <p className="font-serif text-[clamp(1.6rem,1.6vw+1.1rem,2.4rem)] font-medium italic leading-[1.25] text-fg">
            Not everything can be expressed through code. Some thoughts are better written, some emotions are better
            expressed through words.
          </p>
          <OrigamiCrane className="mt-12 hidden h-36 w-52 sm:block" />
        </div>
      </Reveal>

      <ul className="space-y-6">
        {poems.map((poem, i) => (
          <motion.li
            key={poem.title + i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
          >
            <article
              className={`relative rounded-2xl border bg-black/30 p-7 md:p-10 ${
                poem.placeholder ? 'border-dashed border-wine/60' : 'border-wine/30'
              }`}
              aria-labelledby={`poem-${i}`}
            >
              <span aria-hidden="true" className="absolute left-0 top-10 h-12 w-[2px] bg-accent" />
              <header className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                <h3 id={`poem-${i}`} className="font-serif text-3xl font-medium tracking-normal text-fg">{poem.title}</h3>
                {poem.placeholder && (
                  <span className="rounded-full border border-accent/40 px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-accent">
                    Placeholder
                  </span>
                )}
              </header>
              <div className="font-serif text-xl leading-[1.7] text-fg/85">
                {poem.lines.map((line, li) =>
                  line === '' ? <div key={li} className="h-5" aria-hidden="true" /> : <p key={li}>{line}</p>,
                )}
              </div>
              {(poem.date || (poem.category && !poem.placeholder)) && (
                <footer className="mt-7 flex gap-4 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  {poem.date && <span>{poem.date}</span>}
                  {poem.category && !poem.placeholder && <span className="text-accent">{poem.category}</span>}
                </footer>
              )}
            </article>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
