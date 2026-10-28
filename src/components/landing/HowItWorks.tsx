import type { ReactNode } from 'react';

interface Step {
  number: string;
  title: string;
  text: string;
  demo: ReactNode;
}

const steps: Step[] = [
  {
    number: 'Étape 1',
    title: 'Qui est là ?',
    text: 'Nombre de joueurs, niveau, temps disponible. Trois réglages, dix secondes, pas de compte à créer.',
    demo: (
      <div className="step__demo">
        <div className="step__chips">
          <span className="chip chip--on">6 joueurs</span>
          <span className="chip chip--on">Débutants</span>
          <span className="chip chip--on">45 min</span>
        </div>
      </div>
    ),
  },
  {
    number: 'Étape 2',
    title: 'Ludik propose',
    text: 'Des jeux classés pour cette configuration précise, avec la preuve sociale de groupes qui y ont vraiment joué.',
    demo: (
      <div className="step__demo step__demo--list">
        <div className="mini-row">
          <span className="mini-row__cover">J1</span>
          <span className="mini-row__text">
            <strong>Just One</strong>
            <span>Top à 6 débutants</span>
          </span>
        </div>
        <div className="mini-row">
          <span className="mini-row__cover mini-row__cover--alt">C</span>
          <span className="mini-row__text">
            <strong>Codenames</strong>
            <span>Bien en équipes</span>
          </span>
        </div>
      </div>
    ),
  },
  {
    number: 'Étape 3',
    title: 'On choisit ses règles',
    text: 'Officielles, simplifiées ou variantes de la communauté. Créditées à leurs auteurs, lisibles pendant la partie.',
    demo: (
      <div className="step__demo step__demo--rules">
        <div className="rule-tabs">
          <span className="rule-tab rule-tab--on">Simplifiées</span>
          <span className="rule-tab">Officielles</span>
        </div>
        <p className="rule-credit">par @clem_ludo</p>
      </div>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="section steps" id="parcours">
      <div className="section__head">
        <p className="eyebrow">Le parcours</p>
        <h2 className="section__title">Trois écrans, et on joue.</h2>
        <p className="section__lead">
          Pas de catalogue interminable à parcourir. On part de la seule chose qui
          compte : les personnes autour de la table.
        </p>
      </div>

      <ol className="steps__grid">
        {steps.map((step) => (
          <li className="step" key={step.number}>
            <span className="step__number">{step.number}</span>
            <h3 className="step__title">{step.title}</h3>
            <p className="step__text">{step.text}</p>
            {step.demo}
          </li>
        ))}
      </ol>
    </section>
  );
}
