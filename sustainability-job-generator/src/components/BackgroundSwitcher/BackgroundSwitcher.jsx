import { Leaf, Heart, Briefcase } from 'lucide-react';
import { useBackground } from '../../contexts/BackgroundContext';
import './BackgroundSwitcher.css';

const categoryIcons = {
  eco: Leaf,
  social: Heart,
  business: Briefcase,
};

const categoryLabels = {
  eco: 'Natur',
  social: 'Menschen',
  business: 'Architektur',
};

function BackgroundSwitcher() {
  const { backgroundCategory, setBackgroundCategory, categories } = useBackground();

  return (
    <div className="background-switcher" role="radiogroup" aria-labelledby="background-label">
      <span id="background-label" className="background-label">Hintergrund wählen:</span>
      {categories.map((cat) => {
        const Icon = categoryIcons[cat];
        const isActive = backgroundCategory === cat;

        return (
          <button
            key={cat}
            className={`background-btn ${isActive ? 'active' : ''}`}
            onClick={() => setBackgroundCategory(cat)}
            role="radio"
            aria-checked={isActive}
            aria-label={`Hintergrund: ${categoryLabels[cat]}`}
            title={categoryLabels[cat]}
          >
            <Icon size={18} strokeWidth={2} />
          </button>
        );
      })}
    </div>
  );
}

export default BackgroundSwitcher;
