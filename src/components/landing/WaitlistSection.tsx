import { CheckCircle2, Send } from 'lucide-react';
import type { Dispatch, FormEvent, SetStateAction } from 'react';

export interface WaitlistFormData {
  email: string;
  profileType: string;
  gameStyles: string[];
  annualBudget: string;
  playFrequency: string;
}

interface WaitlistSectionProps {
  submitted: boolean;
  formData: WaitlistFormData;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
  handleCheckboxChange: (style: string) => void;
  handleInputChange: <K extends keyof WaitlistFormData>(
    field: K,
    value: WaitlistFormData[K],
  ) => void;
  setFormData: Dispatch<SetStateAction<WaitlistFormData>>;
}

const gameStyles = [
  'Jeux d’ambiance',
  'Jeux de stratégie',
  'Jeux de rôle',
  'Jeux de figurines',
  'Jeux coopératifs',
  'Jeux familiaux',
];

const budgets = ['< 50€', '50€ - 150€', '150€+'];

const frequencies = [
  { value: 'hebdo', label: 'Chaque semaine' },
  { value: 'mensuel', label: 'Chaque mois' },
  { value: 'occasionnel', label: 'Quelques fois par an' },
];

export default function WaitlistSection({
  submitted,
  formData,
  handleSubmit,
  handleCheckboxChange,
  handleInputChange,
  setFormData,
}: WaitlistSectionProps) {
  if (submitted) {
    return (
      <section className="waitlist" id="waitlist">
        <div className="waitlist__panel">
          <div className="success">
            <span className="success__icon" aria-hidden="true">
              <CheckCircle2 size={56} strokeWidth={1.8} />
            </span>
            <h2>Merci, c’est noté.</h2>
            <p>
              Votre réponse nous aide à construire la première version. Vous recevrez
              une invitation prioritaire dès l’ouverture de la bêta à Toulon.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="waitlist" id="waitlist">
      <div className="waitlist__panel">
        <div className="waitlist__head">
          <p className="eyebrow">Accès anticipé</p>
          <h2 className="section__title">Rejoignez la bêta de Ludik.</h2>
          <p className="section__lead">
            Cinq questions, trente secondes. Les réponses servent directement à choisir
            les premiers jeux de la base.
          </p>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <div className="form__row">
            <div className="field">
              <label className="field__label" htmlFor="email">
                Votre email <span aria-hidden="true">*</span>
              </label>
              <input
                className="input"
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="prenom@exemple.fr"
                value={formData.email}
                onChange={(event) => handleInputChange('email', event.target.value)}
              />
            </div>

            <div className="field">
              <label className="field__label" htmlFor="profile">
                Vous êtes plutôt…
              </label>
              <select
                className="input"
                id="profile"
                name="profile"
                value={formData.profileType}
                onChange={(event) => handleInputChange('profileType', event.target.value)}
              >
                <option value="joueur">Joueur passionné / occasionnel</option>
                <option value="etudiant">Étudiant (soirées jeux)</option>
                <option value="ludotheque">Ludothécaire / responsable d’asso</option>
                <option value="boutique">Boutique / éditeur de jeux</option>
              </select>
            </div>
          </div>

          <div className="field">
            <span className="field__label" id="freq-label">
              Vous jouez à quelle fréquence ?
            </span>
            <div className="chips" role="group" aria-labelledby="freq-label">
              {frequencies.map((frequency) => {
                const selected = formData.playFrequency === frequency.value;
                return (
                  <button
                    className={`choice${selected ? ' choice--on' : ''}`}
                    type="button"
                    key={frequency.value}
                    aria-pressed={selected}
                    onClick={() => handleInputChange('playFrequency', frequency.value)}
                  >
                    {frequency.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="field">
            <span className="field__label" id="styles-label">
              Quels types de jeux vous attirent ? (plusieurs choix)
            </span>
            <div className="chips" role="group" aria-labelledby="styles-label">
              {gameStyles.map((style) => {
                const selected = formData.gameStyles.includes(style);
                return (
                  <button
                    className={`choice${selected ? ' choice--on' : ''}`}
                    type="button"
                    key={style}
                    aria-pressed={selected}
                    onClick={() => handleCheckboxChange(style)}
                  >
                    {style}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="field">
            <span className="field__label" id="budget-label">
              Budget annuel en jeux de société
            </span>
            <div className="chips" role="group" aria-labelledby="budget-label">
              {budgets.map((budget) => {
                const selected = formData.annualBudget === budget;
                return (
                  <button
                    className={`choice${selected ? ' choice--on' : ''}`}
                    type="button"
                    key={budget}
                    aria-pressed={selected}
                    onClick={() => setFormData((prev) => ({ ...prev, annualBudget: budget }))}
                  >
                    {budget}
                  </button>
                );
              })}
            </div>
          </div>

          <button className="btn btn--braise form__submit" type="submit">
            <Send size={18} strokeWidth={2.2} aria-hidden="true" />
            Valider mon inscription
          </button>

          <p className="form__note">
            Pas de spam, désinscription en un clic. Données hébergées en Europe, conformément
            au RGPD.
          </p>
        </form>
      </div>
    </section>
  );
}
