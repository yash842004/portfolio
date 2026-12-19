import { ArrowUp } from 'lucide-react';
import { socialLinks } from '../data/socialLinks';
import { SocialIcon } from './ui/BrandIcons';
import { Logo } from './ui/Logo';
import FooterCat from './fx/FooterCat';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'beyond', label: 'Outside work' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-line">
      <FooterCat />
      {/* Subtle animated accent line */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px overflow-hidden">
        <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-accent to-transparent motion-safe:animate-[sweep_7s_ease-in-out_infinite]" />
      </div>
      <div className="shell py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a href="#home" aria-label="Yash Bhimani, home" className="inline-flex min-h-11 items-center">
              <Logo />
            </a>
            <p className="mt-4 font-serif text-lg italic text-muted">Made in Morbi, Gujarat.</p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-1 sm:grid-cols-3">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-fg">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col-reverse items-start gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">© {year} Yash Bhimani</p>
          <div className="flex items-center gap-2">
            <ul className="flex gap-1" aria-label="Profiles">
              {socialLinks.map((s) => (
                <li key={s.kind}>
                  <a
                    href={s.href}
                    {...(s.kind !== 'email' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    aria-label={s.kind === 'email' ? 'Email' : `${s.label} (opens in new tab)`}
                    className="grid h-11 w-11 place-items-center rounded-lg text-muted transition-colors hover:bg-card hover:text-accent"
                  >
                    <SocialIcon kind={s.kind} />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#home"
              aria-label="Back to top"
              className="ml-2 grid h-11 w-11 place-items-center rounded-lg border border-line text-muted transition-[color,border-color,transform] hover:-translate-y-0.5 hover:border-accent hover:text-fg"
            >
              <ArrowUp size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
