import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Globe, Sparkles, Target } from 'lucide-react';
import BugsCreationLogo from './BugsCreationLogo';
import styles from './AboutPage.module.css';

const PILLARS = [
  {
    icon: <Target size={22} />,
    title: 'Strategy First',
    desc: 'Every campaign, identity, and digital product starts with market positioning, audience insight, and measurable business goals.',
  },
  {
    icon: <Sparkles size={22} />,
    title: 'Creative Craft',
    desc: 'Distinctive brand systems, high-converting interfaces, and bold storytelling built to make people stop, remember, and act.',
  },
  {
    icon: <Globe size={22} />,
    title: 'Worldwide Reach',
    desc: 'Based in Kozhikode, Kerala and partnering with ambitious founders, challenger brands, and global teams across markets.',
  },
];

const AboutPage = ({ isOpen, onClose, onStartProject }) => {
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
          aria-labelledby="about-page-title"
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

          {/* Hero Header matching About section theme */}
          <div className={styles.pageHero}>
            <div className={styles.label}>
              <span className={styles.labelNum}>01</span>
              <span>About Us</span>
            </div>

            <div className={styles.heroGrid}>
              <div>
                <h1 className={styles.title} id="about-page-title">
                  Every brand has a story <span className={styles.highlight}>worth telling.</span>
                </h1>
              </div>

              <div className={styles.heroCopy}>
                <p className={styles.desc}>
                  Bugs Creation is a full-service <span className={styles.emphText}>Advertising and Branding Agency</span> operating <span className={styles.emphText}>worldwide</span>. We partner with ambitious founders, challenger brands, and global teams to build high-impact identities, advertising campaigns, and brand experiences that drive measurable growth in any market.
                </p>
                <div className={styles.taglineBox}>
                  <p className={styles.taglineText}>
                    &ldquo;Building brands with purpose, strategy, and creativity since 2024.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.pageBody}>
            {/* Signature Creativity x Strategy Visual */}
            <div className={styles.imageBlock}>
              <div className={styles.imageInner}>
                <div className={styles.abstractVisual}>
                  <div className={styles.orbOne} />
                  <div className={styles.orbTwo} />
                  <div className={styles.orbThree} />
                  <div className={styles.textOverlay}>
                    <span>CREATIVITY</span>
                    <span>×</span>
                    <span>STRATEGY</span>
                  </div>
                </div>
              </div>
              <div className={styles.cornerLabel}>Worldwide Operations ↗</div>
            </div>

            {/* Agency Pillars */}
            <div className={styles.pillarsGrid}>
              {PILLARS.map((pillar) => (
                <div key={pillar.title} className={styles.pillarCard}>
                  <div className={styles.pillarIcon}>{pillar.icon}</div>
                  <h2>{pillar.title}</h2>
                  <p>{pillar.desc}</p>
                </div>
              ))}
            </div>

            <div className={styles.ctaBanner}>
              <div>
                <h3>Let&apos;s build your next chapter.</h3>
                <p>Partner with our studio for branding, campaigns, web, and growth strategy.</p>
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

export default AboutPage;
