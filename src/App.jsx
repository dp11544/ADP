import { useState, useEffect } from 'react';
import ScrollProgress from './components/ScrollProgress';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import FloatingSocials from './components/FloatingSocials';
import ParticleBackground from './components/ParticleBackground';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Utilities */}
      <ScrollProgress />
      <Loader show={loading} />

      {!loading && (
        <>
          {/* Fixed overlays */}
          <Navbar />
          <FloatingSocials />
          <ParticleBackground />

          {/* Main content */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Services />
            <Projects />
            <Skills />
            <Achievements />
            <Contact />
          </main>
        </>
      )}
    </>
  );
}
