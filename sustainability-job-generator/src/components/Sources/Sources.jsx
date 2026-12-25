import { qualifiers, specializations, roles, sources } from '../../data/jobTitleComponents';
import haltungUrl from '../../begriffe/1-haltung.txt?url&no-inline';
import fachgebietUrl from '../../begriffe/2-fachgebiet.txt?url&no-inline';
import rolleUrl from '../../begriffe/3-rolle.txt?url&no-inline';
import quellenUrl from '../../begriffe/quellen.txt?url&no-inline';
import './Sources.css';

const levels = [
  ['Haltung', qualifiers],
  ['Fachgebiet', specializations],
  ['Rolle', roles],
];
const files = [
  [haltungUrl, 'Haltung'],
  [fachgebietUrl, 'Fachgebiet'],
  [rolleUrl, 'Rolle'],
  [quellenUrl, 'Quellen'],
];

const Sources = () => (
  <main className="sources-page">
    <a className="back-link" href={import.meta.env.BASE_URL}>Zurück zum Generator</a>
    <h1>Woher kommen die Begriffe?</h1>
    <p>
      Inspiriert von diesen Quellen, ein paar Begriffe haben wir erfunden. Die Kombination übernimmt der
      Zufall.
    </p>

    {levels.map(([name, terms]) => (
      <section key={name}>
        <h2>{name}</h2>
        <p lang="en">{terms.join(', ')}</p>
      </section>
    ))}

    <section>
      <h2>Quellen</h2>
      <ul className="source-list">
        {sources.map(({ title, url }) => (
          <li key={title}>
            <a href={url} target="_blank" rel="noopener noreferrer">{title}</a>
          </li>
        ))}
      </ul>
    </section>

    <section>
      <h2>KI-Nutzung</h2>
      <p>
        KI hat uns beim Programmieren der Webseite (Vibe Coding), bei der Recherche der Quellen, mit
        Vorschlägen für Begriffe und Texte und beim Überprüfen der Begriffskombinationen unterstützt. Die
        Idee und die Auswahl der Begriffe stammen von Menschen.
      </p>
    </section>

    <section>
      <h2>Als Textdateien</h2>
      <p className="file-links">
        {files.map(([url, label]) => (
          <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}</a>
        ))}
      </p>
    </section>
  </main>
);

export default Sources;
