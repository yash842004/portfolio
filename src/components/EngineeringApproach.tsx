import { motion } from 'framer-motion';
import { SectionHeading } from './ui/SectionHeading';
import { EASE } from './ui/Reveal';

/** Habits, in my own words. Edit freely. */
const NOTES: { title: string; text: string }[] = [
  { title: 'Clean code', text: 'Name things properly and keep methods small. Someone else will read this code far more often than I write it.' },
  { title: 'Separation of concerns', text: 'Controllers deal with HTTP, services hold the rules, repositories talk to the database. When those blur, bugs hide in the gaps.' },
  { title: 'Room to grow', text: 'Keep services stateless and put environment and tenant details in configuration, not in code.' },
  { title: 'API design', text: 'Predictable URLs, the right status codes, and error responses that tell the caller what actually went wrong.' },
  { title: 'Databases', text: 'Look at the SQL that JPA really generates. Fetch what the screen needs, not the whole table.' },
  { title: 'Secure integrations', text: 'Handle token expiry and refresh on purpose, get TLS and mTLS right, and use managed identities instead of secrets in config files.' },
  { title: 'Error handling', text: 'Assume the other service will time out or send something odd one day, and decide in advance what happens then.' },
  { title: 'Testing & debugging', text: 'JUnit and Mockito for behaviour, H2 for quick persistence tests, and a debugger before guesswork.' },
  { title: 'Production issues', text: 'Start from the logs, reproduce it, then fix the cause instead of the symptom. Write down what you found.' },
];

export default function EngineeringApproach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="relative py-24 md:py-32">
      <div className="shell grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="approach-title"
            title={<>How I <em>like to</em> work</>}
            intro="Not rules, just habits I try to keep."
            className="lg:mb-0"
          />
        </div>

        <ol className="grid gap-x-12 sm:grid-cols-2">
          {NOTES.map((note, i) => (
            <motion.li
              key={note.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.6, ease: EASE, delay: (i % 2) * 0.06 }}
              className="border-t border-line py-6"
            >
              <h3 className="mb-2 flex items-baseline gap-3 font-sans text-base font-semibold tracking-normal text-fg">
                <span className="font-mono text-xs font-normal text-accent">{i + 1}.</span>
                {note.title}
              </h3>
              <p className="text-[0.95rem] leading-relaxed text-muted">{note.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
