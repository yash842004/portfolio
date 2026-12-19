import { useState, type FormEvent } from 'react';
import { ArrowUpRight, FileText, Send } from 'lucide-react';
import { profile, resumeUrl } from '../data/profile';
import { socialLinks } from '../data/socialLinks';
import { SocialIcon } from './ui/BrandIcons';
import { Reveal } from './ui/Reveal';

type Field = 'name' | 'email' | 'subject' | 'message';
type Values = Record<Field, string>;
type Status = { kind: 'idle' | 'sending' | 'success' | 'error'; message?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY: Values = { name: '', email: '', subject: '', message: '' };

function validate(v: Values): Partial<Record<Field, string>> {
  const e: Partial<Record<Field, string>> = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email, e.g. name@example.com.';
  if (!v.subject.trim()) e.subject = 'Please add a subject.';
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
  return e;
}

const LABELS: Record<Field, string> = { name: 'Name', email: 'Email', subject: 'Subject', message: 'Message' };

export default function Contact() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const endpoint = profile.formEndpoint.trim();

  const update = (field: Field, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: validate({ ...values, [field]: value })[field] }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstBad = (Object.keys(LABELS) as Field[]).find((f) => found[f]);
    if (firstBad) {
      document.getElementById(`cf-${firstBad}`)?.focus();
      return;
    }

    if (!endpoint) {
      // mailto fallback: opens the visitor's email app with everything filled in
      const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`;
      setStatus({ kind: 'success', message: 'Your email app should open with the message ready to send.' });
      return;
    }

    setStatus({ kind: 'sending' });
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error();
      setValues(EMPTY);
      setStatus({ kind: 'success', message: "Thanks! Your message has been sent. I'll get back to you soon." });
    } catch {
      setStatus({ kind: 'error', message: `Something went wrong. Please email me directly at ${profile.email}.` });
    }
  }

  const inputCls = (f: Field) =>
    `w-full rounded-lg border bg-base px-4 py-3 text-base text-fg outline-none transition-[border-color,box-shadow] placeholder:text-muted/60 focus:border-accent focus:shadow-[0_0_0_4px_rgba(230,57,70,0.15)] ${
      errors[f] ? 'border-[#F87171]' : 'border-[#34343A] hover:border-[#45454C]'
    }`;

  const field = (f: Field, type = 'text', multiline = false) => (
    <div className="grid gap-2">
      <label htmlFor={`cf-${f}`} className="text-sm font-medium text-muted">{LABELS[f]}</label>
      {multiline ? (
        <textarea
          id={`cf-${f}`} name={f} rows={6} value={values[f]} maxLength={3000}
          onChange={(e) => update(f, e.target.value)}
          aria-invalid={!!errors[f]} aria-describedby={errors[f] ? `cf-${f}-err` : undefined}
          className={`${inputCls(f)} min-h-40 resize-y`}
        />
      ) : (
        <input
          id={`cf-${f}`} name={f} type={type} value={values[f]} maxLength={f === 'message' ? 3000 : 120}
          autoComplete={f === 'name' ? 'name' : f === 'email' ? 'email' : 'off'}
          onChange={(e) => update(f, e.target.value)}
          aria-invalid={!!errors[f]} aria-describedby={errors[f] ? `cf-${f}-err` : undefined}
          className={`${inputCls(f)} min-h-[50px]`}
        />
      )}
      {errors[f] && <p id={`cf-${f}-err`} className="text-sm text-[#FCA5A5]">{errors[f]}</p>}
    </div>
  );

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-line py-24 md:py-36">
      <div aria-hidden="true" className="red-glow pointer-events-none absolute -bottom-[40%] left-1/2 -z-10 h-[70vmax] w-[90vmax] -translate-x-1/2 opacity-60" />
      <div className="shell grid gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <Reveal delay={0.05}>
            <h2 id="contact-title" className="poster silver text-[clamp(4rem,11vw,10rem)]">
              Say <em>hello</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="t-lead mt-6 max-w-xl text-muted">
              Email is the easiest way to reach me. I'm happy to talk about backend work, Java, something you're building,
              or anything you read here.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-10 border-t border-line">
              {socialLinks.map((s) => (
                <li key={s.kind}>
                  <a
                    href={s.href}
                    {...(s.kind !== 'email' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex min-h-16 items-center gap-4 border-b border-line py-3 transition-[padding] duration-300 hover:pl-2"
                  >
                    <SocialIcon kind={s.kind} size={19} className="text-muted transition-colors group-hover:text-accent" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-muted">{s.label}</span>
                      <span className="block break-all font-medium text-fg sm:break-normal">{s.handle}</span>
                    </span>
                    <ArrowUpRight size={18} aria-hidden="true" className="text-muted transition-[color,transform] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    {s.kind !== 'email' && <span className="sr-only"> (opens in new tab)</span>}
                  </a>
                </li>
              ))}
              <li>
                <a href={resumeUrl} download="Yash_Bhimani_Resume.pdf" className="group flex min-h-16 items-center gap-4 border-b border-line py-3 transition-[padding] duration-300 hover:pl-2">
                  <FileText size={19} aria-hidden="true" className="text-muted transition-colors group-hover:text-accent" />
                  <span className="flex-1">
                    <span className="block text-xs text-muted">Resume</span>
                    <span className="block font-medium text-fg">Download PDF</span>
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" className="text-muted group-hover:text-accent" />
                </a>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-2xl border border-line bg-card/85 p-6 backdrop-blur-sm md:p-9">
            <div className="grid gap-5 sm:grid-cols-2">
              {field('name')}
              {field('email', 'email')}
            </div>
            {field('subject')}
            {field('message', 'text', true)}
            <button type="submit" disabled={status.kind === 'sending'} className="btn btn-glow w-full disabled:cursor-progress disabled:opacity-60">
              {status.kind === 'sending' ? 'Sending…' : 'Send message'}
              <Send size={17} className="arrow" aria-hidden="true" />
            </button>
            <p className="text-center text-sm text-muted">
              {endpoint ? 'This goes straight to my inbox.' : 'This opens your email app with everything filled in.'}
            </p>
            {import.meta.env.DEV && !endpoint && (
              <p className="rounded-md border border-dashed border-accent/40 px-3 py-2 text-xs text-muted">
                Dev note (hidden in production): set <code className="text-accent">formEndpoint</code> in src/data/profile.ts to a
                Formspree URL to send messages directly.
              </p>
            )}
            <p role="status" aria-live="polite" className={`text-center text-sm ${status.kind === 'error' ? 'text-[#FCA5A5]' : 'text-fg'}`}>
              {status.message ?? ''}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
