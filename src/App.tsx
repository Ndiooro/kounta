import { useEffect, useState, useCallback } from 'react';
import About from './components/About';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Languages from './components/Languages';
import Navigation from './components/Navigation';
import Skills from './components/Skills';
import BackgroundAnimation from './components/BackgroundAnimation';


function App() {
  const [activeSection, setActiveSection] = useState('home');

  const sections = ['home', 'about', 'skills', 'experience', 'projects', 'certifications', 'education', 'statistics', 'languages', 'contact'];

  const handleScroll = useCallback(() => {
    const scrollPosition = window.scrollY + window.innerHeight / 2;
    let currentSection = 'home';

    for (const sectionId of sections) {
      const sectionElement = document.getElementById(sectionId);
      if (sectionElement) {
        if (sectionElement.offsetTop <= scrollPosition) {
          currentSection = sectionId;
        }
      }
    }

    setActiveSection(currentSection);
  }, [sections]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  return (
    <main>
      {/* The BackgroundAnimation is added here to be behind all other content */}
      <div className="fixed inset-0 -z-10">
        <BackgroundAnimation />
      </div>
      <Navigation activeSection={activeSection} />
      <Hero />
      <About />
      <Skills />
      <Experience /> 
      <Certifications />
      <Education />
     
      <Languages />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;