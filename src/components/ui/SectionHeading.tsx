import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  className?: string;
}

/** Plain serif heading with an optional short intro. */
export function SectionHeading({ title, intro, id, className = '' }: SectionHeadingProps) {
  return (
    <header className={`mb-10 max-w-4xl md:mb-14 ${className}`}>
      <Reveal>
        <h2 id={id} className="poster t-poster text-fg">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.08}>
          <p className="t-lead mt-4 text-muted">{intro}</p>
        </Reveal>
      )}
    </header>
  );
}
