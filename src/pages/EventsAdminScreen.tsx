import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router';
import { CalendarDays, MapPin, Trash2 } from 'lucide-react';
import {
  ApiError,
  createEvent,
  deleteEvent,
  fetchAllEvents,
  formatEventDate,
  type ApiEvent,
} from '../lib/api';

function message(caught: unknown): string {
  return caught instanceof ApiError ? caught.message : 'Erreur inattendue.';
}

/** Admin view: post event cards (date, place) shown on the home page. */
export default function EventsAdminScreen() {
  const [events, setEvents] = useState<ApiEvent[] | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [sending, setSending] = useState(false);
  const [version, setVersion] = useState(0);
  // Fixed when the screen opens: enough to flag past events.
  const [now] = useState(() => Date.now());
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetchAllEvents()
      .then((rows) => {
        if (!cancelled) setEvents(rows);
      })
      .catch((caught: unknown) => {
        if (!cancelled) setError(message(caught));
      });
    return () => {
      cancelled = true;
    };
  }, [version]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setSending(true);
    setError('');
    setNotice('');
    try {
      // Local date and time typed by the admin, sent as an ISO instant.
      const startsAt = new Date(`${date}T${time}`).toISOString();
      await createEvent({ title: title.trim(), description: description.trim(), startsAt, location: location.trim() });
      setTitle('');
      setDescription('');
      setNotice('Événement publié sur la page d’accueil.');
      setVersion((value) => value + 1);
    } catch (caught) {
      setError(message(caught));
    } finally {
      setSending(false);
    }
  };

  const handleDelete = async (item: ApiEvent): Promise<void> => {
    if (!window.confirm(`Supprimer « ${item.title} » de la page d’accueil ?`)) return;
    try {
      await deleteEvent(item.id);
      setNotice('Événement supprimé.');
      setVersion((value) => value + 1);
    } catch (caught) {
      setError(message(caught));
    }
  };

  return (
    <section className="moderation">
      <p className="eyebrow">Admin</p>
      <h1 className="setup__title">Événements</h1>
      <p className="setup__lead">
        Les cartes publiées ici apparaissent dans la section Événements de la{' '}
        <Link className="moderation__game" to="/#evenements">
          page d’accueil
        </Link>
        , jusqu’au jour de l’événement.
      </p>

      <form className="game__form" onSubmit={(event) => void handleSubmit(event)}>
        <div className="field">
          <label className="field__label" htmlFor="event-title">
            Titre
          </label>
          <input
            id="event-title"
            className="publish__input"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Ex. Soirée jeux d’ambiance"
            maxLength={80}
            required
          />
        </div>
        <div className="events-admin__row">
          <div className="field">
            <label className="field__label" htmlFor="event-date">
              Date
            </label>
            <input
              id="event-date"
              className="publish__input"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="event-time">
              Heure
            </label>
            <input
              id="event-time"
              className="publish__input"
              type="time"
              value={time}
              onChange={(event) => setTime(event.target.value)}
              required
            />
          </div>
        </div>
        <div className="field">
          <label className="field__label" htmlFor="event-location">
            Lieu
          </label>
          <input
            id="event-location"
            className="publish__input"
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Ex. Ludothèque du centre, Toulon"
            maxLength={120}
            required
          />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="event-description">
            Description (facultatif)
          </label>
          <textarea
            id="event-description"
            className="publish__input publish__input--area"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={3}
            maxLength={400}
            placeholder="Programme, public, inscription…"
          />
        </div>
        {error && (
          <p className="report__error" role="alert">
            {error}
          </p>
        )}
        {notice && (
          <p className="moderation__notice" role="status">
            {notice}
          </p>
        )}
        <button className="btn btn--braise" type="submit" disabled={sending}>
          Publier l’événement
        </button>
      </form>

      <h2 className="game__section-title">Événements publiés</h2>
      {events === null ? (
        <p className="setup__lead">Chargement…</p>
      ) : events.length === 0 ? (
        <div className="results__empty">
          <p>Aucun événement pour l’instant : la section reste vide sur l’accueil.</p>
        </div>
      ) : (
        <ul className="moderation__queue">
          {events.map((item) => {
            const past = new Date(item.startsAt).getTime() < now;
            return (
              <li className={`game__review${past ? ' game__review--pending' : ''}`} key={item.id}>
                <div className="game__review-top">
                  <span className="game__review-config">{item.title}</span>
                  {past && <span className="game__review-pending">Passé</span>}
                  <button
                    className="listes__tool"
                    type="button"
                    aria-label={`Supprimer ${item.title}`}
                    onClick={() => void handleDelete(item)}
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </div>
                <p className="moderation__context events-admin__meta">
                  <CalendarDays size={14} aria-hidden="true" /> {formatEventDate(item.startsAt)}
                </p>
                <p className="moderation__context events-admin__meta">
                  <MapPin size={14} aria-hidden="true" /> {item.location}
                </p>
                {item.description && <p className="game__review-comment">{item.description}</p>}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
