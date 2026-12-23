import React from 'react';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

/**
 * The Tamu Connections community guidelines, in one place: shown before a
 * member activates a profile, on My Profile, and to signed-out visitors.
 */
export const GUIDELINES = {
  heading: 'Community Guidelines',
  intro: 'Tamu Connections is guided by Ubuntu, the understanding that we become who we are through one another. Everyone here has something to learn and something to share.',
  sections: [
    {
      title: 'Respect every person',
      points: [
        'Treat every member with dignity, whatever their country, background, education, profession or experience.',
        'Disagree with ideas, never with a person\u2019s worth. Harassment, hate, discrimination and threats are not allowed.',
      ],
    },
    {
      title: 'Be honest about who you are',
      points: [
        'Use your own identity and describe your knowledge and experience truthfully.',
        'Guides share their own knowledge and lived experience. They are not verified experts, and do not give professional, medical, legal or financial advice, unless their profile shows "Verified guide".',
      ],
    },
    {
      title: 'Protect privacy and consent',
      points: [
        'Keep personal contact details private until you choose to share them, and never pressure anyone to share theirs.',
        'Do not share another member\u2019s messages, profile details or collaborative work outside Connections without their permission.',
        'A collaboration stays private unless every member agrees to share it.',
      ],
    },
    {
      title: 'Connect to learn, not to sell',
      points: [
        'Do not send spam, advertising or unrelated promotions, and do not ask other members for money or investments.',
        'Connections are voluntary. Respect a declined request, and do not contact someone again after they decline or block you.',
      ],
    },
    {
      title: 'Adults only',
      points: [
        'Tamu Connections is open to adults aged 18 and older.',
      ],
    },
    {
      title: 'Keep the community safe',
      points: [
        'If a member makes you uncomfortable, you can block them at any time, and report them to Tamu Academy administrators. The member is not told who reported them.',
        'Administrators review reports and may remove content or suspend access when these guidelines are broken.',
        'If you or someone else is in immediate danger, contact your local emergency services.',
      ],
    },
  ],
};

export default function CommunityGuidelines({ headingLevel = 'h3', id = 'tc-guidelines' }) {
  const { content: g } = useTranslatedContent('connections-guidelines', GUIDELINES);
  const Heading = headingLevel;
  const Sub = headingLevel === 'h2' ? 'h3' : 'h4';
  return (
    <section className="tc-card" aria-labelledby={id}>
      <Heading id={id} className={`${headingLevel === 'h2' ? 'tc-h2' : 'tc-h3'} font-heading`}>{g.heading}</Heading>
      <p className="tc-p">{g.intro}</p>
      {(g.sections || GUIDELINES.sections).map((s) => (
        <div key={s.title} style={{ marginTop: '1rem' }}>
          <Sub className="font-body" style={{ color: '#e8b85b', fontSize: '0.95rem', fontWeight: 600, margin: '0 0 0.4rem' }}>{s.title}</Sub>
          <ul className="tc-p" style={{ paddingLeft: '1.2rem', margin: 0 }}>
            {s.points.map((point) => <li key={point} style={{ marginBottom: '0.35rem' }}>{point}</li>)}
          </ul>
        </div>
      ))}
    </section>
  );
}
