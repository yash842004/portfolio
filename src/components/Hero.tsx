import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { socialLinks } from '../data/socialLinks';
import { SocialIcon } from './ui/BrandIcons';
import { EASE } from './ui/Reveal';

const city = profile.location.split(',')[0];

export default function Hero() {
  return (
    <section id="top" className="overflow-hidden">
      <div className="shell grid items-center gap-10 pb-14 pt-6 lg:grid-cols-[minmax(0,560px)_1fr] lg:gap-0 lg:pb-16 lg:pt-10">
        {/* Illustration first on phones, like the mobile frame */}
        <motion.div
          className="relative order-1 lg:order-2 lg:-ml-16 lg:-mr-10"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <img
            src={`${import.meta.env.BASE_URL}illustrations/hero.svg`}
            alt="Line illustration of a developer working on a laptop"
            width={889}
            height={596}
            className="h-auto w-full"
          />
        </motion.div>

        <motion.div
          className="order-2 lg:order-1"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
        >
          <h1 className="t-hero text-ink">
            <span className="block">
              <span className="font-light">Hello I’m </span>
              <span className="font-extrabold">{profile.firstName}.</span>
            </span>
            <span className="mt-2 block lg:mt-5">
              <span className="font-extrabold">Backend </span>
              <span className="outline-word font-extrabold">Developer</span>
            </span>
            <span className="mt-2 block lg:mt-5">
              <span className="font-light">Based In </span>
              <span className="font-extrabold">{city}.</span>
            </span>
          </h1>

          <p className="mt-6 max-w-[34rem] text-base leading-[1.6] text-body lg:mt-8">
            {profile.heroIntro}
          </p>

          <ul className="mt-10 flex gap-6 lg:mt-24 lg:gap-8" aria-label="Social links">
            {socialLinks.map((s, i) => (
              <li key={s.kind}>
                <a
                  href={s.href}
                  target={s.kind === 'email' ? undefined : '_blank'}
                  rel="noreferrer"
                  aria-label={s.label}
                  className={`sq ${i === 0 ? 'is-filled' : ''}`}
                >
                  <SocialIcon kind={s.kind} size={22} />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
