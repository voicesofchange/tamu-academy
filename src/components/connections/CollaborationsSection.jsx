import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { callConnections } from './connections-api';
import { useConnectionsText } from './connections-text';

const CONTENT = {
  heading: 'Collaborations',
  intro: 'Turn a connection into shared work: define a question or idea, agree what you want to produce, and keep your meetings, milestones, resources and reflections in one private workspace. Collaborations are always voluntary.',
  loading: 'Loading collaborations…',
  invitations: 'Invitations',
  mine: 'My collaborations',
  none: 'You are not part of any collaborations yet.',
  open: 'Open workspace',
  openLabel: 'Open the workspace for {title}',
  accept: 'Join',
  decline: 'Decline',
  with: 'With {names}',
  statusActive: 'Active',
  statusCompleted: 'Completed',
  statusArchived: 'Archived',
  published: 'Shared with members',
  newHeading: 'Start a Collaboration',
  needConnections: 'Collaborations are started with members you are already connected with. Connect with someone first.',
  title: 'Title',
  question: 'Shared question, idea or objective',
  outcome: 'Expected outcome',
  outcomeHint: 'For example: research notes, a recorded dialogue, a policy brief, a project sketch or a prototype.',
  timeframe: 'Timeframe',
  timeframeHint: 'For example: six weeks, or until the end of March.',
  framework: 'Use the optional six-week framework (four to six meetings)',
  frameworkHint: 'A light structure you can drop at any time. It is never required.',
  invite: 'Invite connections',
  create: 'Create Collaboration',
  creating: 'Creating…',
  privacy: 'Your workspace is private to its members. It is shared with other members only if every member agrees.',
};

