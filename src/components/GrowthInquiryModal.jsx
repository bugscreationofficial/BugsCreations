import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ArrowUpRight } from 'lucide-react';
import styles from './GrowthInquiryModal.module.css';

const QUESTIONS = [
  'Why is my business not growing despite investing in marketing?',
  'How can I get more customers for my business?',
  'How can I generate quality leads through advertising?',
  'Does my business need a professional website?',
];

const GrowthInquiryModal = ({ isOpen, onClose }) => {
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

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

  const toggleQuestion = (question) => {
    setError('');
    setSelectedQuestions((prev) =>
      prev.includes(question)
        ? prev.filter((item) => item !== question)
        : [...prev, question]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedMessage = message.trim();

    if (selectedQuestions.length === 0 && !trimmedMessage) {
      setError('Please select at least one question or write a message.');
      return;
    }

    const parts = ['Hello! I have a question about growing my business.'];

    if (selectedQuestions.length > 0) {
      const formattedQuestions = selectedQuestions
        .map((q, idx) => `${idx + 1}. ${q}`)
        .join('\n');
      parts.push(`*Selected Question${selectedQuestions.length > 1 ? 's' : ''}:*\n${formattedQuestions}`);
    }

    if (trimmedMessage) {
      parts.push(`*Message:*\n${trimmedMessage}`);
    }

    const url = `https://wa.me/919778186821?text=${encodeURIComponent(parts.join('\n\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');

    setSelectedQuestions([]);
    setMessage('');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className={styles.modalOverlay}>
          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className={styles.modalContent}
            role="dialog"
            aria-modal="true"
            aria-labelledby="growth-modal-title"
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              className={styles.closeBtn}
              onClick={onClose}
              aria-label="Close popup"
            >
              <X size={20} />
            </button>

            <span className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              Quick Strategy Check
            </span>

            <h2 className={styles.title} id="growth-modal-title">
              Need Help Growing <span className={styles.highlight}>Your Business?</span>
            </h2>
            <p className={styles.subtitle}>
              Tick any question below or write your own message to connect with us on WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.questionList} role="group" aria-label="Business growth questions">
                {QUESTIONS.map((question, idx) => {
                  const isSelected = selectedQuestions.includes(question);
                  return (
                    <button
                      key={question}
                      type="button"
                      role="checkbox"
                      aria-checked={isSelected}
                      className={`${styles.questionOption} ${isSelected ? styles.selected : ''}`}
                      onClick={() => toggleQuestion(question)}
                    >
                      <span className={styles.checkboxBox} aria-hidden="true">
                        {isSelected && <Check size={14} strokeWidth={3} />}
                      </span>
                      <span className={styles.questionText}>
                        <span className={styles.questionNum}>0{idx + 1}.</span>
                        {question}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="growth-custom-message">Your Message (Optional)</label>
                <textarea
                  id="growth-custom-message"
                  name="message"
                  rows="3"
                  value={message}
                  onChange={(e) => {
                    setError('');
                    setMessage(e.target.value);
                  }}
                  placeholder="Or type your own question here..."
                />
              </div>

              {error && (
                <p className={styles.errorText} role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className={styles.submitBtn}>
                <span>Submit</span>
                <ArrowUpRight size={17} />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GrowthInquiryModal;
