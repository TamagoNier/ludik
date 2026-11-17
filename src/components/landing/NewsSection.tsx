import { BETA_NEWS } from '../../data/news';

/** "Actu de la bêta": what is happening with the Toulon beta. */
export default function NewsSection() {
  return (
    <section className="section news" id="actu">
      <div className="section__head section__head--left">
        <p className="eyebrow">Actu de la bêta</p>
        <h2 className="section__title">Ce qui se passe à Toulon</h2>
      </div>
      <ul className="news__grid">
        {BETA_NEWS.map((item) => (
          <li className="news__item" key={item.title}>
            <p className="news__date">{item.date}</p>
            <h3 className="news__title">{item.title}</h3>
            <p className="news__text">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
