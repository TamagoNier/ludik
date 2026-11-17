import { useEffect, useState } from 'react';
import { CalendarDays, MapPin } from 'lucide-react';
import { fetchEvents, formatEventDate, type ApiEvent } from '../../lib/api';

/** Upcoming events posted by the admins (empty until the first one). */
export default function EventsSection() {
  const [events, setEvents] = useState<ApiEvent[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchEvents()
      .then((rows) => {
        if (!cancelled) setEvents(rows);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="section events" id="evenements">
      <div className="section__head section__head--left">
        <p className="eyebrow">Événements</p>
        <h2 className="section__title">Venir jouer avec nous</h2>
        <p className="section__lead">
          Soirées jeux, tests en ludothèque, rencontres : les rendez-vous de la
          bêta, autour de Toulon.
        </p>
      </div>

      {events && events.length > 0 ? (
        <ul className="events__grid">
          {events.map((event) => (
            <li className="event" key={event.id}>
              <p className="event__date">
                <CalendarDays size={16} aria-hidden="true" />
                {formatEventDate(event.startsAt)}
              </p>
              <h3 className="event__title">{event.title}</h3>
              <p className="event__place">
                <MapPin size={16} aria-hidden="true" />
                {event.location}
              </p>
              {event.description && <p className="event__text">{event.description}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <div className="events__empty">
          <p>
            {failed
              ? 'Les événements ne sont pas disponibles pour le moment.'
              : events === null
                ? 'Chargement des événements…'
                : 'Pas encore d’événement prévu. Les prochaines soirées jeux apparaîtront ici.'}
          </p>
        </div>
      )}
    </section>
  );
}
