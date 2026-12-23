import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { Avatar } from './MemberCard';
import { callConnections } from './connections-api';
import { useConnectionsText } from './connections-text';
import ReportForm from './ReportForm';

const CONTENT = {
  heading: 'Messages',
  intro: 'Private messages with members you are connected with. Only the two of you can read them.',
  loading: 'Loading messages…',
  none: 'No conversations yet. Once a connection is accepted, you can message each other here.',
  unread: '{count} unread',
  noMessages: 'No messages yet. Say hello.',
  back: 'All messages',
  label: 'Your message',
  placeholder: 'Write a message…',
  send: 'Send',
  sending: 'Sending…',
  closed: 'You are no longer connected, so you cannot send new messages in this conversation.',
  you: 'You',
  privacyNote: 'Keep personal contact details private unless you choose to share them.',
  report: 'Report this conversation',
  conversationWith: 'Conversation with {name}',
};

export default function MessagesSection({ memberId = '' }) {
  return memberId ? <Thread memberId={memberId} /> : <Threads />;
}

function Threads() {
  const { content: c } = useTranslatedContent('connections-messages', CONTENT);
  const { errorText } = useConnectionsText();
  const [threads, setThreads] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => { callConnections('listThreads').then((r) => setThreads(r.threads || [])).catch(setError); }, []);
  return (
    <section aria-labelledby="tc-msg-heading">
      <h2 id="tc-msg-heading" className="tc-h2 font-heading">{c.heading}</h2>
      <p className="tc-p">{c.intro}</p>
      {error && <p className="tc-notice is-error" role="alert">{errorText(error)}</p>}
      {!threads && !error && <p className="tc-muted" role="status">{c.loading}</p>}
      {threads && threads.length === 0 && <p className="tc-muted">{c.none}</p>}
      {threads && threads.length > 0 && (
        <ul className="tc-list">
          {threads.map((t) => (
            <li key={t.memberId}>
              <Link to={`/connections/messages/${encodeURIComponent(t.memberId)}`} className="tc-row" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Avatar member={t.member} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: 'block', fontWeight: 600 }}>{t.member.displayName}</span>
                  <span className="tc-muted" style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {t.last ? `${t.last.fromMe ? `${c.you}: ` : ''}${t.last.body}` : c.noMessages}
                  </span>
                </span>
                {t.unread > 0 && <span className="tc-badge-count">{fillTemplate(c.unread, { count: t.unread })}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Thread({ memberId }) {
  const { content: c } = useTranslatedContent('connections-messages', CONTENT);
  const { errorText } = useConnectionsText();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const endRef = useRef(null);

  const load = () => callConnections('getThread', { memberId }).then(setData).catch(setError);
  useEffect(() => { setData(null); setError(null); load(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [memberId]);
  useEffect(() => { if (endRef.current && endRef.current.scrollIntoView) endRef.current.scrollIntoView({ block: 'end' }); }, [data]);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setBusy(true);
    setError(null);
    try {
      const r = await callConnections('sendMessage', { memberId, body: text });
      setData((d) => ({ ...d, messages: [...d.messages, r.message] }));
      setText('');
    } catch (err) { setError(err); } finally { setBusy(false); }
  };

  return (
    <section aria-labelledby="tc-thread-heading" className="tc-stack">
      <p><Link to="/connections/messages" className="tc-link">← {c.back}</Link></p>
      {error && <p className="tc-notice is-error" role="alert">{errorText(error)}</p>}
      {!data && !error && <p className="tc-muted" role="status">{c.loading}</p>}
      {data && (
        <div className="tc-card">
          <div className="tc-between">
            <div className="tc-row">
              <Avatar member={data.member} />
              <h2 id="tc-thread-heading" className="tc-h3 font-heading" style={{ margin: 0 }}>{fillTemplate(c.conversationWith, { name: data.member.displayName })}</h2>
            </div>
            <button type="button" className="tc-link" onClick={() => setShowReport((v) => !v)} aria-expanded={showReport}>{c.report}</button>
          </div>
          {showReport && <ReportForm memberId={memberId} context="message" onDone={() => setShowReport(false)} />}
          <div className="tc-thread" role="log" aria-live="polite" aria-label={fillTemplate(c.conversationWith, { name: data.member.displayName })}>
            {data.messages.length === 0 && <p className="tc-muted">{c.noMessages}</p>}
            {data.messages.map((m) => (
              <p key={m.id} className={`tc-bubble${m.fromMe ? ' is-mine' : ''}`}>
                <span className="sr-only">{m.fromMe ? c.you : data.member.displayName}: </span>{m.body}
              </p>
            ))}
            <span ref={endRef} />
          </div>
          {data.canMessage ? (
            <form onSubmit={send} style={{ marginTop: '0.75rem' }}>
              <label htmlFor="tc-msg" className="tc-label">{c.label}</label>
              <textarea id="tc-msg" className="tc-input" value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} placeholder={c.placeholder} style={{ marginTop: '0.35rem' }} />
              <p className="tc-hint">{c.privacyNote}</p>
              <button type="submit" className="tc-btn" disabled={busy || !text.trim()}>{busy ? c.sending : c.send}</button>
            </form>
          ) : <p className="tc-notice">{c.closed}</p>}
        </div>
      )}
    </section>
  );
}
