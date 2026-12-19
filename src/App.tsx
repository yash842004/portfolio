import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import EngineeringApproach from './components/EngineeringApproach';
import BeyondCode from './components/BeyondCode';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    // reducedMotion="user": transform animations are disabled for visitors who prefer reduced motion
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed left-4 -top-24 z-[100] rounded-md bg-accent-strong px-4 py-3 font-semibold text-white focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <EngineeringApproach />
        <BeyondCode />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
