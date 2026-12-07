import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';
import BugsCreationLogo from './BugsCreationLogo';
import styles from './ContactPage.module.css';

const ContactPage = ({ isOpen, onClose }) => {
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
          aria-labelledby="contact-page-title"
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

          {/* Hero Header */}
          <div className={styles.pageHero}>
            <span className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              Get In Touch
            </span>
            <h1 className={styles.title} id="contact-page-title">
              Let&apos;s Create <span className={styles.highlight}>Together.</span>
            </h1>
            <p className={styles.heroDesc}>
              Reach out for brand strategy, advertising campaigns, web &amp; app development, or visit our studio in Kozhikode.
            </p>
          </div>

          <div className={styles.pageBody}>
            <div className={styles.contactGrid}>
              {/* Left: White Say Hello Card */}
              <div className={styles.infoPanel}>
                <div>
                  <h2 className={styles.panelHeading}>Say Hello</h2>
                  <p className={styles.panelSub}>
                    Connect with our team directly via email, phone, WhatsApp, or visit us at our Kozhikode office.
                  </p>
                </div>

                <div className={styles.infoList}>
                  <a
                    href="mailto:bugscreationofficial@gmail.com"
                    className={styles.infoCard}
                    aria-label="Send email to Bugs Creation"
                  >
                    <div className={styles.infoIconBox}>
                      <Mail size={21} />
                    </div>
                    <div className={styles.infoText}>
                      <span className={styles.infoLabel}>Email</span>
                      <span className={styles.infoValue}>bugscreationofficial@gmail.com</span>
                    </div>
                  </a>

                  <a
                    href="tel:+919778186821"
                    className={styles.infoCard}
                    aria-label="Call Bugs Creation phone number"
                  >
                    <div className={styles.infoIconBox}>
                      <Phone size={21} />
                    </div>
                    <div className={styles.infoText}>
                      <span className={styles.infoLabel}>Phone &amp; WhatsApp</span>
                      <span className={styles.infoValue}>+91 97781 86821</span>
                    </div>
                  </a>

                  <a
                    href="https://share.google/8JEi0RqhFtCE23e6J"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.infoCard}
                    aria-label="View Bugs Creation on Google Maps"
                  >
                    <div className={styles.infoIconBox}>
                      <MapPin size={21} />
                    </div>
                    <div className={styles.infoText}>
                      <span className={styles.infoLabel}>Studio Address</span>
                      <span className={styles.infoValue}>
                        Soya Arcade, Valiyangadi, Cherooty Road, Kozhikode, Kerala 673001
                      </span>
                    </div>
                  </a>
                </div>

                <div className={styles.socialRow}>
                  <span className={styles.socialLabel}>Follow Us</span>
                  <div className={styles.socials}>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow Bugs Creation on Facebook"
                    >
                      <FaFacebook size={19} />
                    </a>
                    <a
                      href="https://www.instagram.com/bugscreationofficial?igsh=OTFkNnp0bTIwZHBr"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow Bugs Creation on Instagram"
                    >
                      <FaInstagram size={19} />
                    </a>
                    <a
                      href="https://www.linkedin.com/company/bugscreation/posts/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow Bugs Creation on LinkedIn"
                    >
                      <FaLinkedin size={19} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right: Map Location Only */}
              <div className={styles.mapPanel}>
                <div className={styles.mapFrameWrap}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.159145391861!2d75.77446731171675!3d11.24970075023729!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba6597c581e7f49%3A0x37d9f94b9a3c4e8!2sBugscreation!5e0!3m2!1sen!2sin!4v1796361544750!5m2!1sen!2sin"
                    title="Bugs Creation Location on Google Maps"
                    className={styles.mapIframe}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                  <div className={styles.mapVignette} aria-hidden="true" />
                  <a
                    href="https://www.google.com/maps/dir//Bugscreation,+Soya+Arcade,+Valiyangadi,+Cherooty+Rd,+Big+Bazaar,+Mananchira,+Kozhikode,+Keralam+673001/@11.2555668,75.8108154,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3ba6597c581e7f49:0x37d9f94b9a3c4e8!2m2!1d75.7770476!2d11.2496955?hl=en_GB&entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.directionsBtn}
                    aria-label="Get directions to Bugs Creation on Google Maps"
                  >
                    <span>GET DIRECTION</span>
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactPage;
