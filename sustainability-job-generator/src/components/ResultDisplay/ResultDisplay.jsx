import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SharePanel from '../SharePanel/SharePanel';
import './ResultDisplay.css';

const ResultDisplay = ({ result, background }) => {
  const fullTitle = result.qualifier && result.specialization && result.role
    ? `${result.qualifier} ${result.specialization} ${result.role}`
    : '';

  // On phones the result appears below the fold
  const resultRef = useRef(null);
  useEffect(() => {
    if (!fullTitle) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    resultRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, [fullTitle]);

  return (
    <>
      {/* Screen reader announcement - always in DOM */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {fullTitle && `Deine neue Jobbezeichnung: ${fullTitle}`}
      </div>

      <div ref={resultRef} className="result-anchor" />
      <AnimatePresence>
        {fullTitle && (
          <motion.div
            className="result-display"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <h3 className="result-title">Deine neue Jobbezeichnung</h3>

            <motion.div
              className="generated-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.3 }}
            >
              <div className="full-title" lang="en">{fullTitle}</div>
            </motion.div>

            <SharePanel title={fullTitle} background={background} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ResultDisplay;
