import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useActiveSection } from '../hooks/useActiveSection';
import { useScrolled } from '../hooks/useScrolled';
import { resumeUrl } from '../data/profile';
import { Logo } from './ui/Logo';
import { EASE } from './ui/Reveal';

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'beyond', label: 'Outside work' },
];
const SPY_IDS = [...NAV.map((n) => n.id), 'approach', 'education', 'contact'];
/** Sections without their own nav link highlight the nearest one. */
const ALIAS: Record<string, string> = { approach: 'projects', education: 'beyond' };

export default function Navbar() {
  const spied = useActiveSection(SPY_IDS);
  const active = ALIAS[spied] ?? spied;
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Mobile menu: lock scroll, close on Esc, keep focus inside, close when resized to desktop
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === 'Tab' && panelRef.current) {
        const items = [toggleRef.current, ...Array.from(panelRef.current.querySelectorAll<HTMLElement>('a'))].filter(
          (el): el is HTMLElement => !!el,
        );
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Blur layer, visible after scrolling */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 border-b border-line bg-base/75 backdrop-blur-xl backdrop-saturate-150 transition-opacity duration-300 ${
          scrolled || open ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <nav aria-label="Primary" className="shell relative flex h-[72px] items-center gap-6">
        <a href="#home" className="relative z-10 mr-auto flex min-h-11 items-center" aria-label="Yash Bhimani, home">
          <Logo />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1.5 lg:flex">
          {NAV.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative isolate flex min-h-10 items-center rounded-full border px-4 text-[0.85rem] font-medium transition-colors ${
                    isActive ? 'border-transparent text-[#0B0B0D]' : 'border-line text-muted hover:border-[#45454C] hover:text-fg'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-fg"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <a href="#contact" className="btn btn-glow hidden min-h-11 px-6 lg:inline-flex">
          Contact me
        </a>

        {/* Mobile toggle */}
        <button
          ref={toggleRef}
          type="button"
          className="relative z-10 grid h-11 w-11 place-items-center rounded-lg text-fg lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            className="fixed inset-0 top-[72px] flex flex-col justify-between overflow-y-auto bg-base px-5 pb-10 pt-6 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="flex flex-col">
              {[...NAV, { id: 'contact', label: 'Contact' }].map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE, delay: 0.04 * i + 0.05 }}
                  className="border-b border-line"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-16 items-center justify-between font-display text-[1.9rem] font-semibold tracking-tight ${
                      active === item.id ? 'text-fg' : 'text-muted'
                    }`}
                  >
                    {item.label}
                    {active === item.id && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={resumeUrl} download="Yash_Bhimani_Resume.pdf" onClick={() => setOpen(false)} className="btn btn-line mt-8 self-start">
              Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
