import React, { useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { callConnections } from './connections-api';
import { useConnectionsText } from './connections-text';

const CONTENT = {
  reason: 'Reason',
  choose: 'Choose a reason',
  details: 'What happened? (optional)',
  submit: 'Send Report',
  sending: 'Sending…',
  thanks: 'Thank you. An administrator will review your report. The member is not told who reported them.',
};

/** Report a member to the administrators. */
export default function ReportForm({ memberId, context = 'profile', contextId = '', onDone = () => {} }) {
  const { content: c } = useTranslatedContent('connections-report', CONTENT);
  const { common, errorText } = useConnectionsText();
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  const [state, setState] = useState({ busy: false, done: false, error: null });
  const id = `tc-report-${context}-${memberId}`;

  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, done: false, error: null });
    try {
      await callConnections('report', { memberId, reason, details, context, contextId });
      setState({ busy: false, done: true, error: null });
      setTimeout(onDone, 4000);
    } catch (err) { setState({ busy: false, done: false, error: err }); }
  };

  if (state.done) return <p className="tc-notice" role="status" style={{ marginTop: '0.75rem' }}>{c.thanks}</p>;
  return (
    <form onSubmit={submit} style={{ marginTop: '1rem' }}>
      <div className="tc-field">
        <label htmlFor={`${id}-reason`} className="tc-label">{c.reason}</label>
        <select id={`${id}-reason`} className="tc-input" value={reason} onChange={(e) => setReason(e.target.value)} required>
          <option value="">{c.choose}</option>
          {Object.keys(common.reasons || {}).map((k) => <option key={k} value={k}>{common.reasons[k]}</option>)}
        </select>
      </div>
      <div className="tc-field">
        <label htmlFor={`${id}-details`} className="tc-label">{c.details}</label>
        <textarea id={`${id}-details`} className="tc-input" value={details} onChange={(e) => setDetails(e.target.value)} maxLength={1000} />
      </div>
      {state.error && <p className="tc-notice is-error" role="alert">{errorText(state.error)}</p>}
      <button type="submit" className="tc-btn" disabled={state.busy || !reason}>{state.busy ? c.sending : c.submit}</button>
    </form>
  );
}
