import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, MapPin, MessageCircle } from 'lucide-react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { Avatar } from './MemberCard';
import { callConnections } from './connections-api';
import { useConnectionsText } from './connections-text';
import ReportForm from './ReportForm';

const CONTENT = {
  back: 'Back to Discover',
  loading: 'Loading profile…',
  verifiedGuide: 'Verified guide',
  unverifiedGuideNote: 'Guides share their own knowledge and lived experience. This guide has not been verified by Tamu Academy.',
  openTo: 'Open to',
  languages: 'Languages',
  interests: 'Interests',
  knowledgeAreas: 'Areas of knowledge',
  skills: 'Skills',
  experience: 'Professional or lived experience',
  exploring: 'Currently exploring',
  canShare: 'Can share with others',
  sharedWork: 'Shared collaborative work',
  connectHeading: 'Connect',
  noteLabel: 'Add a short note (optional)',
  notePlaceholder: 'Say hello, and what you would like to talk about.',
  sendGeneral: 'Send Connection Request',
  sendPartner: 'Invite as Thinking Partner',
  askGuidance: 'Ask for Guidance',
  offerGuidance: 'Offer to Guide',
  sent: 'Your request has been sent.',
  statusPending: 'Pending: {type}',
  statusAccepted: 'Connected: {type}',
  message: 'Send a Message',
  nothingToRequest: 'This member is not open to new requests that match your profile right now.',
  safetyHeading: 'Safety',
  block: 'Block This Member',
  blockConfirm: 'Block this member? You will no longer see each other, and any connection between you will end.',
  blocked: 'You have blocked this member.',
  report: 'Report This Member',
};

