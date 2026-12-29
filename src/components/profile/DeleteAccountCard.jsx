import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useTranslation } from '@/lib/i18n';
import { fillTemplate } from '@/lib/i18n/fill-template';

/**
 * DeleteAccountCard — lets a signed-in learner delete their Tamu Academy
 * account and its data (Google Play requires an in-app path).
 *
 * The learner reads what is deleted and kept, types the email address on
 * the account and confirms. The deleteMyAccount function checks the email
 * against the session again, deletes the data and then the account; the
 * learner is then signed out and taken to /delete-account?deleted=1.
 * Strings come from the static dictionaries so the flow is translated even
 * when machine translation is unavailable.
 */

export const SUPPORT_EMAIL = 'info@sustainthevoices.org';

const ERRORS = {
  confirmation_required: 'accountDeletion.errorRequired',
  email_mismatch: 'accountDeletion.errorMismatch',
  admin_account: 'accountDeletion.errorAdmin',
};

export function DeletionLists({ t }) {
  const list = (titleKey, keys) => (
    <div style={{ marginBottom: '1.25rem' }}>
      <h3 className="font-body" style={S.listTitle}>{t(titleKey)}</h3>
      <ul className="font-body" style={S.list}>
        {keys.map((k) => <li key={k} style={{ marginBottom: '0.35rem' }}>{t(`accountDeletion.${k}`)}</li>)}
      </ul>
    </div>
  );
  return (
    <>
      {list('accountDeletion.deletedTitle', ['deleted1', 'deleted2', 'deleted3', 'deleted4', 'deleted5'])}
      {list('accountDeletion.keptTitle', ['kept1', 'kept2'])}
    </>
  );
}

export default function DeleteAccountCard({ email }) {
  const { t } = useTranslation();
  const [typed, setTyped] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    if (busy) return;
    if (!typed.trim()) {
      setError(t(ERRORS.confirmation_required));
      return;
    }
    setBusy(true);
    setError('');
    try {
      const res = await base44.functions.invoke('deleteMyAccount', { confirmEmail: typed });
      if (!res?.data?.deleted) throw new Error('not_deleted');
      base44.auth.logout(`${window.location.origin}/delete-account?deleted=1`);
    } catch (err) {
      const code = err?.response?.data?.error;
      setError(ERRORS[code] ? t(ERRORS[code]) : fillTemplate(t('accountDeletion.errorGeneric'), { email: SUPPORT_EMAIL }));
      setBusy(false);
    }
  };

  return (
    <div style={S.card}>
      <p className="font-body" style={S.body}>{t('accountDeletion.intro')}</p>
      <DeletionLists t={t} />
      <form onSubmit={submit} noValidate>
        <label htmlFor="delete-account-email" className="font-body" style={S.label}>
          {fillTemplate(t('accountDeletion.confirmLabel'), { email: email || '' })}
        </label>
        <input
          id="delete-account-email"
          type="email"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          value={typed}
          onChange={(e) => { setTyped(e.target.value); if (error) setError(''); }}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? 'delete-account-error' : undefined}
          disabled={busy}
          className="font-body"
          style={S.input}
        />
        {error && (
          <p id="delete-account-error" role="alert" className="font-body" style={S.error}>{error}</p>
        )}
        <button type="submit" disabled={busy} aria-busy={busy} className="font-body" style={{ ...S.button, opacity: busy ? 0.7 : 1 }}>
          {busy ? t('accountDeletion.deleting') : t('accountDeletion.deleteButton')}
        </button>
      </form>
    </div>
  );
}

const S = {
  card: { maxWidth: '640px', padding: '1.5rem', border: '1px solid rgba(232,120,91,0.45)', borderRadius: '4px', backgroundColor: 'rgba(232,120,91,0.05)' },
  body: { color: 'rgba(243,234,216,0.85)', fontSize: '0.95rem', lineHeight: 1.75, marginBottom: '1.25rem' },
  listTitle: { color: '#f8f0df', fontSize: '0.95rem', fontWeight: 500, marginBottom: '0.5rem' },
  list: { color: 'rgba(243,234,216,0.8)', fontSize: '0.92rem', lineHeight: 1.6, paddingLeft: '1.2rem', listStyle: 'disc', margin: 0 },
  label: { display: 'block', color: '#f8f0df', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '0.5rem', overflowWrap: 'anywhere' },
  input: { width: '100%', maxWidth: '420px', minHeight: '48px', padding: '0.6rem 0.8rem', fontSize: '1rem', color: '#f8f0df', backgroundColor: 'rgba(243,234,216,0.04)', border: '1px solid rgba(243,234,216,0.35)', borderRadius: '3px', boxSizing: 'border-box' },
  error: { color: '#ffb4a2', fontSize: '0.9rem', lineHeight: 1.6, marginTop: '0.6rem' },
  button: { display: 'block', marginTop: '1rem', minHeight: '48px', padding: '0.7rem 1.4rem', fontSize: '0.95rem', fontWeight: 500, color: '#1a0f0a', backgroundColor: '#f2a58e', border: 'none', borderRadius: '3px', cursor: 'pointer' },
};
