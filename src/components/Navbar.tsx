import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { resumeUrl } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { useScrolled } from '../hooks/useScrolled';
import { Logo } from './ui/Logo';

const LINKS = [
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact Me' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(8);
  const active = useActiveSection(['top', ...LINKS.map((l) => l.id)]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${
        scrolled || open ? 'shadow-[0_1px_0_#E3E9F3]' : ''
      }`}
    >
      <nav aria-label="Main" className="shell flex h-[72px] items-center justify-between lg:h-[104px]">
        <a href="#top" aria-label="Back to top" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className={`relative text-[1.0625rem] font-semibold tracking-[-0.02em] text-ink after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:bg-ink after:transition-[width] after:duration-300 hover:after:w-full ${
                  active === l.id ? 'after:w-full' : 'after:w-0'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href={resumeUrl} download className="btn-ink hidden lg:inline-flex">
          Resume <Download size={20} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-[4px] border-2 border-ink text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#E3E9F3] bg-white lg:hidden"
          >
            <ul className="shell flex flex-col py-3">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-lg font-semibold text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pb-3 pt-2">
                <a href={resumeUrl} download className="btn-ink w-full">
                  Resume <Download size={20} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
