import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './SlotReel.css';

const SlotReel = ({ items, isSpinning, finalResult, onSpinComplete, spinDuration = 2000, delay = 0 }) => {
  const [currentItems, setCurrentItems] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasSettled, setHasSettled] = useState(false);
  const intervalRef = useRef(null);

  // Initialize with 3 visible items
  useEffect(() => {
    if (items && items.length > 0) {
      const initialItems = [
        items[items.length - 1],
        items[0],
        items[1]
      ];
      setCurrentItems(initialItems);
    }
  }, [items]);

  useEffect(() => {
    if (isSpinning && items && items.length > 0) {
      // Reset settled state when starting to spin
      setHasSettled(false);

      // Start spinning after delay
      setTimeout(() => {
        setIsAnimating(true);
        let currentIndex = 0;

        intervalRef.current = setInterval(() => {
          currentIndex = (currentIndex + 1) % items.length;
          const prevIndex = (currentIndex - 1 + items.length) % items.length;
          const nextIndex = (currentIndex + 1) % items.length;

          setCurrentItems([
            items[prevIndex],
            items[currentIndex],
            items[nextIndex]
          ]);
        }, 100);

        // Stop spinning and show final result
        setTimeout(() => {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
          }

          const finalIndex = items.findIndex(item => item === finalResult);
          if (finalIndex !== -1) {
            const prevIndex = (finalIndex - 1 + items.length) % items.length;
            const nextIndex = (finalIndex + 1) % items.length;

            setCurrentItems([
              items[prevIndex],
              items[finalIndex],
              items[nextIndex]
            ]);
          }

          setIsAnimating(false);
          setHasSettled(true);
          onSpinComplete();

          // Reset settled state after animation completes
          setTimeout(() => setHasSettled(false), 600);
        }, spinDuration - delay);
      }, delay);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isSpinning, items, finalResult, spinDuration, delay, onSpinComplete]);

  return (
    <div className={`slot-reel ${hasSettled ? 'settled' : ''}`}>
      <div className="slot-reel-window">
        <div className="slot-reel-gradient-top"></div>
        <div className="slot-reel-gradient-bottom"></div>

        <AnimatePresence mode="sync">
          <motion.div
            className={`reel-items-container ${hasSettled ? 'settled' : ''}`}
            animate={isAnimating ? {
              y: [0, -60, 0],
              transition: {
                duration: 0.1,
                repeat: Infinity,
                ease: "linear"
              }
            } : { y: 0 }}
          >
            {currentItems.map((item, index) => (
              <motion.div
                key={`${item}-${index}-${Date.now()}`}
                className={`reel-item ${index === 1 ? 'active' : ''}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <span>{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SlotReel;