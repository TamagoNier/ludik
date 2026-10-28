import { Check, Minus, X } from 'lucide-react';

interface ComparisonRow {
  name: string;
  values: Array<boolean | string>;
  highlight?: boolean;
}

const columns = ['Base FR', 'Avis', 'Listes', 'Règles alt.', 'Par groupe'];

const rows: ComparisonRow[] = [
  { name: 'BoardGameGeek', values: [false, true, true, false, false] },
  { name: 'Myludo', values: [true, true, true, false, false] },
  { name: 'Tric Trac', values: [true, 'Critiques', false, false, false] },
  { name: 'Board Game Arena', values: [false, 'Peu', false, false, false] },
  { name: 'Ludik', values: [true, true, true, true, true], highlight: true },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <span className="compare__yes">
        <Check size={18} strokeWidth={2.6} aria-hidden="true" />
        <span className="sr-only">Oui</span>
      </span>
    );
  }

  if (value === false) {
    return (
      <span className="compare__no">
        <X size={16} strokeWidth={2.4} aria-hidden="true" />
        <span className="sr-only">Non</span>
      </span>
    );
  }

  if (value) {
    return <span className="compare__partial">{value}</span>;
  }

  return <Minus size={16} aria-hidden="true" />;
}

export default function Comparison() {
  return (
    <section className="section compare" id="pourquoi">
      <div className="section__head section__head--left">
        <p className="eyebrow">Pourquoi Ludik</p>
        <h2 className="section__title">
          Les autres classent les jeux. Nous classons les soirées.
        </h2>
        <p className="section__lead">
          Les bases existantes filtrent par type ou par durée. Aucune ne note un jeu
          selon le groupe avec qui on joue, ni ne partage de règles modifiées.
        </p>
      </div>

      <div
        className="compare__scroll"
        role="region"
        aria-label="Tableau comparatif des solutions"
        tabIndex={0}
      >
        <table className="compare__table">
          <caption className="sr-only">
            Comparaison des fonctionnalités de Ludik avec les solutions existantes
          </caption>
          <thead>
            <tr>
              <th scope="col">Solution</th>
              {columns.map((column) => (
                <th scope="col" key={column}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr className={row.highlight ? 'is-ludik' : undefined} key={row.name}>
                <th scope="row">{row.name}</th>
                {row.values.map((value, index) => (
                  <td key={`${row.name}-${columns[index]}`}>
                    <Cell value={value} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="compare__hint">Faites défiler le tableau pour voir toutes les colonnes.</p>

      <p className="compare__source">
        Source : état de l’art LDK-EA-001, septembre 2026. « Par groupe » = recommandation
        et avis selon la configuration de joueurs.
      </p>
    </section>
  );
}
