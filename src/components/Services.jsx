import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SERVICES_LIST } from '../data/servicesData';
import { SERVICE_GUIDES } from '../data/serviceGuides';
import styles from './Services.module.css';

const Services = ({ onOpenGuide }) => {
  const [showAll, setShowAll] = useState(false);

  const visibleServices = showAll ? SERVICES_LIST : SERVICES_LIST.slice(0, 6);

  return (
    <section className={styles.services} id="services">
      <div className="container">
        <div className={styles.topRow}>
          <motion.div
            className={styles.label}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className={styles.labelNum}>02</span>
            <span>What We Do</span>
          </motion.div>

          <motion.h2
            className={styles.heading}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Services that <span className={styles.greenText}>move</span> the needle.
          </motion.h2>
        </div>

        <div className={styles.grid}>
          <AnimatePresence mode="sync">
            {visibleServices.map((s, i) => {
              const hasGuide = Boolean(SERVICE_GUIDES[s.title]);
              return (
                <motion.div
                  key={s.title}
                  className={styles.card}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, delay: (i % 6) * 0.06 }}
                  style={{ '--card-accent': s.color }}
                  onClick={hasGuide && onOpenGuide ? () => onOpenGuide(s.title) : undefined}
                  role={hasGuide ? "button" : undefined}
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
                  <h3 className={styles.cardTitle}>{s.title}</h3>
                  <p className={styles.cardDesc}>{s.desc}</p>
                  <div className={styles.cardFooter}>
                    {hasGuide && <span className={styles.readMore}>Read Guide</span>}
                    <div className={styles.cardArrow}>→</div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className={styles.toggleContainer}>
          <button 
            className={styles.toggleBtn}
            onClick={() => setShowAll(!showAll)}
            aria-label={showAll ? "Show less services" : "Show more services"}
          >
            <span>{showAll ? "Show Less Services" : "Show More Services"}</span>
            {showAll ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
