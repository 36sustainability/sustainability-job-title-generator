import { useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Shuffle, RotateCw } from 'lucide-react';
import SlotReel from './SlotReel';
import { qualifiers, specializations, roles, generateJobTitle } from '../../data/jobTitleComponents';
import { NEW_YEAR } from '../../config';
import './SlotMachine.css';

const SlotMachine = ({ onResultGenerated }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [results, setResults] = useState({
    qualifier: '',
    specialization: '',
    role: ''
  });
  const completedReels = useRef(0);

  const startSpin = useCallback(() => {
    if (isSpinning) return;

    setIsSpinning(true);
    completedReels.current = 0;

    // Generate new random results
    const newResults = generateJobTitle();
    setResults(newResults);

    // Clear previous result immediately when starting spin
    onResultGenerated({
      qualifier: '',
      specialization: '',
      role: ''
    });
  }, [isSpinning, onResultGenerated]);

  const handleReelComplete = useCallback(() => {
    completedReels.current += 1;
    if (completedReels.current === 3) {
      setIsSpinning(false);
      // Notify parent component only when all reels have stopped
      onResultGenerated(results);
    }
  }, [results, onResultGenerated]);

  const resetMachine = () => {
    if (isSpinning) return;

    setResults({
      qualifier: '',
      specialization: '',
      role: ''
    });
    completedReels.current = 0;
    onResultGenerated({
      qualifier: '',
      specialization: '',
      role: ''
    });
  };

  return (
    <div className="slot-machine" role="region" aria-label="Jobbezeichnungs-Generator">
      <motion.div
        className="slot-machine-frame"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="machine-header">
          <p id="slot-instructions">Was steht {NEW_YEAR} auf deiner Visitenkarte?</p>
        </div>

        <div className="reels-container" role="group" aria-labelledby="slot-instructions">
          <div className="reel-wrapper">
            <div className="reel-label">Haltung</div>
            <SlotReel
              items={qualifiers}
              isSpinning={isSpinning}
              finalResult={results.qualifier}
              onSpinComplete={handleReelComplete}
              spinDuration={1200}
              delay={0}
            />
          </div>

          <div className="reel-wrapper">
            <div className="reel-label">Fachgebiet</div>
            <SlotReel
              items={specializations}
              isSpinning={isSpinning}
              finalResult={results.specialization}
              onSpinComplete={handleReelComplete}
              spinDuration={1500}
              delay={150}
            />
          </div>

          <div className="reel-wrapper">
            <div className="reel-label">Rolle</div>
            <SlotReel
              items={roles}
              isSpinning={isSpinning}
              finalResult={results.role}
              onSpinComplete={handleReelComplete}
              spinDuration={1800}
              delay={300}
            />
          </div>
        </div>

        <div className="controls">
          <motion.button
            className="spin-button primary"
            onClick={startSpin}
            disabled={isSpinning}
            aria-label={isSpinning ? "Jobbezeichnung wird gezogen, bitte warten" : "Neue Jobbezeichnung ziehen"}
            aria-busy={isSpinning}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isSpinning ? (
              <>
                <RotateCcw className="spinning" size={18} />
                Walzen laufen
              </>
            ) : (
              <>
                <Shuffle size={18} />
                Jobbezeichnung ziehen
              </>
            )}
          </motion.button>

          {(results.qualifier || results.specialization || results.role) && !isSpinning && (
            <motion.button
              className="reset-button secondary"
              onClick={resetMachine}
              aria-label="Zurücksetzen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <RotateCw size={16} />
              Zurücksetzen
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default SlotMachine;
