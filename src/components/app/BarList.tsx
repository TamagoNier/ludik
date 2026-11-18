import type { Bar } from '../../lib/collectionStats';

/** Horizontal bars in plain CSS: label, bar, value. */
export default function BarList({ title, bars }: { title: string; bars: Bar[] }) {
  const max = Math.max(1, ...bars.map((bar) => bar.value));
  return (
    <div className="stat-block">
      <h2 className="game__section-title">{title}</h2>
      {bars.length === 0 ? (
        <p className="stat-block__empty">Rien à afficher pour l’instant.</p>
      ) : (
        <ul className="bars">
          {bars.map((bar) => (
            <li className="bars__row" key={bar.label}>
              <span className="bars__label">{bar.label}</span>
              <span className="bars__track" aria-hidden="true">
                <span className="bars__fill" style={{ width: `${(bar.value / max) * 100}%` }} />
              </span>
              <span className="bars__value">{bar.value}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
