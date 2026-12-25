import { backgroundCategories, getBackgroundsByCategory } from '../../data/backgroundImages';
import '../Sources/Sources.css';
import './Photos.css';

const Photos = () => (
  <main className="sources-page">
    <a className="back-link" href={import.meta.env.BASE_URL}>Zurück zum Generator</a>
    <h1>Woher kommen die Fotos?</h1>
    <p>Alle Fotos stammen von Unsplash. Ein Klick auf ein Foto führt zur Seite der Fotograf*innen.</p>

    {backgroundCategories.map((category) => {
      const { id, label, Icon } = category;
      return (
        <section key={id}>
          <h2 className="photo-heading"><Icon size={24} aria-hidden="true" /><span className="sr-only">{label}</span></h2>
          <div className="photo-grid">
            {getBackgroundsByCategory(id).map(({ filename, photographer, photographerUrl }) => (
              <a key={filename} href={photographerUrl} target="_blank" rel="noopener noreferrer" title={photographer}>
                <img
                  src={`${import.meta.env.BASE_URL}backgrounds/thumbs/${filename}`}
                  width="320"
                  height="320"
                  alt={`Foto von ${photographer}, zur Seite auf Unsplash`}
                />
              </a>
            ))}
          </div>
        </section>
      );
    })}
  </main>
);

export default Photos;
