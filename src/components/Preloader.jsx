import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import BugsCreationLogo from './BugsCreationLogo';
import styles from './Preloader.module.css';

const TAGLINE = 'WE CREATE WHAT PEOPLE REMEMBER';

const Preloader = ({ targetRef, onLogoDocked, onComplete }) => {
  // inkPhase: 'tracing' -> 'filling' -> 'solid' (during flight)
  const [inkPhase, setInkPhase] = useState('tracing');
  const [phase, setPhase] = useState('intro'); // 'intro' | 'flying' | 'done'
  const [flightDelta, setFlightDelta] = useState({ x: 0, y: 0, scale: 1 });

  const logoBoxRef = useRef(null);
  const hasStartedFlight = useRef(false);
  const hasCompleted = useRef(false);

  const finishIntro = useCallback(() => {
    if (hasCompleted.current) return;
    hasCompleted.current = true;
    setPhase('done');
    if (onLogoDocked) onLogoDocked();
    if (onComplete) onComplete();
  }, [onLogoDocked, onComplete]);

  const startFlight = useCallback(() => {
    if (hasStartedFlight.current) return;
    hasStartedFlight.current = true;

    // Ensure the flying mark is crisp solid ink before takeoff
    setInkPhase('solid');

    const startEl = logoBoxRef.current;
    const targetEl = targetRef?.current;

    if (!startEl || !targetEl) {
      finishIntro();
      return;
    }

    const startRect = startEl.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();

    if (startRect.height === 0 || targetRect.height === 0) {
      finishIntro();
      return;
    }

    const startCenterX = startRect.left + startRect.width / 2;
    const startCenterY = startRect.top + startRect.height / 2;
    const targetCenterX = targetRect.left + targetRect.width / 2;
    const targetCenterY = targetRect.top + targetRect.height / 2;

    setFlightDelta({
      x: targetCenterX - startCenterX,
      y: targetCenterY - startCenterY,
      scale: targetRect.height / startRect.height,
    });
    setPhase('flying');
  }, [targetRef, finishIntro]);

  useEffect(() => {
    // Phase 1 (0 - 1.05s): Ink outline traces B, U, GS badge & antennae
    // Phase 2 (1.05s - 1.75s): Liquid ink wash floods the traced contours
    const fillTimer = setTimeout(() => {
      setInkPhase('filling');
    }, 1050);

    // Phase 3 (1.88s): Solid inked logo glides into the Header logo slot
    const flightTimer = setTimeout(() => {
      startFlight();
    }, 1880);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        startFlight();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(fillTimer);
      clearTimeout(flightTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [startFlight]);

  if (phase === 'done') return null;

  const isFlying = phase === 'flying';

  return (
    <div
      className={styles.overlay}
      onClick={startFlight}
      role="status"
      aria-label="Loading Bugs Creation"
    >
      <motion.div
        className={styles.backdrop}
        initial={{ opacity: 1 }}
        animate={{ opacity: isFlying ? 0 : 1 }}
        transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1], delay: isFlying ? 0.12 : 0 }}
      />

      <motion.div
        className={styles.ambientGlow}
        initial={{ opacity: 0.4, scale: 0.85 }}
        animate={
          isFlying
            ? { opacity: 0, scale: 1.15 }
            : inkPhase === 'filling'
              ? { opacity: 1, scale: 1.05 }
              : { opacity: 0.75, scale: 0.95 }
        }
        transition={{ duration: 0.45 }}
      />

      <div className={styles.centerStage}>
        <motion.div
          ref={logoBoxRef}
          className={styles.logoBox}
          initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          animate={
            isFlying
              ? { x: flightDelta.x, y: flightDelta.y, scale: flightDelta.scale }
              : { x: 0, y: 0, scale: 1 }
          }
          transition={{
            duration: 0.72,
            ease: [0.76, 0, 0.24, 1],
          }}
          onAnimationComplete={() => {
            if (isFlying) {
              finishIntro();
            }
          }}
        >
          <BugsCreationLogo
            height="clamp(68px, 13vw, 126px)"
            variant="christmas"
            inkTrace
            inkPhase={inkPhase}
            className={styles.logoSvg}
          />
        </motion.div>

        <motion.div
          className={styles.taglineWrap}
          initial={{ opacity: 0, y: 6 }}
          animate={
            isFlying
              ? { opacity: 0, y: -8 }
              : { opacity: 1, y: 0 }
          }
          transition={{ duration: isFlying ? 0.2 : 0.45, delay: isFlying ? 0 : 0.45 }}
        >
          <p className={styles.tagline}>{TAGLINE}</p>
          <div className={styles.inkLineTrack} aria-hidden="true">
            <motion.div
              className={styles.inkLineFill}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.65, ease: [0.42, 0, 0.2, 1] }}
            />
          </div>
        </motion.div>
      </div>

      <motion.span
        className={styles.skipHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: isFlying ? 0 : 0.65 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        Click anywhere to skip
      </motion.span>
    </div>
  );
};

export default Preloader;
