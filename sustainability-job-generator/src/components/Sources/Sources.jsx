import { qualifiers, specializations, roles, sources } from '../../data/jobTitleComponents';
import haltungUrl from '../../begriffe/1-haltung.txt?url&no-inline';
import fachgebietUrl from '../../begriffe/2-fachgebiet.txt?url&no-inline';
import rolleUrl from '../../begriffe/3-rolle.txt?url&no-inline';
import quellenUrl from '../../begriffe/quellen.txt?url&no-inline';
import promptUrl from '../../begriffe/rechercheprompt.txt?url&no-inline';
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
  [promptUrl, 'Rechercheprompt'],
];

const Sources = () => (
  <details className="sources-section">
    <summary>Woher kommen die Begriffe?</summary>
    <p>
      Inspiriert von diesen Quellen, ein paar Begriffe haben wir erfunden. Die Kombination übernimmt der
      Zufall.
    </p>

    {levels.map(([name, terms]) => (
      <section key={name}>
        <h3>{name}</h3>
        <p lang="en">{terms.join(', ')}</p>
      </section>
    ))}

    <section>
      <h3>Quellen</h3>
      <ul className="source-list">
        {sources.map(({ title, url }) => (
          <li key={title}>
            <a href={url} target="_blank" rel="noopener noreferrer">{title}</a>
          </li>
        ))}
      </ul>
    </section>

    <section>
      <h3>Als Textdateien</h3>
      <p className="file-links">
        {files.map(([url, label]) => (
          <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}</a>
        ))}
      </p>
    </section>
  </details>
);

export default Sources;
