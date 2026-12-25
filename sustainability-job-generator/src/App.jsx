import { useRef, useState } from 'react';
import SlotMachine from './components/SlotMachine/SlotMachine';
import ResultDisplay from './components/ResultDisplay/ResultDisplay';
import BackgroundSwitcher from './components/BackgroundSwitcher/BackgroundSwitcher';
import { useBackground } from './contexts/BackgroundContext';
import { nextBackground } from './data/backgroundImages';
import { INITIATIVE_NAME, INITIATIVE_URL } from './config';
import logoWhite from './assets/36sustainability-logo-white.svg';
import enjoyTheChange from './assets/enjoy-the-change.webp';
import './App.css';

const backgroundUrl = ({ filename }) => `${import.meta.env.BASE_URL}backgrounds/${filename}`;

function App() {
  const { backgroundCategory, setBackgroundCategory } = useBackground();
  const [currentResult, setCurrentResult] = useState({
    qualifier: '',
    specialization: '',
    role: ''
  });

  const [currentBackground, setCurrentBackground] = useState(() => nextBackground(backgroundCategory));
  const requestedBackground = useRef(null);

  // Swap only once the photo is loaded, otherwise the page flashes dark between two photos
  const selectBackground = async (category) => {
    const next = nextBackground(category);
    requestedBackground.current = next;
    setBackgroundCategory(category);
    const photo = new Image();
    photo.src = backgroundUrl(next);
    await photo.decode().catch(() => {});
    if (requestedBackground.current === next) setCurrentBackground(next);
  };

  const handleResultGenerated = (result) => {
    setCurrentResult(result);
  };

  const backgroundStyle = {
    backgroundImage: `url(${backgroundUrl(currentBackground)})`,
  };

  return (
    <div className="app">
      <div className="app-background" style={backgroundStyle}></div>
      <div className="app-overlay"></div>
      <div className="app-content">
        <img className="enjoy-flag" src={enjoyTheChange} width="480" height="233" alt="#EnjoyTheChange" />
        <div className="app-header">
          <h1>Neues Jahr,<br />neuer Job</h1>
          <p className="app-description">
            Das letzte Jahr war schwierig genug. Fürs neue Jahr suchen wir uns alle
            neue Jobbezeichnungen.
          </p>
        </div>

        <SlotMachine onResultGenerated={handleResultGenerated} />
        <ResultDisplay result={currentResult} background={currentBackground} />

        <footer className="initiative">
          <p>Eine Initiative von</p>
          <a href={INITIATIVE_URL} target="_blank" rel="noopener noreferrer">
            <img src={logoWhite} width="1709" height="242" alt={INITIATIVE_NAME} />
          </a>
          <p>Idee: Birgit Gahleitner, Umsetzung: Roman Mesicek</p>
          <p className="legal-links">
            <a className="terms-link" href={`${import.meta.env.BASE_URL}begriffe/`}>Woher kommen die Begriffe?</a>
            <a className="terms-link" href={`${import.meta.env.BASE_URL}fotos/`}>Woher kommen die Fotos?</a>
            <a href={`${INITIATIVE_URL}impressum/`} target="_blank" rel="noopener noreferrer">Impressum</a>
            <a href={`${INITIATIVE_URL}datenschutz/`} target="_blank" rel="noopener noreferrer">Datenschutz</a>
          </p>
        </footer>

        <div className="footer-section">
          <BackgroundSwitcher onSelect={selectBackground} />
          <div className="photo-credit">
            Foto:{' '}
            <a href={currentBackground?.photographerUrl} target="_blank" rel="noopener noreferrer">
              {currentBackground?.photographer}
            </a>
            {' / '}
            <a href={currentBackground?.unsplashUrl} target="_blank" rel="noopener noreferrer">
              Unsplash
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App
