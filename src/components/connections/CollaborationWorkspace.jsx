import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { useTranslation } from '@/lib/i18n';
import { callConnections } from './connections-api';
import { useConnectionsText } from './connections-text';

const CONTENT = {
  back: 'All collaborations',
  loading: 'Loading workspace…',
  invitedHeading: 'You have been invited to this collaboration',
  join: 'Join',
  decline: 'Decline',
  members: 'Members',
  invited: 'Invited',
  question: 'Shared question, idea or objective',
  outcome: 'Expected outcome',
  timeframe: 'Timeframe',
  edit: 'Edit details',
  saveDetails: 'Save details',
  cancel: 'Cancel',
  title: 'Title',
  frameworkOn: 'Using the optional six-week framework',
  frameworkGuide: 'The six-week framework suggests four to six meetings: agree your question and roles, gather ideas and sources, develop the work, share drafts, refine, and reflect on what you made and learned. Use as much or as little of it as helps.',
  scheduleHeading: 'Schedule framework meetings',
  scheduleCount: 'Number of meetings',
  scheduleStart: 'First meeting date',
  schedule: 'Add meetings',
  meetingTitle: 'Meeting {n}',
  sections: { meeting: 'Meetings', milestone: 'Milestones', resource: 'Resources', work: 'Completed work', reflection: 'Reflections' },
  empty: 'Nothing here yet.',
  addHeading: 'Add to the workspace',
  kind: 'Type',
  itemTitle: 'Title',
  itemBody: 'Notes',
  itemUrl: 'Link (optional)',
  itemDate: 'Date (optional)',
  add: 'Add',
  done: 'Done',
  markDone: 'Mark "{title}" as done',
  remove: 'Remove',
  removeLabel: 'Remove "{title}"',
  addedBy: 'Added by {name}',
  inviteHeading: 'Invite more connections',
  invite: 'Send invitations',
  completeHeading: 'Completion and reflection',
  summary: 'Closing summary: what you made, and what you learned together',
  saveSummary: 'Save summary',
  markComplete: 'Mark collaboration as completed',
  reopen: 'Reopen collaboration',
  publishHeading: 'Sharing with other members',
  publishText: 'This collaboration stays private unless every member agrees to share it. When everyone agrees, its title, question and expected outcome appear on your profiles for other Connections members.',
  consent: 'I agree to share this collaboration with other members',
  consentCount: '{count} of {total} members agree.',
  isPublished: 'Shared with members.',
  notPublished: 'Private to members of this collaboration.',
  leave: 'Leave collaboration',
  leaveConfirm: 'Leave this collaboration? You will lose access to its workspace.',
  saved: 'Saved.',
};

