import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Education from './components/Education.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import SectionWrapper from './components/SectionWrapper.jsx';

/**
 * App composes all sections of the single-page portfolio and
 * manages the active section state for navigation highlighting.
 *
 * @returns {JSX.Element}
 */
const App = () => {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="relative min-h-screen bg-background text-textPrimary">
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_0_0,rgba(15,23,42,0.9),transparent_55%),radial-gradient(circle_at_100%_0,rgba(15,23,42,0.85),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(79,70,229,0.3),transparent_60%)]" />
        </div>
        <Navbar activeSection={activeSection} />
        <main className="pt-20 md:pt-24">
          <SectionWrapper
            id="home"
            onSectionInView={setActiveSection}
            className="pt-0 pb-0"
          >
            <Hero />
          </SectionWrapper>
          <SectionWrapper
            id="about"
            onSectionInView={setActiveSection}
          >
            <About />
          </SectionWrapper>
          <SectionWrapper
            id="education"
            onSectionInView={setActiveSection}
          >
            <Education />
          </SectionWrapper>
          <SectionWrapper
            id="skills"
            onSectionInView={setActiveSection}
          >
            <Skills />
          </SectionWrapper>
          <SectionWrapper
            id="projects"
            onSectionInView={setActiveSection}
          >
            <Projects />
          </SectionWrapper>
          <SectionWrapper
            id="experience"
            onSectionInView={setActiveSection}
          >
            <Experience />
          </SectionWrapper>
          <SectionWrapper
            id="certifications"
            onSectionInView={setActiveSection}
          >
            <Certifications />
          </SectionWrapper>
          <SectionWrapper
            id="contact"
            onSectionInView={setActiveSection}
          >
            <Contact />
          </SectionWrapper>
        </main>
        <Footer />
    </div>
  );
};

export default App;

