import { useBackground } from '../../contexts/BackgroundContext';
import { backgroundCategories } from '../../data/backgroundImages';
import './BackgroundSwitcher.css';

// Every click asks for another photo, also on the active category
function BackgroundSwitcher({ onSelect }) {
  const { backgroundCategory } = useBackground();

  return (
    <div className="background-switcher" role="group" aria-labelledby="background-label">
      <span id="background-label" className="background-label">Hintergrund wählen:</span>
      {backgroundCategories.map((category) => {
        const { id, label, Icon } = category;
        return (
          <button
            key={id}
            type="button"
            className={`background-btn ${backgroundCategory === id ? 'active' : ''}`}
            onClick={() => onSelect(id)}
            aria-pressed={backgroundCategory === id}
            aria-label={`Hintergrund: ${label}, neues Foto`}
            title={label}
          >
            <Icon size={18} strokeWidth={2} />
          </button>
        );
      })}
    </div>
  );
}

export default BackgroundSwitcher;
