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
import ContactPage from './components/ContactPage';
import ServiceGuideModal from './components/ServiceGuideModal';
import Preloader from './components/Preloader';

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isContactPageOpen, setIsContactPageOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [activeGuideKey, setActiveGuideKey] = useState(null);
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [isIntroDone, setIsIntroDone] = useState(prefersReducedMotion);
  const [isLogoDocked, setIsLogoDocked] = useState(prefersReducedMotion);
  const headerLogoRef = useRef(null);

  const openContactModal = (service = '') => {
    setPreselectedService(service);
    setIsContactModalOpen(true);
  };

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
        openContactModal={() => openContactModal()}
        openContactPage={() => setIsContactPageOpen(true)}
        logoRef={headerLogoRef}
        isLogoDocked={isLogoDocked}
      />
      <main>
        <Hero
          openContactModal={() => openContactModal()}
          isReady={isIntroDone}
        />
        <Marquee />
        <Manifesto />
        <About />
        <Services onOpenGuide={(key) => setActiveGuideKey(key)} />
        <Audience openContactModal={() => openContactModal()} />
      </main>
      <Footer
        onOpenGuide={(key) => setActiveGuideKey(key)}
        onOpenContactPage={() => setIsContactPageOpen(true)}
      />
      <ContactPage
        isOpen={isContactPageOpen}
        onClose={() => setIsContactPageOpen(false)}
      />
      <ServiceGuideModal
        guideKey={activeGuideKey}
        onClose={() => setActiveGuideKey(null)}
        onStartProject={(service) => openContactModal(service)}
      />
      <ContactModal
        isOpen={isContactModalOpen}
        initialService={preselectedService}
        onClose={() => {
          setIsContactModalOpen(false);
          setPreselectedService('');
        }}
      />
    </>
  );
}

export default App;
