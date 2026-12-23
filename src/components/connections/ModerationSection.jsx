import React, { useEffect, useState } from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { callConnections } from './connections-api';
import { useConnectionsText } from './connections-text';

const CONTENT = {
  heading: 'Moderation',
  intro: 'Administrators only. Review reports, suspend or restore members, and mark guides as verified after a verification process.',
  reports: 'Reports',
  show: 'Show',
  statuses: { open: 'Open', reviewed: 'Reviewed', actioned: 'Actioned', dismissed: 'Dismissed' },
  noReports: 'No reports with this status.',
  reportLine: '{reporter} reported {reported}',
  reason: 'Reason: {reason}',
  context: 'Where: {context}',
  notes: 'Administrator notes',
  markReviewed: 'Mark reviewed',
  dismiss: 'Dismiss',
  suspendAndAction: 'Suspend member and close',
  members: 'Members',
  search: 'Search members by name',
  find: 'Find',
  statusLabel: 'Status: {status}',
  suspend: 'Suspend',
  restore: 'Restore',
  verify: 'Mark as verified guide',
  unverify: 'Remove guide verification',
  done: 'Saved.',
  suspendLabel: 'Suspend {name}',
  restoreLabel: 'Restore {name}',
  verifyLabel: 'Mark {name} as a verified guide',
  unverifyLabel: 'Remove guide verification from {name}',
};

export default function ModerationSection() {
  const { content: c } = useTranslatedContent('connections-moderation', CONTENT);
  const { common, errorText } = useConnectionsText();
  const [status, setStatus] = useState('open');
  const [reports, setReports] = useState(null);
  const [notes, setNotes] = useState({});
  const [q, setQ] = useState('');
  const [members, setMembers] = useState([]);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState('');
  const statuses = c.statuses || CONTENT.statuses;

  const loadReports = () => callConnections('adminReports', { status }).then((r) => setReports(r.reports || [])).catch(setError);
  const loadMembers = () => callConnections('adminMembers', { q }).then((r) => setMembers(r.members || [])).catch(setError);
  useEffect(() => { loadReports(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [status]);
  useEffect(() => { loadMembers(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const run = async (fn) => { setError(null); setNotice(''); try { await fn(); setNotice(c.done); loadReports(); loadMembers(); } catch (e) { setError(e); } };

  return (
    <section aria-labelledby="tc-mod-heading" className="tc-stack">
      <div><h2 id="tc-mod-heading" className="tc-h2 font-heading">{c.heading}</h2><p className="tc-p">{c.intro}</p></div>
      {error && <p className="tc-notice is-error" role="alert">{errorText(error)}</p>}
      {notice && <p className="tc-notice" role="status">{notice}</p>}

      <div className="tc-card">
        <div className="tc-between">
          <h3 className="tc-h3 font-heading">{c.reports}</h3>
          <label className="tc-row"><span className="tc-label">{c.show}</span>
            <select className="tc-input" style={{ width: 'auto' }} value={status} onChange={(e) => setStatus(e.target.value)}>
              {Object.keys(statuses).map((k) => <option key={k} value={k}>{statuses[k]}</option>)}
            </select>
          </label>
        </div>
        {reports && reports.length === 0 && <p className="tc-muted">{c.noReports}</p>}
        {reports && reports.length > 0 && (
          <ul className="tc-list">
            {reports.map((r) => (
              <li key={r.id}>
                <p style={{ margin: 0, fontWeight: 600 }}>{fillTemplate(c.reportLine, { reporter: r.reporter.displayName || r.reporter.memberId, reported: r.reported.displayName || r.reported.memberId })}</p>
                <p className="tc-muted" style={{ margin: '0.2rem 0' }}>{fillTemplate(c.reason, { reason: (common.reasons && common.reasons[r.reason]) || r.reason })} · {fillTemplate(c.context, { context: r.context })} · {new Date(r.createdAt).toLocaleString()}</p>
                {r.details && <p className="tc-p" style={{ whiteSpace: 'pre-wrap' }}>{r.details}</p>}
                {r.status === 'open' ? (
                  <>
                    <div className="tc-field"><label htmlFor={`tc-mod-n-${r.id}`} className="tc-label">{c.notes}</label><textarea id={`tc-mod-n-${r.id}`} className="tc-input" value={notes[r.id] || ''} onChange={(e) => setNotes((n) => ({ ...n, [r.id]: e.target.value }))} /></div>
                    <div className="tc-row">
                      <button type="button" className="tc-btn is-ghost" onClick={() => run(() => callConnections('adminResolveReport', { reportId: r.id, status: 'reviewed', adminNotes: notes[r.id] || '' }))}>{c.markReviewed}</button>
                      <button type="button" className="tc-btn is-ghost" onClick={() => run(() => callConnections('adminResolveReport', { reportId: r.id, status: 'dismissed', adminNotes: notes[r.id] || '' }))}>{c.dismiss}</button>
                      <button type="button" className="tc-btn is-danger" onClick={() => run(() => callConnections('adminResolveReport', { reportId: r.id, status: 'actioned', adminNotes: notes[r.id] || '', suspendMember: true }))}>{c.suspendAndAction}</button>
                    </div>
                  </>
                ) : r.adminNotes && <p className="tc-muted">{r.adminNotes}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="tc-card">
        <h3 className="tc-h3 font-heading">{c.members}</h3>
        <form className="tc-row" onSubmit={(e) => { e.preventDefault(); loadMembers(); }}>
          <label htmlFor="tc-mod-q" className="sr-only">{c.search}</label>
          <input id="tc-mod-q" className="tc-input" style={{ flex: 1, minWidth: '200px' }} value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.search} />
          <button type="submit" className="tc-btn is-ghost">{c.find}</button>
        </form>
        <ul className="tc-list">
          {members.map((m) => (
            <li key={m.memberId} className="tc-between">
              <span><strong>{m.displayName}</strong> <span className="tc-muted">· {fillTemplate(c.statusLabel, { status: m.status })}{m.verifiedGuide ? ' · ✓' : ''}</span></span>
              <span className="tc-row">
                {m.status === 'suspended'
                  ? <button type="button" className="tc-btn is-ghost" onClick={() => run(() => callConnections('adminSetMemberStatus', { memberId: m.memberId, status: 'active' }))} aria-label={fillTemplate(c.restoreLabel, { name: m.displayName })}>{c.restore}</button>
                  : <button type="button" className="tc-btn is-danger" onClick={() => run(() => callConnections('adminSetMemberStatus', { memberId: m.memberId, status: 'suspended' }))} aria-label={fillTemplate(c.suspendLabel, { name: m.displayName })}>{c.suspend}</button>}
                <button type="button" className="tc-link" onClick={() => run(() => callConnections('adminSetGuideVerified', { memberId: m.memberId, verified: !m.verifiedGuide }))} aria-label={fillTemplate(m.verifiedGuide ? c.unverifyLabel : c.verifyLabel, { name: m.displayName })}>{m.verifiedGuide ? c.unverify : c.verify}</button>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
