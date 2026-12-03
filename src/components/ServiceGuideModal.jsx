import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, AlertCircle, CheckCircle2, ChevronDown, ArrowUpRight } from 'lucide-react';
import { SERVICE_GUIDES } from '../data/serviceGuides';
import styles from './ServiceGuideModal.module.css';

const ServiceGuideModal = ({ guideKey, onClose, onStartProject }) => {
  const guide = guideKey ? SERVICE_GUIDES[guideKey] : null;
  const isOpen = Boolean(guide);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const pageRef = useRef(null);

  useEffect(() => {
    setOpenFaqIndex(0);
    if (pageRef.current) {
      pageRef.current.scrollTop = 0;
    }
  }, [guideKey]);

  useEffect(() => {
    if (!isOpen) return undefined;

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
      {guide && (
        <motion.div
          ref={pageRef}
          className={styles.fullPage}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-guide-modal-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.topGlow} aria-hidden="true" />

          {/* Sticky Full-Page Top Navigation */}
          <header className={styles.topBar}>
            <div className={styles.topBarInner}>
              <button
                type="button"
                className={styles.backBtn}
                onClick={onClose}
                aria-label="Back to services"
              >
                <ArrowLeft size={18} />
                <span>Back to Services</span>
              </button>

              <button
                type="button"
                className={styles.topCtaBtn}
                onClick={() => {
                  onClose();
                  if (onStartProject) {
                    onStartProject(guide.serviceName);
                  }
                }}
              >
                <span>Start Project</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </header>

          {/* Full-Page Hero Header */}
          <div className={styles.pageHero}>
            <span className={styles.badge}>{guide.badge}</span>
            <h1 className={styles.title} id="service-guide-modal-title">
              {guide.titleLead}{' '}
              <span className={styles.highlight}>{guide.titleHighlight}</span>
            </h1>
          </div>

          <div className={styles.scrollBody}>
              {/* Overview cards (single full-width or two-column grid) */}
              {guide.overviewCard && (
                <section className={styles.sectionCard}>
                  <h3 className={styles.sectionTitle}>{guide.overviewCard.title}</h3>
                  {guide.overviewCard.intros.map((paragraph, idx) => (
                    <p key={idx} className={styles.sectionIntro}>
                      {paragraph}
                    </p>
                  ))}
                  {guide.overviewCard.note && (
                    <p className={styles.partNote}>{guide.overviewCard.note}</p>
                  )}
                  {guide.overviewCard.subLabel && (
                    <span className={styles.subLabel}>{guide.overviewCard.subLabel}</span>
                  )}
                  {guide.overviewCard.items?.length > 0 && (
                    <ul className={styles.detailListGrid}>
                      {guide.overviewCard.items.map((item) => (
                        <li key={item.label} className={styles.detailItem}>
                          <strong>{item.label}:</strong> {item.text}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              {guide.cards?.length > 0 && (
                <div className={styles.twoCol}>
                  {guide.cards.map((card) => (
                    <section key={card.title} className={styles.sectionCard}>
                      <h3 className={styles.sectionTitle}>{card.title}</h3>
                      {card.intros.map((paragraph, idx) => (
                        <p key={idx} className={styles.sectionIntro}>
                          {paragraph}
                        </p>
                      ))}
                      {card.subLabel && <span className={styles.subLabel}>{card.subLabel}</span>}
                      {card.items?.length > 0 && (
                        <ul className={styles.detailList}>
                          {card.items.map((item) => (
                            <li key={item.label} className={styles.detailItem}>
                              <strong>{item.label}:</strong> {item.text}
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))}
                </div>
              )}

              {/* Optional Detailed Multi-Part Breakdown */}
              {guide.detailedParts && (
                <section className={styles.sectionBlock}>
                  <div className={styles.blockHeader}>
                    <h3 className={styles.sectionTitle}>{guide.detailedParts.title}</h3>
                    {guide.detailedParts.intro && (
                      <p className={styles.sectionIntro}>{guide.detailedParts.intro}</p>
                    )}
                  </div>
                  <div className={styles.partsGrid}>
                    {guide.detailedParts.items.map((part, idx) => (
                      <div key={part.title} className={styles.partCard}>
                        <div className={styles.partHead}>
                          <span className={styles.stepNum}>
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <h4 className={styles.partTitle}>{part.title}</h4>
                        </div>
                        {part.summary && <p className={styles.sectionIntro}>{part.summary}</p>}
                        {part.subLabel && <span className={styles.subLabel}>{part.subLabel}</span>}
                        {part.bullets?.length > 0 && (
                          <ul className={styles.bulletList}>
                            {part.bullets.map((b, bIdx) => (
                              <li key={bIdx} className={styles.bulletItem}>
                                {b}
                              </li>
                            ))}
                          </ul>
                        )}
                        {part.note && <p className={styles.partNote}>{part.note}</p>}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Comparison or Types Tables */}
              {(guide.tables || (guide.table ? [guide.table] : [])).map((tbl) => (
                <section key={tbl.title} className={styles.sectionBlock}>
                  <div className={styles.blockHeader}>
                    <h3 className={styles.sectionTitle}>{tbl.title}</h3>
                    {tbl.intro && <p className={styles.sectionIntro}>{tbl.intro}</p>}
                  </div>
                  <div className={styles.tableWrap}>
                    <table className={`${styles.compTable} ${tbl.equalColumns ? styles.equalCols : ''}`}>
                      <thead>
                        <tr>
                          {tbl.headers.map((header) => (
                            <th key={header} scope="col">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {tbl.rows.map((row, idx) => (
                          <tr key={idx}>
                            {row.map((cell, cellIdx) => (
                              <td key={cellIdx}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {tbl.notes?.length > 0 && (
                    <div className={styles.tableNotes}>
                      {tbl.notes.map((note, idx) => (
                        <p key={idx} className={styles.sectionIntro}>
                          {note}
                        </p>
                      ))}
                    </div>
                  )}
                  {tbl.exampleBox && (
                    <div className={styles.exampleBox}>
                      <span className={styles.subLabel}>{tbl.exampleBox.title}</span>
                      <p className={styles.sectionIntro}>{tbl.exampleBox.intro}</p>
                      <ul className={styles.exampleMetrics}>
                        {tbl.exampleBox.bullets.map((b, idx) => (
                          <li key={idx}>{b}</li>
                        ))}
                      </ul>
                      {tbl.exampleBox.outros?.map((o, idx) => (
                        <p key={idx} className={styles.sectionIntro}>
                          {o}
                        </p>
                      ))}
                    </div>
                  )}
                </section>
              ))}

              {/* Optional Key Elements Block */}
              {guide.keyElements && (
                <section className={styles.sectionBlock}>
                  <div className={styles.blockHeader}>
                    <h3 className={styles.sectionTitle}>{guide.keyElements.title}</h3>
                    {guide.keyElements.intro && (
                      <p className={styles.sectionIntro}>{guide.keyElements.intro}</p>
                    )}
                  </div>
                  <ul className={styles.detailListGrid}>
                    {guide.keyElements.items.map((item) => (
                      <li key={item.label} className={styles.detailItem}>
                        <strong>{item.label}:</strong> {item.text}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Benefits Block */}
              {guide.benefits && (
                <section className={styles.sectionBlock}>
                  <div className={styles.blockHeader}>
                    <h3 className={styles.sectionTitle}>{guide.benefits.title}</h3>
                    {guide.benefits.intro && (
                      <p className={styles.sectionIntro}>{guide.benefits.intro}</p>
                    )}
                  </div>
                  <div className={styles.benefitsGrid}>
                    {guide.benefits.items.map((item) => (
                      <div key={item.title} className={styles.benefitItem}>
                        <CheckCircle2 size={18} className={styles.benefitIcon} aria-hidden="true" />
                        <p>
                          <strong>{item.title}</strong> {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Five Steps */}
              <section className={styles.sectionBlock}>
                <div className={styles.blockHeader}>
                  <h3 className={styles.sectionTitle}>{guide.steps.title}</h3>
                  <p className={styles.sectionIntro}>{guide.steps.intro}</p>
                </div>
                <div className={styles.stepsList}>
                  {guide.steps.items.map((step, idx) => (
                    <div key={step.title} className={styles.stepItem}>
                      <span className={styles.stepNum}>0{idx + 1}</span>
                      <div className={styles.stepContent}>
                        <p className={styles.stepBody}>
                          <strong>{step.title}</strong> {step.text}
                        </p>
                        {step.subLabel && <span className={styles.subLabel}>{step.subLabel}</span>}
                        {step.bullets?.length > 0 && (
                          <ul className={styles.bulletList}>
                            {step.bullets.map((b, bIdx) => (
                              <li key={bIdx} className={styles.bulletItem}>
                                {b}
                              </li>
                            ))}
                          </ul>
                        )}
                        {step.note && <p className={styles.partNote}>{step.note}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Common Mistakes */}
              <section className={styles.sectionBlock}>
                <div className={styles.blockHeader}>
                  <h3 className={styles.sectionTitle}>{guide.mistakes.title}</h3>
                  <p className={styles.sectionIntro}>{guide.mistakes.intro}</p>
                </div>
                <div className={styles.mistakesGrid}>
                  {guide.mistakes.items.map((item) => (
                    <div key={item.title} className={styles.mistakeItem}>
                      <AlertCircle size={18} className={styles.mistakeIcon} aria-hidden="true" />
                      <p>
                        <strong>{item.title}</strong> {item.text}
                      </p>
                    </div>
                  ))}
                </div>
                {guide.mistakes.note && (
                  <p className={styles.partNote}>{guide.mistakes.note}</p>
                )}
              </section>

              {/* Frequently Asked Questions */}
              {guide.faqs?.length > 0 && (
                <section className={styles.sectionBlock}>
                  <div className={styles.blockHeader}>
                    <h3 className={styles.sectionTitle}>Frequently Asked Questions</h3>
                    <p className={styles.sectionIntro}>
                      Common questions businesses ask before starting {guide.serviceName.toLowerCase()}.
                    </p>
                  </div>
                  <div className={styles.faqList}>
                    {guide.faqs.map((faq, idx) => {
                      const isFaqOpen = openFaqIndex === idx;
                      return (
                        <div
                          key={faq.q}
                          className={`${styles.faqItem} ${isFaqOpen ? styles.faqItemOpen : ''}`}
                        >
                          <button
                            type="button"
                            className={styles.faqQuestion}
                            aria-expanded={isFaqOpen}
                            onClick={() => setOpenFaqIndex(isFaqOpen ? null : idx)}
                          >
                            <span className={styles.faqQuestionLeft}>
                              <span className={styles.faqNum}>Q{idx + 1}</span>
                              <span>{faq.q}</span>
                            </span>
                            <ChevronDown
                              size={18}
                              className={`${styles.faqChevron} ${isFaqOpen ? styles.faqChevronOpen : ''}`}
                              aria-hidden="true"
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {isFaqOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                                className={styles.faqAnswerWrap}
                              >
                                <p className={styles.faqAnswer}>{faq.a}</p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Closing Callout */}
              <section className={styles.closingBox}>
                <h3 className={styles.sectionTitle}>{guide.closing.title}</h3>
                {guide.closing.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className={styles.closingText}>
                    {paragraph}
                  </p>
                ))}
                <div className={styles.ctaRow}>
                  <button
                    type="button"
                    className={styles.ctaBtn}
                    onClick={() => {
                      onClose();
                      if (onStartProject) {
                        onStartProject(guide.serviceName);
                      }
                    }}
                  >
                    <span>Talk to Us</span>
                    <ArrowUpRight size={17} />
                  </button>
                </div>
              </section>
            </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ServiceGuideModal;

