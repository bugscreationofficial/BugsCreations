import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BugsCreationLogo from './BugsCreationLogo';
import styles from './Header.module.css';

const Header = ({
  openContactModal,
  openServicesPage,
  openAboutPage,
  openContactPage,
  logoRef,
  isLogoDocked = true,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services', action: openServicesPage },
    { name: 'About', href: '#about', action: openAboutPage },
    { name: 'Contact', href: '#contact', action: openContactPage },
  ];

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#" className={styles.logo} aria-label="Bugs Creation Home">
          <span
            ref={logoRef}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              opacity: isLogoDocked ? 1 : 0,
            }}
          >
            <BugsCreationLogo height={40} variant="compact" />
          </span>
        </a>

        <nav className={styles.desktopNav}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={styles.navLink}
              onClick={(e) => {
                if (link.action) {
                  e.preventDefault();
                  link.action();
                }
              }}
            >
              {link.name}
            </a>
          ))}
          <a href="https://wa.me/919778186821" target="_blank" rel="noopener noreferrer" className={styles.ctaBtn}>
            <span>Let's Talk</span>
            <div className={styles.ctaArrow}>→</div>
          </a>
        </nav>

        <button 
          className={styles.mobileToggle} 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            className={styles.mobileNav}
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                className={styles.mobileLink}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (link.action) {
                    e.preventDefault();
                    link.action();
                  }
                }}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
              >
                <span className={styles.mobileLinkNum}>0{i + 1}</span>
                {link.name}
              </motion.a>
            ))}
            <motion.a
              href="#"
              className={styles.mobileCta}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                if (openContactModal) openContactModal();
              }}
            >
              Start a Project →
            </motion.a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
