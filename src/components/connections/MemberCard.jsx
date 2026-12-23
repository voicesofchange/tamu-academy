import React from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, MapPin } from 'lucide-react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { useConnectionsText } from './connections-text';

const CONTENT = {
  viewProfile: 'View profile',
  viewProfileOf: 'View the profile of {name}',
  verifiedGuide: 'Verified guide',
  connected: 'Connected',
  pending: 'Request pending',
  photoOf: 'Photo of {name}',
};

/** Initials avatar, or the member's photo when they added one. */
export function Avatar({ member, large = false }) {
  const { content: c } = useTranslatedContent('connections-member-card', CONTENT);
  const initials = String(member.displayName || '?').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
  if (member.photoUrl) {
    return <img src={member.photoUrl} alt={fillTemplate(c.photoOf, { name: member.displayName })} className={`tc-avatar${large ? ' is-large' : ''}`} loading="lazy" />;
  }
  return <span className={`tc-avatar${large ? ' is-large' : ''}`} aria-hidden="true">{initials}</span>;
}

/** A member in a list: photo, name, country, what they are open to, interests. */
export default function MemberCard({ member, children = null }) {
  const { content: c } = useTranslatedContent('connections-member-card', CONTENT);
  const { common } = useConnectionsText();
  return (
    <article className="tc-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', height: '100%' }}>
      <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
        <Avatar member={member} />
        <div style={{ minWidth: 0 }}>
          <h3 className="tc-h3 font-heading" style={{ margin: 0 }}>{member.displayName}</h3>
          {member.country && <p className="tc-muted" style={{ margin: '0.15rem 0 0', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><MapPin size={13} aria-hidden="true" /> {member.country}</p>}
        </div>
      </div>
      {member.verifiedGuide && <p className="tc-chip is-gold" style={{ alignSelf: 'flex-start', display: 'inline-flex', gap: '0.3rem', alignItems: 'center', margin: 0 }}><BadgeCheck size={13} aria-hidden="true" /> {c.verifiedGuide}</p>}
      {member.bio && <p className="tc-muted" style={{ margin: 0 }}>{member.bio}</p>}
      {member.openTo && member.openTo.length > 0 && (
        <ul className="tc-chips">
          {member.openTo.map((o) => <li key={o} className="tc-chip is-gold">{(common.openTo && common.openTo[o]) || o}</li>)}
        </ul>
      )}
      {member.interests && member.interests.length > 0 && (
        <ul className="tc-chips">
          {member.interests.map((i) => <li key={i} className="tc-chip">{i}</li>)}
        </ul>
      )}
      <div className="tc-between" style={{ marginTop: 'auto' }}>
        <Link to={`/connections/member/${encodeURIComponent(member.memberId)}`} className="tc-link" aria-label={fillTemplate(c.viewProfileOf, { name: member.displayName })}>{c.viewProfile}</Link>
        {member.connection === 'accepted' && <span className="tc-muted">{c.connected}</span>}
        {member.connection === 'pending' && <span className="tc-muted">{c.pending}</span>}
        {children}
      </div>
    </article>
  );
}
