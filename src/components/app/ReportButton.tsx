import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Flag } from 'lucide-react';
import { ApiError, reportPost, type ReportTarget } from '../../lib/api';

/** Mirrors the API rule: a short written reason keeps drive-by spam out of the queue. */
const REASON_MIN = 10;
const REASON_MAX = 500;

interface ReportButtonProps {
  targetType: ReportTarget;
  targetId: string;
}

/**
 * Flags a published post. Opens a dialog where the reporter explains what is
 * wrong; only then does the post reach the admin queue.
 */
export default function ReportButton({ targetType, targetId }: ReportButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  if (sent) {
    return <span className="report__done">Signalé, merci</span>;
  }

  const trimmed = reason.trim();
  const tooShort = trimmed.length < REASON_MIN;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (tooShort) return;
    setSending(true);
    setError('');
    try {
      await reportPost(targetType, targetId, trimmed);
      setOpen(false);
      setSent(true);
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Erreur inattendue.');
    } finally {
      setSending(false);
    }
  };

  const dialogId = `report-${targetId}`;

  return (
    <>
      <button
        className="report__button"
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <Flag size={14} aria-hidden="true" /> Signaler
      </button>
      <dialog
        ref={dialogRef}
        className="report__dialog"
        aria-labelledby={`${dialogId}-title`}
        onClose={() => setOpen(false)}
      >
        <form className="report__form" onSubmit={(event) => void handleSubmit(event)}>
          <h2 className="report__title" id={`${dialogId}-title`}>
            Signaler ce message
          </h2>
          <p className="report__lead">
            Explique en quelques mots ce qui pose problème. Un admin lira ton
            message avant de décider.
          </p>
          <div className="field">
            <label className="field__label" htmlFor={`${dialogId}-reason`}>
              Pourquoi ce message pose problème ?
            </label>
            <textarea
              id={`${dialogId}-reason`}
              className="publish__input publish__input--area"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              rows={4}
              minLength={REASON_MIN}
              maxLength={REASON_MAX}
              placeholder="Ex. publicité, propos insultants, hors sujet…"
              required
            />
            <span className="publish__hint">
              {tooShort
                ? `Encore ${REASON_MIN - trimmed.length} caractère${REASON_MIN - trimmed.length > 1 ? 's' : ''} minimum.`
                : `${trimmed.length} / ${REASON_MAX}`}
            </span>
          </div>
          {error && (
            <p className="report__error" role="alert">
              {error}
            </p>
          )}
          <div className="report__actions">
            <button
              className="btn btn--ghost"
              type="button"
              onClick={() => setOpen(false)}
            >
              Annuler
            </button>
            <button className="btn btn--ghost report__send" type="submit" disabled={tooShort || sending}>
              Envoyer le signalement
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
