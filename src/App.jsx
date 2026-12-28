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
import TermsPage from './components/TermsPage';
import GrowthInquiryModal from './components/GrowthInquiryModal';
import ServiceGuideModal from './components/ServiceGuideModal';
import Preloader from './components/Preloader';

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isContactPageOpen, setIsContactPageOpen] = useState(false);
  const [isTermsPageOpen, setIsTermsPageOpen] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#terms'
  );
  const [isGrowthPopupOpen, setIsGrowthPopupOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [activeGuideKey, setActiveGuideKey] = useState(null);
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [isIntroDone, setIsIntroDone] = useState(prefersReducedMotion);
  const [isLogoDocked, setIsLogoDocked] = useState(prefersReducedMotion);
  const headerLogoRef = useRef(null);
  const mountTimeRef = useRef(null);
  const hasAutoOpenedGrowthRef = useRef(false);
  const hasOtherModalOpenRef = useRef(false);

  useEffect(() => {
    mountTimeRef.current = Date.now();
  }, []);

  useEffect(() => {
    hasOtherModalOpenRef.current =
      isContactModalOpen ||
      isContactPageOpen ||
      isTermsPageOpen ||
      Boolean(activeGuideKey);
  }, [isContactModalOpen, isContactPageOpen, isTermsPageOpen, activeGuideKey]);

  useEffect(() => {
    if (!isIntroDone || hasAutoOpenedGrowthRef.current) return undefined;

    const elapsed = mountTimeRef.current ? Date.now() - mountTimeRef.current : 0;
    const delay = Math.max(2500, 7000 - elapsed);

    const timer = setTimeout(() => {
      if (!hasAutoOpenedGrowthRef.current && !hasOtherModalOpenRef.current) {
        hasAutoOpenedGrowthRef.current = true;
        setIsGrowthPopupOpen(true);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [isIntroDone]);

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
        onOpenTermsPage={() => setIsTermsPageOpen(true)}
      />
      <ContactPage
        isOpen={isContactPageOpen}
        onClose={() => setIsContactPageOpen(false)}
      />
      <TermsPage
        isOpen={isTermsPageOpen}
        onClose={() => {
          setIsTermsPageOpen(false);
          if (typeof window !== 'undefined' && window.location.hash === '#terms') {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
          }
        }}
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
      <GrowthInquiryModal
        isOpen={isGrowthPopupOpen}
        onClose={() => setIsGrowthPopupOpen(false)}
      />
    </>
  );
}

export default App;
