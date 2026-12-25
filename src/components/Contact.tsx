import { useState, type FormEvent } from 'react';
import { gmailComposeUrl, profile } from '../data/profile';
import { socialLinks } from '../data/socialLinks';
import { SocialIcon } from './ui/BrandIcons';
import { Reveal } from './ui/Reveal';

type Field = 'name' | 'email' | 'subject' | 'message';
type Values = Record<Field, string>;
type Status = { kind: 'idle' | 'sending' | 'success' | 'error'; message?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY: Values = { name: '', email: '', subject: '', message: '' };
const LABELS: Record<Field, string> = { name: 'Your name', email: 'Email', subject: 'Subject', message: 'How can I help?*' };

function validate(v: Values): Partial<Record<Field, string>> {
  const e: Partial<Record<Field, string>> = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email, e.g. name@example.com.';
  if (!v.subject.trim()) e.subject = 'Please add a subject.';
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
  return e;
}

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
      // No form service: open Gmail's compose window in a new tab with everything filled in
      const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
      window.open(gmailComposeUrl(values.subject.trim(), body), '_blank', 'noopener');
      setStatus({ kind: 'success', message: 'Gmail should open in a new tab with the message ready to send.' });
      return;
    }

    setStatus({ kind: 'sending' });
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          // FormSubmit options: email subject, reply goes to the visitor, tidy table layout
          _subject: `Portfolio message: ${values.subject.trim()}`,
          _replyto: values.email.trim(),
          _template: 'table',
        }),
      });
      const data: { success?: string | boolean; message?: string } = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== 'true') {
        // Before the form is activated, FormSubmit answers with an explanation instead of sending
        if (data.message && /activat/i.test(data.message)) {
          setStatus({ kind: 'error', message: 'The form is waiting to be activated. Please try again later, or email me directly.' });
          return;
        }
        throw new Error();
      }
      setValues(EMPTY);
      setStatus({ kind: 'success', message: "Thanks! Your message has been sent. I'll get back to you soon." });
    } catch {
      setStatus({ kind: 'error', message: `Something went wrong. Please email me directly at ${profile.email}.` });
    }
  }

  const inputCls = (f: Field) =>
    `w-full rounded-[4px] border-2 bg-white px-4 py-3 text-base text-ink outline-none transition-[box-shadow,border-color] placeholder:text-body/80 focus:shadow-[0_0_0_4px_rgba(47,95,196,0.18)] ${
      errors[f] ? 'border-[#C2410C]' : 'border-ink'
    }`;

  const field = (f: Field, type = 'text', multiline = false) => (
    <div className="grid gap-1.5">
      <label htmlFor={`cf-${f}`} className="sr-only">{LABELS[f]}</label>
      {multiline ? (
        <textarea
          id={`cf-${f}`} name={f} rows={4} value={values[f]} maxLength={3000} placeholder={LABELS[f]}
          onChange={(e) => update(f, e.target.value)}
          aria-invalid={!!errors[f]} aria-describedby={errors[f] ? `cf-${f}-err` : undefined}
          className={`${inputCls(f)} min-h-[140px] resize-y`}
        />
      ) : (
        <input
          id={`cf-${f}`} name={f} type={type} value={values[f]} maxLength={120} placeholder={LABELS[f]}
          autoComplete={f === 'name' ? 'name' : f === 'email' ? 'email' : 'off'}
          onChange={(e) => update(f, e.target.value)}
          aria-invalid={!!errors[f]} aria-describedby={errors[f] ? `cf-${f}-err` : undefined}
          className={`${inputCls(f)} min-h-[56px]`}
        />
      )}
      {errors[f] && <p id={`cf-${f}-err`} className="text-sm text-[#C2410C]">{errors[f]}</p>}
    </div>
  );

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-[110px]">
        {/* Text first on phones, form first on desktop (as in the template) */}
        <Reveal className="lg:order-2">
          <h2 id="contact-title" className="text-[2rem] font-extrabold leading-[1.3] tracking-[-0.02em] text-ink sm:text-5xl sm:leading-[1.4]">
            Let’s <span className="outline-word">talk</span> for
            <br /> Something special
          </h2>
          <p className="mt-5 max-w-[36rem] text-base leading-[1.6] text-body">
            Email is the easiest way to reach me. I'm happy to talk about backend work, Java, something you're building,
            or anything you read here.
          </p>
          <a href={gmailComposeUrl()} target="_blank" rel="noopener noreferrer" className="mt-8 block break-all text-xl font-semibold text-ink hover:underline sm:text-[1.75rem] sm:break-normal">
            {profile.email}
          </a>
          <p className="mt-3 text-xl font-semibold text-ink sm:text-[1.75rem]">{profile.location}</p>
        </Reveal>

        <Reveal className="lg:order-1">
          <form onSubmit={onSubmit} noValidate className="grid gap-6">
            {field('name')}
            {field('email', 'email')}
            {field('subject')}
            {field('message', 'text', true)}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <button type="submit" disabled={status.kind === 'sending'} className="btn-ink disabled:cursor-progress disabled:opacity-60">
                {status.kind === 'sending' ? 'Sending…' : 'Get In Touch'}
              </button>
              <ul className="flex gap-4 sm:gap-6" aria-label="Social links">
                {socialLinks.map((s) => (
                  <li key={s.kind}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="sq"
                    >
                      <SocialIcon kind={s.kind} size={20} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p role="status" aria-live="polite" className={`text-sm ${status.kind === 'error' ? 'text-[#C2410C]' : status.kind === 'success' ? 'font-medium text-[#15803D]' : 'text-body'}`}>
              {status.message ?? (endpoint ? '' : 'Sending opens Gmail with everything filled in.')}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