export default function CollaborationsSection() {
  const { content: c } = useTranslatedContent('connections-collaborations', CONTENT);
  const { errorText } = useConnectionsText();
  const [data, setData] = useState(null);
  const [connections, setConnections] = useState([]);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ title: '', question: '', expectedOutcome: '', timeframe: '', framework: false, inviteIds: [] });
  const [busy, setBusy] = useState(false);

  const load = () => Promise.all([callConnections('listCollaborations'), callConnections('listConnections')])
    .then(([cols, conns]) => {
      setData(cols);
      const seen = new Map();
      for (const x of conns.accepted || []) seen.set(x.member.memberId, x.member);
      setConnections([...seen.values()]);
    })
    .catch(setError);
  useEffect(() => { load(); }, []);

  const statusLabel = (s) => ({ active: c.statusActive, completed: c.statusCompleted, archived: c.statusArchived }[s] || s);
  const respond = async (id, accept) => { try { await callConnections('respondCollaboration', { collaborationId: id, accept }); load(); } catch (e) { setError(e); } };
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const toggleInvite = (id) => setForm((f) => ({ ...f, inviteIds: f.inviteIds.includes(id) ? f.inviteIds.filter((x) => x !== id) : [...f.inviteIds, id] }));
  const create = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await callConnections('createCollaboration', { ...form, framework: form.framework ? 'six_week' : 'none' });
      setForm({ title: '', question: '', expectedOutcome: '', timeframe: '', framework: false, inviteIds: [] });
      load();
    } catch (err) { setError(err); } finally { setBusy(false); }
  };

  const card = (col, invite = false) => (
    <li key={col.id} className="tc-card">
      <h3 className="tc-h3 font-heading">{col.title}</h3>
      <ul className="tc-chips" style={{ marginBottom: '0.5rem' }}>
        <li className="tc-chip is-gold">{statusLabel(col.status)}</li>
        {col.published && <li className="tc-chip">{c.published}</li>}
      </ul>
      {col.question && <p className="tc-muted">{col.question}</p>}
      {col.memberNames && col.memberNames.length > 0 && <p className="tc-muted">{fillTemplate(c.with, { names: col.memberNames.join(', ') })}</p>}
      <div className="tc-row" style={{ marginTop: '0.6rem' }}>
        {invite ? (
          <>
            <button type="button" className="tc-btn" onClick={() => respond(col.id, true)}>{c.accept}</button>
            <button type="button" className="tc-btn is-ghost" onClick={() => respond(col.id, false)}>{c.decline}</button>
            <Link to={`/connections/collaborations/${col.id}`} className="tc-link">{c.open}</Link>
          </>
        ) : <Link to={`/connections/collaborations/${col.id}`} className="tc-btn is-ghost" aria-label={fillTemplate(c.openLabel, { title: col.title })}>{c.open}</Link>}
      </div>
    </li>
  );

  return (
    <section aria-labelledby="tc-collab-heading" className="tc-stack">
      <div>
        <h2 id="tc-collab-heading" className="tc-h2 font-heading">{c.heading}</h2>
        <p className="tc-p">{c.intro}</p>
      </div>
      {error && <p className="tc-notice is-error" role="alert">{errorText(error)}</p>}
      {!data && !error && <p className="tc-muted" role="status">{c.loading}</p>}
      {data && data.invitations.length > 0 && (
        <div><h3 className="tc-section-title">{c.invitations}</h3><ul className="tc-grid">{data.invitations.map((x) => card(x, true))}</ul></div>
      )}
      {data && (
        <div>
          <h3 className="tc-section-title">{c.mine}</h3>
          {data.collaborations.length === 0 ? <p className="tc-muted">{c.none}</p> : <ul className="tc-grid">{data.collaborations.map((x) => card(x))}</ul>}
        </div>
      )}

      <form onSubmit={create} className="tc-card" aria-labelledby="tc-collab-new">
        <h3 id="tc-collab-new" className="tc-h3 font-heading">{c.newHeading}</h3>
        {connections.length === 0 ? <p className="tc-muted">{c.needConnections}</p> : (
          <>
            <div className="tc-field"><label htmlFor="tc-c-title" className="tc-label">{c.title}</label><input id="tc-c-title" className="tc-input" value={form.title} onChange={set('title')} maxLength={140} required /></div>
            <div className="tc-field"><label htmlFor="tc-c-question" className="tc-label">{c.question}</label><textarea id="tc-c-question" className="tc-input" value={form.question} onChange={set('question')} maxLength={1500} /></div>
            <div className="tc-field"><label htmlFor="tc-c-outcome" className="tc-label">{c.outcome}</label><textarea id="tc-c-outcome" className="tc-input" value={form.expectedOutcome} onChange={set('expectedOutcome')} maxLength={1500} aria-describedby="tc-c-outcome-hint" /><span id="tc-c-outcome-hint" className="tc-hint">{c.outcomeHint}</span></div>
            <div className="tc-field"><label htmlFor="tc-c-time" className="tc-label">{c.timeframe}</label><input id="tc-c-time" className="tc-input" value={form.timeframe} onChange={set('timeframe')} maxLength={120} aria-describedby="tc-c-time-hint" /><span id="tc-c-time-hint" className="tc-hint">{c.timeframeHint}</span></div>
            <label className="tc-check"><input type="checkbox" checked={form.framework} onChange={(e) => setForm((f) => ({ ...f, framework: e.target.checked }))} /><span>{c.framework}<br /><span className="tc-hint">{c.frameworkHint}</span></span></label>
            <fieldset style={{ border: 0, padding: 0, margin: '0 0 1rem' }}>
              <legend className="tc-label" style={{ marginBottom: '0.4rem' }}>{c.invite}</legend>
              {connections.map((m) => (
                <label key={m.memberId} className="tc-check"><input type="checkbox" checked={form.inviteIds.includes(m.memberId)} onChange={() => toggleInvite(m.memberId)} /><span>{m.displayName}</span></label>
              ))}
            </fieldset>
            <p className="tc-hint">{c.privacy}</p>
            <button type="submit" className="tc-btn" disabled={busy || !form.title.trim() || form.inviteIds.length === 0}>{busy ? c.creating : c.create}</button>
          </>
        )}
      </form>
    </section>
  );
}
