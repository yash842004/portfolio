import { profile } from '../data/profile';
import { Reveal } from './ui/Reveal';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="shell grid items-center gap-10 lg:grid-cols-[minmax(0,526px)_1fr] lg:gap-[90px]">
        <Reveal>
          <img
            src={`${import.meta.env.BASE_URL}illustrations/about.svg`}
            alt="Line illustration of a young man with folded arms"
            width={530}
            height={572}
            loading="lazy"
            className="mx-auto h-auto w-full max-w-[526px]"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <h2 id="about-title" className="h-section text-ink lg:text-left">
            About <b>Me</b>
          </h2>
          <div className="mt-8 space-y-5 text-base leading-[1.65] text-body lg:mt-12">
            <p>
              I’m {profile.name}, an {profile.title} at {profile.company}, based in {profile.location}. {profile.heroIntro.replace(/^I'm a /, 'I’m a ')}
            </p>
            <p>
              I studied Software Engineering at Marwadi University (2022–2026). Day to day I work with Java 17,
              Spring Boot and SQL, and I spend a fair amount of time in logs, working out why something broke and
              making sure it stays fixed.
            </p>
            <p>{profile.heroAside} I speak English, Hindi and Gujarati, and you can find my code on GitHub.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
