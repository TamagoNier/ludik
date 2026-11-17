import { Link } from 'react-router';

/** Closing call to action: the app is open, go play. */
export default function JoinSection() {
  return (
    <section className="section join">
      <div className="join__panel">
        <h2 className="section__title">Prêt pour la prochaine soirée ?</h2>
        <p className="section__lead">
          Crée ton compte en trente secondes : tes favoris, tes listes et tes avis
          te suivent sur tous tes appareils.
        </p>
        <Link className="btn btn--ghost" to="/app">
          Ouvrir l’application
        </Link>
      </div>
    </section>
  );
}
