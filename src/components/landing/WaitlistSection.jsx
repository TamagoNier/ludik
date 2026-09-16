import { CheckCircle2, Send } from 'lucide-react';

const gameStyles = [
  'Jeux d’ambiance',
  'Jeux de stratégie',
  'Jeux de rôle',
  'Jeux de figurines',
  'Jeux coopératifs',
  'Jeux familiaux',
];

const budgets = ['< 50€', '50€ - 150€', '150€+'];

export default function WaitlistSection({
  submitted,
  formData,
  handleSubmit,
  handleCheckboxChange,
  handleInputChange,
  setFormData,
}) {
  if (submitted) {
    return (
      <section id="waitlist" className="landing-waitlist">
        <div className="waitlist-panel">
          <div className="waitlist-success">
            <div className="waitlist-success__icon">
              <CheckCircle2 className="w-16 h-16" />
            </div>
            <h2>Merci pour votre inscription !</h2>
            <p>
              Votre avis nous aide directement à construire l'application. Vous recevrez une invitation prioritaire dès l'ouverture de la bêta.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="waitlist" className="landing-waitlist">
      <div className="waitlist-panel">
        <div className="waitlist-panel__header">
          <h2>Rejoignez l'aventure Ludik</h2>
          <p>
            Répondez à ce court questionnaire pour recevoir votre accès bêta exclusif en avant-première.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="waitlist-form">
          <div className="form-field">
            <label>Votre Email *</label>
            <input
              type="email"
              required
              placeholder="exemple@domaine.fr"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
            />
          </div>

          <div className="form-field">
            <label>Vous êtes plutôt...</label>
            <select
              value={formData.profileType}
              onChange={(e) => handleInputChange('profileType', e.target.value)}
            >
              <option value="joueur">Joueur passionné / occasionnel</option>
              <option value="etudiant">Étudiant (soirées jeux)</option>
              <option value="ludotheque">Ludothécaire / Responsable d'asso</option>
              <option value="boutique">Boutique / Éditeur de jeux</option>
            </select>
          </div>

          <div className="form-field">
            <label>Types de jeux recherchés (choix multiples)</label>
            <div className="choice-grid">
              {gameStyles.map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => handleCheckboxChange(style)}
                  className={`choice-option ${formData.gameStyles.includes(style) ? 'is-selected' : ''}`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field">
            <label>Budget annuel estimé en jeux de société</label>
            <div className="budget-grid">
              {budgets.map((budget) => (
                <button
                  type="button"
                  key={budget}
                  onClick={() => setFormData((prev) => ({ ...prev, annualBudget: budget }))}
                  className={`budget-option ${formData.annualBudget === budget ? 'is-selected' : ''}`}
                >
                  {budget}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="landing-submit-button">
            <Send className="w-5 h-5" />
            Valider mon inscription
          </button>
        </form>
      </div>
    </section>
  );
}
