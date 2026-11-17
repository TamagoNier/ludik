import { useEffect, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { groupConfigLabel, type GroupConfig } from '../types/group';
import { RULE_VARIANT_KIND_LABELS, type RuleVariantKind } from '../types/game';
import { GAMES } from '../data/games';
import { RULES } from '../data/rules';
import { useAppState } from '../state/appState';
import { useAuth } from '../state/authContext';
import ReportButton from '../components/app/ReportButton';
import { fetchRulePosts, type ApiRulePost } from '../lib/api';

interface LocationState {
  config: GroupConfig;
}

type RuleTab = 'officiel' | 'simplifie' | 'variantes';

const TABS: Array<{ id: RuleTab; label: string }> = [
  { id: 'officiel', label: 'Officielles' },
  { id: 'simplifie', label: 'Simplifiées' },
  { id: 'variantes', label: 'Variantes' },
];

/** Écran 3 — « Les règles » : trois onglets, lecture pendant la partie. */
export default function RulesScreen() {
  const { gameId } = useParams<{ gameId: string }>();
  const location = useLocation();
  // Le store est la source ; le state de navigation garde les deep-links (D010).
  const store = useAppState();
  const config =
    (location.state as LocationState | null)?.config ?? store.config;
  const game = GAMES.find((candidate) => candidate.id === gameId);
  const rules = game ? RULES[game.id] : undefined;
  // Onglet contextuel : les groupes débutants arrivent directement sur la version courte.
  const [activeTab, setActiveTab] = useState<RuleTab>(
    config.level === 'debutants' ? 'simplifie' : 'officiel',
  );
  const [reading, setReading] = useState(false);
  const { user } = useAuth();
  const [posts, setPosts] = useState<ApiRulePost[]>([]);
  const gameKey = game?.id;
  useEffect(() => {
    if (!gameKey) return;
    let cancelled = false;
    fetchRulePosts(gameKey)
      .then((rows) => {
        if (!cancelled) setPosts(rows);
      })
      .catch(() => {
        // Community rules are a bonus: the team summary stays readable offline.
      });
    return () => {
      cancelled = true;
    };
  }, [gameKey]);
  const communityShort = posts.filter((post) => post.kind === 'simplifie');
  const communityVariants = posts.filter((post) => post.kind !== 'simplifie');

  if (!game) {
    return (
      <section className="rules">
        <p className="eyebrow">Étape 3 / 3</p>
        <h1 className="setup__title">Jeu introuvable</h1>
        <p className="rules__config">Ce jeu n’est pas encore dans la base d’amorçage.</p>
        <Link className="btn btn--ghost" to="/app">
          Recommencer
        </Link>
      </section>
    );
  }

  if (!rules) {
    return (
      <section className="rules">
        <p className="eyebrow">Étape 3 / 3</p>
        <h1 className="setup__title">{game.title}</h1>
        <p className="rules__config">{groupConfigLabel(config)}</p>
        <div className="rules__stub">
          <p>
            Pas encore de résumé pour ce jeu : l’équipe écrit d’abord la base
            d’amorçage, les contributions s’ouvriront à la bêta.
          </p>
        </div>
        <Link className="btn btn--ghost" to="/app/resultats" state={{ config }}>
          Revenir aux résultats
        </Link>
      </section>
    );
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    const index = TABS.findIndex((tab) => tab.id === activeTab);
    let next: number;
    switch (event.key) {
      case 'ArrowRight':
        next = (index + 1) % TABS.length;
        break;
      case 'ArrowLeft':
        next = (index + TABS.length - 1) % TABS.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = TABS.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActiveTab(TABS[next].id);
    document.getElementById(`rules-tab-${TABS[next].id}`)?.focus();
  };

  return (
    <section className={reading ? 'rules rules--reading' : 'rules'}>
      <p className="eyebrow">Étape 3 / 3</p>
      <h1 className="setup__title">{game.title}</h1>
      {!reading && <p className="rules__config">{groupConfigLabel(config)}</p>}

      <div
        className="rules__tabs"
        role="tablist"
        aria-label="Version des règles"
        onKeyDown={handleTabKeyDown}
      >
        {TABS.map((tab) => {
          const selected = tab.id === activeTab;
          return (
            <button
              className="rules-tab"
              type="button"
              key={tab.id}
              role="tab"
              id={`rules-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`rules-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'officiel' && (
        <div
          className="rules__panel"
          id="rules-panel-officiel"
          role="tabpanel"
          aria-labelledby="rules-tab-officiel"
          tabIndex={0}
        >
          {rules.officiel.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <p className="rules__disclaimer">
            Résumé rédigé par l’équipe Ludik — jamais la copie du livret.
          </p>
        </div>
      )}

      {activeTab === 'simplifie' && (
        <div
          className="rules__panel"
          id="rules-panel-simplifie"
          role="tabpanel"
          aria-labelledby="rules-tab-simplifie"
          tabIndex={0}
        >
          <p className="rules__credit">par l’équipe Ludik</p>
          <ol className="rules__steps">
            {rules.simplifie.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
          {communityShort.map((post) => (
            <article className="rules__variant" key={post.id}>
              <span className="rules__variant-kind">Version de la communauté</span>
              <h3>{post.title}</h3>
              <ol className="rules__steps">
                {post.body.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
              <CommunityCredit post={post} viewerId={user?.id} />
            </article>
          ))}
        </div>
      )}

      {activeTab === 'variantes' && (
        <div
          className="rules__panel"
          id="rules-panel-variantes"
          role="tabpanel"
          aria-labelledby="rules-tab-variantes"
          tabIndex={0}
        >
          {communityVariants.length === 0 ? (
            <p className="rules__disclaimer">
              Pas encore de variante : sois le premier à la publier.
            </p>
          ) : (
            <div className="rules__variants">
              {communityVariants.map((post) => (
                <article className="rules__variant" key={post.id}>
                  <span className="rules__variant-kind">
                    {RULE_VARIANT_KIND_LABELS[post.kind as RuleVariantKind]}
                  </span>
                  <h3>{post.title}</h3>
                  {post.body.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                  <CommunityCredit post={post} viewerId={user?.id} />
                </article>
              ))}
            </div>
          )}
          <Link className="rules__publish" to={`/app/publier/${game.id}`}>
            Publier une variante
          </Link>
        </div>
      )}

      <div className="rules__action">
        <button
          className="btn btn--braise"
          type="button"
          onClick={() => setReading((prev) => !prev)}
        >
          {reading ? 'Terminer la lecture' : 'C’est parti'}
        </button>
        {!reading && (
          <Link className="setup__back" to="/app/resultats" state={{ config }}>
            Revenir aux résultats
          </Link>
        )}
      </div>
    </section>
  );
}


function CommunityCredit({ post, viewerId }: { post: ApiRulePost; viewerId?: string }) {
  return (
    <div className="game__review-bottom">
      <p className="rules__credit">par @{post.author.pseudo}</p>
      {post.author.id !== viewerId && <ReportButton targetType="rule" targetId={post.id} />}
    </div>
  );
}
