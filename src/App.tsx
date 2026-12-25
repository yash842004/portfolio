import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

/** Section order follows the Figma template: hero, skills, experience, about, projects, contact. */
export default function App() {
  return (
    // reducedMotion="user": transform animations are disabled for visitors who prefer reduced motion
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed left-4 -top-24 z-[100] rounded-[4px] bg-ink px-4 py-3 font-semibold text-white focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Skills />
        <Experience />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