/** A member's profile, with the requests the viewer can send, block and report. */
export default function MemberProfile({ memberId, myProfile }) {
  const { content: c } = useTranslatedContent('connections-member-profile', CONTENT);
  const { common, errorText } = useConnectionsText();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [note, setNote] = useState('');
  const [notice, setNotice] = useState(null);
  const [showReport, setShowReport] = useState(false);
  const [blocked, setBlocked] = useState(false);

  const load = () => callConnections('viewMember', { memberId }).then(setData).catch(setError);
  useEffect(() => { setData(null); setError(null); load(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [memberId]);

  const send = async (type, role) => {
    setNotice(null);
    try {
      await callConnections('requestConnection', { memberId, type, role, note });
      setNote('');
      setNotice({ ok: true, text: c.sent });
      load();
    } catch (e) { setNotice({ ok: false, text: errorText(e) }); }
  };
  const block = async () => {
    // eslint-disable-next-line no-alert
    if (!window.confirm(c.blockConfirm)) return;
    try { await callConnections('block', { memberId }); setBlocked(true); } catch (e) { setNotice({ ok: false, text: errorText(e) }); }
  };

  if (blocked) return <p className="tc-notice" role="status">{c.blocked} <Link to="/connections" className="tc-link">{c.back}</Link></p>;
  if (error) return <div><p className="tc-notice is-error" role="alert">{errorText(error)}</p><p><Link to="/connections" className="tc-link">{c.back}</Link></p></div>;
  if (!data) return <p className="tc-muted" role="status">{c.loading}</p>;

  const m = data.member;
  const mine = (myProfile && myProfile.openTo) || [];
  const theirs = m.openTo || [];
  const has = (type) => (data.connections || []).some((x) => x.type === type);
  const typeLabel = (t) => (common.types && common.types[t]) || t;
  const actions = [
    theirs.includes('general') && !has('general') && { key: 'general', label: c.sendGeneral, run: () => send('general') },
    theirs.includes('thinking_partner') && !has('thinking_partner') && { key: 'partner', label: c.sendPartner, run: () => send('thinking_partner') },
    theirs.includes('guiding') && !has('guidance') && { key: 'seek', label: c.askGuidance, run: () => send('guidance', 'seek') },
    theirs.includes('seeking_guidance') && mine.includes('guiding') && !has('guidance') && { key: 'offer', label: c.offerGuidance, run: () => send('guidance', 'offer') },
  ].filter(Boolean);

  const list = (label, items) => (items && items.length ? (
    <div><p className="tc-section-title">{label}</p><ul className="tc-chips">{items.map((i) => <li key={i} className="tc-chip">{i}</li>)}</ul></div>
  ) : null);
  const text = (label, value) => (value ? <div><p className="tc-section-title">{label}</p><p className="tc-p" style={{ whiteSpace: 'pre-wrap' }}>{value}</p></div> : null);

  return (
    <article aria-labelledby="tc-member-name" className="tc-stack">
      <p><Link to="/connections" className="tc-link">← {c.back}</Link></p>
      <div className="tc-card">
        <div className="tc-row" style={{ alignItems: 'flex-start' }}>
          <Avatar member={m} large />
          <div style={{ flex: 1, minWidth: '200px' }}>
            <h2 id="tc-member-name" className="tc-h2 font-heading">{m.displayName}</h2>
            {m.country && <p className="tc-muted" style={{ display: 'flex', gap: '0.3rem', alignItems: 'center' }}><MapPin size={14} aria-hidden="true" /> {m.country}</p>}
            {m.verifiedGuide && <p className="tc-chip is-gold" style={{ display: 'inline-flex', gap: '0.3rem', alignItems: 'center' }}><BadgeCheck size={14} aria-hidden="true" /> {c.verifiedGuide}</p>}
            {m.bio && <p className="tc-p" style={{ marginTop: '0.6rem' }}>{m.bio}</p>}
          </div>
        </div>
        {theirs.includes('guiding') && !m.verifiedGuide && <p className="tc-notice" style={{ marginTop: '0.75rem' }}>{c.unverifiedGuideNote}</p>}
        {theirs.length > 0 && <div><p className="tc-section-title">{c.openTo}</p><ul className="tc-chips">{theirs.map((o) => <li key={o} className="tc-chip is-gold">{(common.openTo && common.openTo[o]) || o}</li>)}</ul></div>}
        {list(c.languages, m.languages)}
        {list(c.interests, m.interests)}
        {list(c.knowledgeAreas, m.knowledgeAreas)}
        {list(c.skills, m.skills)}
        {text(c.experience, m.experience)}
        {text(c.exploring, m.exploring)}
        {text(c.canShare, m.canShare)}
        {data.sharedWork && data.sharedWork.length > 0 && (
          <div>
            <p className="tc-section-title">{c.sharedWork}</p>
            <ul className="tc-list">
              {data.sharedWork.map((w) => <li key={w.id}><strong>{w.title}</strong>{w.question && <p className="tc-muted" style={{ margin: '0.3rem 0 0' }}>{w.question}</p>}{w.expectedOutcome && <p className="tc-muted" style={{ margin: '0.2rem 0 0' }}>{w.expectedOutcome}</p>}</li>)}
            </ul>
          </div>
        )}
      </div>

      <section className="tc-card" aria-labelledby="tc-connect-heading">
        <h3 id="tc-connect-heading" className="tc-h3 font-heading">{c.connectHeading}</h3>
        {(data.connections || []).length > 0 && (
          <ul className="tc-chips" style={{ marginBottom: '0.75rem' }}>
            {data.connections.map((x) => <li key={x.id} className="tc-chip is-gold">{fillTemplate(x.status === 'accepted' ? c.statusAccepted : c.statusPending, { type: typeLabel(x.type) })}</li>)}
          </ul>
        )}
        {data.connected && <p><Link to={`/connections/messages/${encodeURIComponent(m.memberId)}`} className="tc-btn"><MessageCircle size={16} aria-hidden="true" /> {c.message}</Link></p>}
        {actions.length > 0 ? (
          <>
            <div className="tc-field">
              <label htmlFor="tc-note" className="tc-label">{c.noteLabel}</label>
              <textarea id="tc-note" className="tc-input" value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} placeholder={c.notePlaceholder} />
            </div>
            <div className="tc-row">{actions.map((a, i) => <button key={a.key} type="button" className={`tc-btn${i ? ' is-ghost' : ''}`} onClick={a.run}>{a.label}</button>)}</div>
          </>
        ) : !data.connected && <p className="tc-muted">{c.nothingToRequest}</p>}
        {notice && <p className={`tc-notice${notice.ok ? '' : ' is-error'}`} role={notice.ok ? 'status' : 'alert'} style={{ marginTop: '0.75rem' }}>{notice.text}</p>}
      </section>

      <section className="tc-card" aria-labelledby="tc-safety-heading">
        <h3 id="tc-safety-heading" className="tc-h3 font-heading">{c.safetyHeading}</h3>
        <div className="tc-row">
          <button type="button" className="tc-btn is-danger" onClick={block}>{c.block}</button>
          <button type="button" className="tc-btn is-ghost" onClick={() => setShowReport((v) => !v)} aria-expanded={showReport}>{c.report}</button>
        </div>
        {showReport && <ReportForm memberId={m.memberId} context="profile" onDone={() => setShowReport(false)} />}
      </section>
    </article>
  );
}
