import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Manifesto from './components/Manifesto';
import About from './components/About';
import Services from './components/Services';
import Audience from './components/Audience';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import Preloader from './components/Preloader';

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [isIntroDone, setIsIntroDone] = useState(prefersReducedMotion);
  const [isLogoDocked, setIsLogoDocked] = useState(prefersReducedMotion);
  const headerLogoRef = useRef(null);

  useEffect(() => {
    if (!isIntroDone) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isIntroDone]);

  return (
    <>
      {!isIntroDone && (
        <Preloader
          targetRef={headerLogoRef}
          onLogoDocked={() => setIsLogoDocked(true)}
          onComplete={() => setIsIntroDone(true)}
        />
      )}
      <Header
        openContactModal={() => setIsContactModalOpen(true)}
        logoRef={headerLogoRef}
        isLogoDocked={isLogoDocked}
      />
      <main>
        <Hero
          openContactModal={() => setIsContactModalOpen(true)}
          isReady={isIntroDone}
        />
        <Marquee />
        <Manifesto />
        <About />
        <Services />
        <Audience openContactModal={() => setIsContactModalOpen(true)} />
      </main>
      <Footer />
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </>
  );
}

export default App;
