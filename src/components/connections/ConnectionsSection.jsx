import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { Avatar } from './MemberCard';
import { callConnections } from './connections-api';
import { useConnectionsText } from './connections-text';

const CONTENT = {
  heading: 'My Connections',
  intro: 'Requests waiting for your reply, requests you have sent, and the people you are connected with. General connections need no commitment or project.',
  loading: 'Loading…',
  incoming: 'Requests for you',
  outgoing: 'Requests you sent',
  accepted: 'Connected',
  noneIncoming: 'No requests are waiting for you.',
  noneOutgoing: 'You have no requests waiting for a reply.',
  noneAccepted: 'You are not connected with anyone yet. Visit Discover to find members.',
  accept: 'Accept',
  decline: 'Decline',
  withdraw: 'Withdraw',
  remove: 'Remove',
  removeConfirm: 'Remove this connection?',
  message: 'Message',
  profile: 'Profile',
  acceptLabel: 'Accept the request from {name}',
  declineLabel: 'Decline the request from {name}',
  withdrawLabel: 'Withdraw your request to {name}',
  removeLabel: 'Remove your connection with {name}',
  messageLabel: 'Message {name}',
  youGuide: 'You guide',
  theyGuide: 'Guides you',
  note: 'Note: {note}',
};

/**
 * Requests and connections. `type` narrows the list to one kind (the
 * Thinking Partners and Guides tabs show their own relationships).
 */
export default function ConnectionsSection({ type = '', heading = '', intro = '', onChange = () => {} }) {
  const { content: c } = useTranslatedContent('connections-list', CONTENT);
  const { common, errorText } = useConnectionsText();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const load = () => callConnections('listConnections').then((r) => { setData(r); onChange(r); }).catch(setError);
  useEffect(() => { load(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const act = async (fn) => { setError(null); try { await fn(); await load(); } catch (e) { setError(e); } };
  const respond = (id, accept) => act(() => callConnections('respondConnection', { connectionId: id, accept }));
  const close = (id, confirmFirst) => {
    // eslint-disable-next-line no-alert
    if (confirmFirst && !window.confirm(c.removeConfirm)) return;
    act(() => callConnections('withdrawConnection', { connectionId: id }));
  };

  const pick = (list) => (list || []).filter((x) => !type || x.type === type);
  const row = (x, buttons) => {
    const name = x.member.displayName;
    return (
      <li key={x.id} className="tc-between">
        <div className="tc-row" style={{ flex: 1, minWidth: '220px' }}>
          <Avatar member={x.member} />
          <div style={{ minWidth: 0 }}>
            <p style={{ margin: 0, fontWeight: 600 }}>{name}</p>
            <ul className="tc-chips" style={{ marginTop: '0.3rem' }}>
              <li className="tc-chip is-gold">{(common.types && common.types[x.type]) || x.type}</li>
              {x.type === 'guidance' && <li className="tc-chip">{x.guideIsMe ? c.youGuide : c.theyGuide}</li>}
            </ul>
            {x.note && <p className="tc-muted" style={{ margin: '0.35rem 0 0' }}>{fillTemplate(c.note, { note: x.note })}</p>}
          </div>
        </div>
        <div className="tc-row">
          <Link to={`/connections/member/${encodeURIComponent(x.member.memberId)}`} className="tc-link">{c.profile}</Link>
          {buttons(name)}
        </div>
      </li>
    );
  };

  if (error && !data) return <p className="tc-notice is-error" role="alert">{errorText(error)}</p>;
  if (!data) return <p className="tc-muted" role="status">{c.loading}</p>;
  const incoming = pick(data.incoming);
  const outgoing = pick(data.outgoing);
  const accepted = pick(data.accepted);

  return (
    <section aria-labelledby={`tc-conn-heading-${type || 'all'}`}>
      <h2 id={`tc-conn-heading-${type || 'all'}`} className="tc-h2 font-heading">{heading || c.heading}</h2>
      {(intro || !type) && <p className="tc-p">{intro || c.intro}</p>}
      {error && <p className="tc-notice is-error" role="alert">{errorText(error)}</p>}

      <h3 className="tc-section-title">{c.incoming}</h3>
      {incoming.length === 0 ? <p className="tc-muted">{c.noneIncoming}</p> : (
        <ul className="tc-list">{incoming.map((x) => row(x, (name) => (
          <>
            <button type="button" className="tc-btn" onClick={() => respond(x.id, true)} aria-label={fillTemplate(c.acceptLabel, { name })}>{c.accept}</button>
            <button type="button" className="tc-btn is-ghost" onClick={() => respond(x.id, false)} aria-label={fillTemplate(c.declineLabel, { name })}>{c.decline}</button>
          </>
        )))}</ul>
      )}

      <h3 className="tc-section-title">{c.accepted}</h3>
      {accepted.length === 0 ? <p className="tc-muted">{c.noneAccepted}</p> : (
        <ul className="tc-list">{accepted.map((x) => row(x, (name) => (
          <>
            <Link to={`/connections/messages/${encodeURIComponent(x.member.memberId)}`} className="tc-btn is-ghost" aria-label={fillTemplate(c.messageLabel, { name })}>{c.message}</Link>
            <button type="button" className="tc-link" onClick={() => close(x.id, true)} aria-label={fillTemplate(c.removeLabel, { name })}>{c.remove}</button>
          </>
        )))}</ul>
      )}

      <h3 className="tc-section-title">{c.outgoing}</h3>
      {outgoing.length === 0 ? <p className="tc-muted">{c.noneOutgoing}</p> : (
        <ul className="tc-list">{outgoing.map((x) => row(x, (name) => (
          <button type="button" className="tc-link" onClick={() => close(x.id, false)} aria-label={fillTemplate(c.withdrawLabel, { name })}>{c.withdraw}</button>
        )))}</ul>
      )}
    </section>
  );
}