export default function CollaborationWorkspace({ collaborationId }) {
  const { content: c } = useTranslatedContent('connections-workspace', CONTENT);
  const { common, errorText } = useConnectionsText();
  const { language } = useTranslation();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState('');
  const [editing, setEditing] = useState(false);
  const [details, setDetails] = useState({});
  const [item, setItem] = useState({ kind: 'milestone', title: '', body: '', url: '', dueDate: '' });
  const [schedule, setSchedule] = useState({ count: 4, startDate: '' });
  const [invite, setInvite] = useState([]);
  const [summary, setSummary] = useState('');
  const [left, setLeft] = useState(false);

  const load = () => callConnections('getCollaboration', { collaborationId }).then((r) => {
    setData(r.collaboration);
    setSummary(r.collaboration.reflectionSummary || '');
    setDetails({ title: r.collaboration.title, question: r.collaboration.question, expectedOutcome: r.collaboration.expectedOutcome, timeframe: r.collaboration.timeframe });
  }).catch(setError);
  useEffect(() => { load(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [collaborationId]);

  const run = async (fn, msg = '') => {
    setError(null);
    setNotice('');
    try { await fn(); await load(); if (msg) setNotice(msg); } catch (e) { setError(e); }
  };
  const update = (fields) => run(() => callConnections('updateCollaboration', { collaborationId, ...fields }), c.saved);

  if (left) return <p className="tc-notice" role="status"><Link to="/connections/collaborations" className="tc-link">{c.back}</Link></p>;
  if (error && !data) return <div><p className="tc-notice is-error" role="alert">{errorText(error)}</p><Link to="/connections/collaborations" className="tc-link">{c.back}</Link></div>;
  if (!data) return <p className="tc-muted" role="status">{c.loading}</p>;

  const formatDate = (iso) => { try { return new Date(iso).toLocaleDateString(language || undefined, { year: 'numeric', month: 'short', day: 'numeric' }); } catch (_) { return iso; } };
  const sectionNames = c.sections || CONTENT.sections;

  if (!data.isMember) {
    return (
      <section className="tc-card" aria-labelledby="tc-ws-invite">
        <h2 id="tc-ws-invite" className="tc-h2 font-heading">{c.invitedHeading}</h2>
        <h3 className="tc-h3 font-heading">{data.title}</h3>
        {data.question && <p className="tc-p">{data.question}</p>}
        {data.expectedOutcome && <p className="tc-muted">{data.expectedOutcome}</p>}
        <p className="tc-muted">{data.members.map((m) => m.displayName).join(', ')}</p>
        <div className="tc-row">
          <button type="button" className="tc-btn" onClick={() => run(() => callConnections('respondCollaboration', { collaborationId, accept: true }))}>{c.join}</button>
          <button type="button" className="tc-btn is-ghost" onClick={() => run(async () => { await callConnections('respondCollaboration', { collaborationId, accept: false }); setLeft(true); })}>{c.decline}</button>
        </div>
      </section>
    );
  }

  const addItem = (e) => { e.preventDefault(); run(async () => { await callConnections('addItem', { collaborationId, ...item, dueDate: item.dueDate || '' }); setItem({ kind: item.kind, title: '', body: '', url: '', dueDate: '' }); }); };
  const addMeetings = (e) => {
    e.preventDefault();
    const titles = Array.from({ length: schedule.count }, (_, i) => fillTemplate(c.meetingTitle, { n: i + 1 }));
    run(() => callConnections('scheduleMeetings', { collaborationId, startDate: schedule.startDate, titles }));
  };
  const leave = () => {
    // eslint-disable-next-line no-alert
    if (!window.confirm(c.leaveConfirm)) return;
    run(async () => { await callConnections('leaveCollaboration', { collaborationId }); setLeft(true); });
  };

  return (
    <article aria-labelledby="tc-ws-title" className="tc-stack">
      <p><Link to="/connections/collaborations" className="tc-link">← {c.back}</Link></p>
      {error && <p className="tc-notice is-error" role="alert">{errorText(error)}</p>}
      {notice && <p className="tc-notice" role="status">{notice}</p>}

      <div className="tc-card">
        {editing ? (
          <form onSubmit={(e) => { e.preventDefault(); update(details).then(() => setEditing(false)); }}>
            <div className="tc-field"><label htmlFor="tc-ws-t" className="tc-label">{c.title}</label><input id="tc-ws-t" className="tc-input" value={details.title} onChange={(e) => setDetails((d) => ({ ...d, title: e.target.value }))} maxLength={140} required /></div>
            <div className="tc-field"><label htmlFor="tc-ws-q" className="tc-label">{c.question}</label><textarea id="tc-ws-q" className="tc-input" value={details.question} onChange={(e) => setDetails((d) => ({ ...d, question: e.target.value }))} maxLength={1500} /></div>
            <div className="tc-field"><label htmlFor="tc-ws-o" className="tc-label">{c.outcome}</label><textarea id="tc-ws-o" className="tc-input" value={details.expectedOutcome} onChange={(e) => setDetails((d) => ({ ...d, expectedOutcome: e.target.value }))} maxLength={1500} /></div>
            <div className="tc-field"><label htmlFor="tc-ws-f" className="tc-label">{c.timeframe}</label><input id="tc-ws-f" className="tc-input" value={details.timeframe} onChange={(e) => setDetails((d) => ({ ...d, timeframe: e.target.value }))} maxLength={120} /></div>
            <div className="tc-row"><button type="submit" className="tc-btn">{c.saveDetails}</button><button type="button" className="tc-link" onClick={() => setEditing(false)}>{c.cancel}</button></div>
          </form>
        ) : (
          <>
            <div className="tc-between">
              <h2 id="tc-ws-title" className="tc-h2 font-heading" style={{ margin: 0 }}>{data.title}</h2>
              <button type="button" className="tc-link" onClick={() => setEditing(true)}>{c.edit}</button>
            </div>
            {data.question && <><p className="tc-section-title">{c.question}</p><p className="tc-p" style={{ whiteSpace: 'pre-wrap' }}>{data.question}</p></>}
            {data.expectedOutcome && <><p className="tc-section-title">{c.outcome}</p><p className="tc-p" style={{ whiteSpace: 'pre-wrap' }}>{data.expectedOutcome}</p></>}
            {data.timeframe && <><p className="tc-section-title">{c.timeframe}</p><p className="tc-p">{data.timeframe}</p></>}
          </>
        )}
        <p className="tc-section-title">{c.members}</p>
        <ul className="tc-chips">{data.members.map((m) => <li key={m.memberId} className="tc-chip" style={{ display: 'inline-flex', gap: '0.4rem', alignItems: 'center' }}>{m.displayName}</li>)}</ul>
        {data.invited && data.invited.length > 0 && (<><p className="tc-section-title">{c.invited}</p><ul className="tc-chips">{data.invited.map((m) => <li key={m.memberId} className="tc-chip">{m.displayName}</li>)}</ul></>)}
      </div>

      {data.framework === 'six_week' && (
        <div className="tc-card">
          <h3 className="tc-h3 font-heading">{c.frameworkOn}</h3>
          <p className="tc-p">{c.frameworkGuide}</p>
          <form onSubmit={addMeetings} className="tc-row" style={{ alignItems: 'flex-end' }}>
            <div className="tc-field" style={{ margin: 0 }}>
              <label htmlFor="tc-ws-count" className="tc-label">{c.scheduleCount}</label>
              <select id="tc-ws-count" className="tc-input" value={schedule.count} onChange={(e) => setSchedule((s) => ({ ...s, count: Number(e.target.value) }))}>
                {[4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div className="tc-field" style={{ margin: 0 }}>
              <label htmlFor="tc-ws-start" className="tc-label">{c.scheduleStart}</label>
              <input id="tc-ws-start" type="date" className="tc-input" value={schedule.startDate} onChange={(e) => setSchedule((s) => ({ ...s, startDate: e.target.value }))} required />
            </div>
            <button type="submit" className="tc-btn is-ghost">{c.schedule}</button>
          </form>
        </div>
      )}

      {['meeting', 'milestone', 'resource', 'work', 'reflection'].map((kind) => {
        const items = data.items.filter((i) => i.kind === kind);
        return (
          <section key={kind} className="tc-card" aria-labelledby={`tc-ws-${kind}`}>
            <h3 id={`tc-ws-${kind}`} className="tc-h3 font-heading">{sectionNames[kind]}</h3>
            {items.length === 0 ? <p className="tc-muted">{c.empty}</p> : (
              <ul className="tc-list">
                {items.map((i) => (
                  <li key={i.id}>
                    <div className="tc-between">
                      <label className="tc-check" style={{ margin: 0 }}>
                        {(kind === 'meeting' || kind === 'milestone') && <input type="checkbox" checked={i.done} onChange={(e) => run(() => callConnections('updateItem', { itemId: i.id, done: e.target.checked }))} aria-label={fillTemplate(c.markDone, { title: i.title })} />}
                        <span className={i.done ? 'tc-done' : ''}><strong>{i.title}</strong>{i.dueDate && <> · {formatDate(i.dueDate)}</>}</span>
                      </label>
                      {(i.mine || data.isCreator) && <button type="button" className="tc-link" onClick={() => run(() => callConnections('deleteItem', { itemId: i.id }))} aria-label={fillTemplate(c.removeLabel, { title: i.title })}>{c.remove}</button>}
                    </div>
                    {i.body && <p className="tc-p" style={{ whiteSpace: 'pre-wrap', margin: '0.35rem 0 0' }}>{i.body}</p>}
                    {i.url && <p style={{ margin: '0.3rem 0 0' }}><a href={i.url} target="_blank" rel="noopener noreferrer nofollow ugc" className="tc-link">{i.url}</a></p>}
                    {i.authorName && <p className="tc-hint" style={{ margin: '0.3rem 0 0' }}>{fillTemplate(c.addedBy, { name: i.authorName })}</p>}
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}

      <form onSubmit={addItem} className="tc-card" aria-labelledby="tc-ws-add">
        <h3 id="tc-ws-add" className="tc-h3 font-heading">{c.addHeading}</h3>
        <div className="tc-filters">
          <div className="tc-field" style={{ margin: 0 }}>
            <label htmlFor="tc-ws-kind" className="tc-label">{c.kind}</label>
            <select id="tc-ws-kind" className="tc-input" value={item.kind} onChange={(e) => setItem((x) => ({ ...x, kind: e.target.value }))}>
              {Object.keys(common.kinds || {}).map((k) => <option key={k} value={k}>{common.kinds[k]}</option>)}
            </select>
          </div>
          <div className="tc-field" style={{ margin: 0 }}>
            <label htmlFor="tc-ws-date" className="tc-label">{c.itemDate}</label>
            <input id="tc-ws-date" type="date" className="tc-input" value={item.dueDate} onChange={(e) => setItem((x) => ({ ...x, dueDate: e.target.value }))} />
          </div>
        </div>
        <div className="tc-field" style={{ marginTop: '0.75rem' }}><label htmlFor="tc-ws-it" className="tc-label">{c.itemTitle}</label><input id="tc-ws-it" className="tc-input" value={item.title} onChange={(e) => setItem((x) => ({ ...x, title: e.target.value }))} maxLength={160} required /></div>
        <div className="tc-field"><label htmlFor="tc-ws-ib" className="tc-label">{c.itemBody}</label><textarea id="tc-ws-ib" className="tc-input" value={item.body} onChange={(e) => setItem((x) => ({ ...x, body: e.target.value }))} maxLength={3000} /></div>
        <div className="tc-field"><label htmlFor="tc-ws-iu" className="tc-label">{c.itemUrl}</label><input id="tc-ws-iu" type="url" className="tc-input" value={item.url} onChange={(e) => setItem((x) => ({ ...x, url: e.target.value }))} maxLength={500} /></div>
        <button type="submit" className="tc-btn" disabled={!item.title.trim()}>{c.add}</button>
      </form>

      {data.inviteable && data.inviteable.length > 0 && (
        <form className="tc-card" onSubmit={(e) => { e.preventDefault(); update({ inviteIds: invite }).then(() => setInvite([])); }} aria-labelledby="tc-ws-inv">
          <h3 id="tc-ws-inv" className="tc-h3 font-heading">{c.inviteHeading}</h3>
          {data.inviteable.map((m) => (
            <label key={m.memberId} className="tc-check"><input type="checkbox" checked={invite.includes(m.memberId)} onChange={() => setInvite((l) => (l.includes(m.memberId) ? l.filter((x) => x !== m.memberId) : [...l, m.memberId]))} /><span>{m.displayName}</span></label>
          ))}
          <button type="submit" className="tc-btn is-ghost" disabled={invite.length === 0}>{c.invite}</button>
        </form>
      )}

      <section className="tc-card" aria-labelledby="tc-ws-complete">
        <h3 id="tc-ws-complete" className="tc-h3 font-heading">{c.completeHeading}</h3>
        <div className="tc-field"><label htmlFor="tc-ws-sum" className="tc-label">{c.summary}</label><textarea id="tc-ws-sum" className="tc-input" value={summary} onChange={(e) => setSummary(e.target.value)} maxLength={1500} /></div>
        <div className="tc-row">
          <button type="button" className="tc-btn is-ghost" onClick={() => update({ reflectionSummary: summary })}>{c.saveSummary}</button>
          {data.status === 'completed'
            ? <button type="button" className="tc-btn is-ghost" onClick={() => update({ state: 'active' })}>{c.reopen}</button>
            : <button type="button" className="tc-btn" onClick={() => update({ state: 'completed', reflectionSummary: summary })}>{c.markComplete}</button>}
        </div>
      </section>

      <section className="tc-card" aria-labelledby="tc-ws-publish">
        <h3 id="tc-ws-publish" className="tc-h3 font-heading">{c.publishHeading}</h3>
        <p className="tc-p">{c.publishText}</p>
        <label className="tc-check"><input type="checkbox" checked={data.myConsent} onChange={(e) => run(() => callConnections('setPublishConsent', { collaborationId, consent: e.target.checked }))} /><span>{c.consent}</span></label>
        <p className="tc-muted">{fillTemplate(c.consentCount, { count: data.consentCount, total: data.members.length })} {data.published ? c.isPublished : c.notPublished}</p>
      </section>

      <p><button type="button" className="tc-btn is-danger" onClick={leave}>{c.leave}</button></p>
    </article>
  );
}
