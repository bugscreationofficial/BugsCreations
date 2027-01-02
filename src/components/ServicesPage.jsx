import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import BugsCreationLogo from './BugsCreationLogo';
import { SERVICES_LIST } from '../data/servicesData';
import { SERVICE_GUIDES } from '../data/serviceGuides';
import styles from './ServicesPage.module.css';

const ServicesPage = ({ isOpen, onClose, onOpenGuide, onStartProject }) => {
  const pageRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    if (pageRef.current) {
      pageRef.current.scrollTop = 0;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={pageRef}
          className={styles.fullPage}
          role="dialog"
          aria-modal="true"
          aria-labelledby="services-page-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.topGlow} aria-hidden="true" />

          {/* Sticky Top Bar */}
          <header className={styles.topBar}>
            <div className={styles.topBarInner}>
              <button
                type="button"
                className={styles.backBtn}
                onClick={onClose}
                aria-label="Back to home"
              >
                <ArrowLeft size={18} />
                <span>Back to Home</span>
              </button>

              <span className={styles.topLogo} aria-hidden="true">
                <BugsCreationLogo height={30} variant="compact" />
              </span>
            </div>
          </header>

          {/* Hero Header matching Services section theme */}
          <div className={styles.pageHero}>
            <div className={styles.label}>
              <span className={styles.labelNum}>02</span>
              <span>What We Do</span>
            </div>
            <h1 className={styles.title} id="services-page-title">
              Services that <span className={styles.highlight}>move</span> the needle.
            </h1>
            <p className={styles.heroDesc}>
              From brand architecture and high-impact advertising to AI search ranking, web platforms, and commercial production—explore our full suite of capabilities.
            </p>
          </div>

          <div className={styles.pageBody}>
            <div className={styles.grid}>
              {SERVICES_LIST.map((s, i) => {
                const hasGuide = Boolean(SERVICE_GUIDES[s.title]);
                return (
                  <motion.div
                    key={s.title}
                    className={styles.card}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.03 }}
                    style={{ '--card-accent': s.color }}
                    onClick={hasGuide && onOpenGuide ? () => onOpenGuide(s.title) : undefined}
                    role={hasGuide ? 'button' : undefined}
                    tabIndex={hasGuide ? 0 : undefined}
                    aria-label={hasGuide ? `Read ${s.title} details` : undefined}
                    onKeyDown={
                      hasGuide && onOpenGuide
                        ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              onOpenGuide(s.title);
                            }
                          }
                        : undefined
                    }
                  >
                    <div className={styles.cardTop}>
                      <div className={styles.iconBox}>{s.icon}</div>
                      <span className={styles.tag}>{s.tag}</span>
                    </div>
                    <h2 className={styles.cardTitle}>{s.title}</h2>
                    <p className={styles.cardDesc}>{s.desc}</p>
                    <div className={styles.cardFooter}>
                      {hasGuide && <span className={styles.readMore}>Read Guide</span>}
                      <div className={styles.cardArrow}>→</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className={styles.ctaBanner}>
              <div>
                <h3>Ready to scale your brand?</h3>
                <p>Tell us which service fits your goals and we&apos;ll craft a tailored roadmap.</p>
              </div>
              <button
                type="button"
                className={styles.ctaBtn}
                onClick={() => {
                  onClose();
                  if (onStartProject) onStartProject();
                }}
              >
                <span>Start a Project</span>
                <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ServicesPage;
