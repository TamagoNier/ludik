import { BookOpen, Dices, ListChecks } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface ValueItem {
  icon: LucideIcon;
  tone: 'ink' | 'braise' | 'violet';
  title: string;
  description: string;
}

const valueItems: ValueItem[] = [
  {
    icon: Dices,
    tone: 'ink',
    title: 'Le filtre, c’est le groupe',
    description:
      'Nombre de joueurs, niveau, temps disponible : les résultats sont classés pour la table qui est devant vous, pas pour un catalogue abstrait.',
  },
  {
    icon: BookOpen,
    tone: 'braise',
    title: 'Des règles qui se transmettent',
    description:
      'Résumés officiels, versions simplifiées pour débutants et variantes de joueurs. Chaque contribution est créditée à son auteur.',
  },
  {
    icon: ListChecks,
    tone: 'violet',
    title: 'Vos listes, vos avis',
    description:
      'Tes favoris et autant de listes que tu veux. Des avis contextualisés par configuration, comme Letterboxd pour le cinéma.',
  },
];

export default function ValueGrid() {
  return (
    <section className="section values" id="pourquoi">
      <div className="section__head section__head--left">
        <p className="eyebrow">La différence</p>
        <h2 className="section__title">Pensé pour la soirée, pas pour la collection.</h2>
      </div>

      <div className="values__grid">
        {valueItems.map(({ icon: Icon, tone, title, description }) => (
          <article className="value" key={title}>
            <span className={`value__icon value__icon--${tone}`} aria-hidden="true">
              <Icon size={24} strokeWidth={2} />
            </span>
            <h3 className="value__title">{title}</h3>
            <p className="value__text">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
