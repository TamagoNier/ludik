import { BookOpen, Dices, Users } from 'lucide-react';

const valueItems = [
  {
    icon: Dices,
    tone: 'purple',
    title: 'Recherche intelligente par tags',
    description:
      'Filtrez instantanément par durée, nombre de joueurs, ambiance ou niveau de complexité en moins de 2 minutes.',
  },
  {
    icon: BookOpen,
    tone: 'coral',
    title: 'Règles alternatives & variantes',
    description:
      "Accédez à des règles simplifiées pour débutants, rééquilibrées ou créées sur-mesure par la communauté.",
  },
  {
    icon: Users,
    tone: 'rust',
    title: 'Communauté & Ancrage Local',
    description:
      "Découvrez l'actualité des bar à jeux, ludothèques et événements partenaires autour de Toulon.",
  },
];

export default function ValueGrid() {
  return (
    <section className="landing-value-grid">
      {valueItems.map(({ icon: Icon, tone, title, description }) => (
        <article key={title} className="value-card">
          <div className={`value-card__icon value-card__icon--${tone}`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
      ))}
    </section>
  );
}
