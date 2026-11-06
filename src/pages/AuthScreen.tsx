import { useState, type FormEvent } from 'react';
import { useLocation, Navigate, useNavigate } from 'react-router';
import { ApiError } from '../lib/api';
import { useAuth } from '../state/authContext';
import '../styles/landing.css';
import '../styles/app.css';

type Mode = 'login' | 'register';

/** Connexion / création de compte — un seul bouton Braise (charte). */
export default function AuthScreen() {
  const { status, login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/app';

  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pseudo, setPseudo] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (status === 'authed') return <Navigate to={from} replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setError(null);
    setBusy(true);
    try {
      if (mode === 'login') {
        await login({ email, password });
      } else {
        await register({ email, password, pseudo });
      }
      navigate(from, { replace: true });
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Une erreur est survenue.',
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth">
      <section className="auth__panel">
        <p className="eyebrow">Ludik</p>
        <h1 className="auth__title">
          {mode === 'login' ? 'Content de te revoir' : 'Crée ton compte'}
        </h1>
        <p className="setup__lead">
          {mode === 'login'
            ? 'Retrouve tes listes, tes avis et tes variantes préférées.'
            : 'Un pseudo, un email, un mot de passe : c’est tout.'}
        </p>

        <div className="auth__tabs" role="tablist" aria-label="Connexion ou inscription">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'login'}
            className={`choice${mode === 'login' ? ' choice--on' : ''}`}
            onClick={() => {
              setMode('login');
              setError(null);
            }}
          >
            Se connecter
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'register'}
            className={`choice${mode === 'register' ? ' choice--on' : ''}`}
            onClick={() => {
              setMode('register');
              setError(null);
            }}
          >
            Créer un compte
          </button>
        </div>

        <form className="field auth__form" onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="field">
              <label className="field__label" htmlFor="auth-pseudo">
                Pseudo <span>*</span>
              </label>
              <input
                id="auth-pseudo"
                className="input"
                type="text"
                required
                minLength={2}
                maxLength={30}
                autoComplete="username"
                placeholder="Ton pseudonyme communautaire"
                value={pseudo}
                onChange={(event) => setPseudo(event.target.value)}
              />
            </div>
          )}

          <div className="field">
            <label className="field__label" htmlFor="auth-email">
              Email <span>*</span>
            </label>
            <input
              id="auth-email"
              className="input"
              type="email"
              required
              autoComplete="email"
              placeholder="prenom@exemple.fr"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="field">
            <label className="field__label" htmlFor="auth-password">
              Mot de passe <span>*</span>
            </label>
            <input
              id="auth-password"
              className="input"
              type="password"
              required
              autoComplete={
                mode === 'login' ? 'current-password' : 'new-password'
              }
              placeholder={
                mode === 'login' ? undefined : '10 caractères minimum'
              }
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          {error && (
            <p className="auth__error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn--braise auth__submit"
            disabled={busy}
          >
            {busy
              ? 'Un instant…'
              : mode === 'login'
                ? 'Se connecter'
                : 'Créer mon compte'}
          </button>
        </form>

        <p className="auth__footnote">
          Pseudonyme et avis restent publics ; ton email n’est jamais affiché.
        </p>
      </section>
    </main>
  );
}
