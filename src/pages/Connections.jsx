import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Compass, User, Users, Lightbulb, BadgeCheck, FolderKanban, MessageCircle, ShieldCheck } from 'lucide-react';
import PageMeta from '@/components/seo/PageMeta';
import PageLayout from '@/components/page/PageLayout';
import PageHero from '@/components/page/PageHero';
import { useAuth } from '@/lib/AuthContext';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { CONNECTIONS_ENABLED } from '@/lib/connections-flag';
import { CONNECTIONS_CSS } from '@/components/connections/connections-styles';
import { callConnections } from '@/components/connections/connections-api';
import { useConnectionsText } from '@/components/connections/connections-text';
import DiscoverSection from '@/components/connections/DiscoverSection';
import ProfileSection from '@/components/connections/ProfileSection';
import ConnectionsSection from '@/components/connections/ConnectionsSection';
import MemberProfile from '@/components/connections/MemberProfile';
import MessagesSection from '@/components/connections/MessagesSection';
import CollaborationsSection from '@/components/connections/CollaborationsSection';
import CollaborationWorkspace from '@/components/connections/CollaborationWorkspace';
import ModerationSection from '@/components/connections/ModerationSection';
import CommunityGuidelines from '@/components/connections/CommunityGuidelines';

/**
 * Tamu Connections — a community inside Tamu Academy where members discover
 * one another, think together, share knowledge and collaborate.
 *
 * Everything lives under /connections. Members use their existing Tamu
 * Academy account; the optional Connections profile is separate from the
 * learner profile. All data goes through the connectionsApi backend function.
 * While the feature flag is off, only administrators can open the section.
 */
const CONTENT = {
  metaTitle: 'Tamu Connections | Tamu Academy',
  metaDescription: 'Tamu Connections is a community within Tamu Academy where adults around the world discover one another, exchange knowledge, think together and collaborate on ideas and projects.',
  eyebrow: 'Tamu Connections',
  heading: 'Everyone has something to learn and something to share.',
  subheading: 'Discover people around the world, exchange knowledge, find thinking partners and guides, and create meaningful work together.',
  tabs: {
    discover: 'Discover',
    profile: 'My Profile',
    connections: 'My Connections',
    partners: 'Thinking Partners',
    guides: 'Guides',
    collaborations: 'Collaborations',
    messages: 'Messages',
    moderation: 'Moderation',
  },
  sectionNav: 'Connections sections',
  incomingCount: '{count} new',
  loading: 'Loading Tamu Connections…',
  notAvailableHeading: 'Not available yet',
  notAvailable: 'Tamu Connections is being prepared and is not open to members yet.',
  exploreCourses: 'Explore Courses',
  adminPreview: 'Administrator preview: Tamu Connections is behind a feature flag and is not visible to members yet.',
  introHeading: 'A global community within Tamu Academy',
  intro1Title: 'Discover and connect',
  intro1: 'Create an optional profile, find people who share your interests, and connect without any formal commitment.',
  intro2Title: 'Thinking partners and guides',
  intro2: 'Explore questions with thinking partners, or share and receive guidance drawn from knowledge, skills and lived experience.',
  intro3Title: 'Collaborate',
  intro3: 'Turn a connection into shared work, with a simple private workspace for meetings, milestones, resources and reflection.',
  safety: 'Tamu Connections is open to adults aged 18 and older. Your profile is optional, your email address is never shown, and you can block or report anyone.',
  signIn: 'Sign in to Continue',
  createAccount: 'Create Free Account',
  underage: 'Tamu Connections is open to adults aged 18 and older. Your learner account, courses and certificates are not affected.',
  suspended: 'Your Connections access is suspended. Your learner account, courses and certificates are not affected. Please contact Tamu Academy if you have questions.',
  contact: 'Contact Tamu Academy',
  partnersHeading: 'Find Thinking Partners',
  partnersIntro: 'Thinking partners connect through shared curiosity, complementary perspectives or common interests to exchange ideas and explore questions together.',
  myPartners: 'My Thinking Partners',
  guidesHeading: 'Find a Guide',
  guidesIntro: 'Guides share their knowledge, skills or lived experience to support another person\u2019s learning.',
  seekersHeading: 'Members Seeking Guidance',
  seekersIntro: 'Members who would welcome guidance. Offer to guide someone whose interests match what you can share.',
  guidesNote: 'Guides are members sharing their own experience. They are not verified experts unless their profile shows "Verified guide".',
  findGuide: 'Find a guide',
  findSeekers: 'Members seeking guidance',
  myGuidance: 'My Guidance Relationships',
};

const TABS = [
  { key: 'discover', icon: Compass },
  { key: 'profile', icon: User },
  { key: 'connections', icon: Users },
  { key: 'partners', icon: Lightbulb },
  { key: 'guides', icon: BadgeCheck },
  { key: 'collaborations', icon: FolderKanban },
  { key: 'messages', icon: MessageCircle },
];

export default function Connections() {
  const { content: c } = useTranslatedContent('connections-page', CONTENT);
  const { user, isAuthenticated, isLoadingAuth } = useAuth();
  const isAdmin = user && user.role === 'admin';
  const allowed = CONNECTIONS_ENABLED || isAdmin;

  return (
    <PageLayout>
      <PageMeta title={c.metaTitle} description={c.metaDescription} path="/connections" />
      <style>{CONNECTIONS_CSS}</style>
      <PageHero eyebrow={c.eyebrow} heading={c.heading} subheading={c.subheading} />
      <div className="tc-wrap font-body">
        {isLoadingAuth ? <p className="tc-muted" role="status">{c.loading}</p>
          : !allowed ? <NotAvailable c={c} />
            : !isAuthenticated ? <Intro c={c} />
              : <MemberArea c={c} isAdmin={isAdmin} />}
      </div>
    </PageLayout>
  );
}

function NotAvailable({ c }) {
  return (
    <section className="tc-card" aria-labelledby="tc-na">
      <h2 id="tc-na" className="tc-h2 font-heading">{c.notAvailableHeading}</h2>
      <p className="tc-p">{c.notAvailable}</p>
      <Link to="/courses" className="tc-btn">{c.exploreCourses}</Link>
    </section>
  );
}

function Intro({ c }) {
  const back = encodeURIComponent('/connections');
  return (
    <section aria-labelledby="tc-intro" className="tc-stack">
      <h2 id="tc-intro" className="tc-h2 font-heading">{c.introHeading}</h2>
      <ul className="tc-grid">
        {[[c.intro1Title, c.intro1], [c.intro2Title, c.intro2], [c.intro3Title, c.intro3]].map(([title, body]) => (
          <li key={title} className="tc-card"><h3 className="tc-h3 font-heading">{title}</h3><p className="tc-muted" style={{ margin: 0 }}>{body}</p></li>
        ))}
      </ul>
      <p className="tc-notice">{c.safety}</p>
      <CommunityGuidelines id="tc-guidelines-intro" />
      <div className="tc-row">
        <Link to={`/login?returnTo=${back}`} className="tc-btn">{c.signIn}</Link>
        <Link to={`/register?returnTo=${back}`} className="tc-btn is-ghost">{c.createAccount}</Link>
      </div>
    </section>
  );
}

function MemberArea({ c, isAdmin }) {
  const params = useParams();
  const parts = String(params['*'] || '').split('/').filter(Boolean);
  const section = parts[0] || 'discover';
  const subId = parts[1] ? decodeURIComponent(parts[1]) : '';
  const { errorText } = useConnectionsText();
  const [status, setStatus] = useState(null);
  const [error, setError] = useState(null);
  const [incoming, setIncoming] = useState(0);
  const [guideMode, setGuideMode] = useState('guiding');

  useEffect(() => { callConnections('status').then(setStatus).catch(setError); }, []);
  useEffect(() => {
    if (!status || !status.profile || status.profile.status === 'suspended') return;
    callConnections('listConnections').then((r) => setIncoming((r.incoming || []).length)).catch(() => {});
  }, [status, section]);

  if (error) return <p className="tc-notice is-error" role="alert">{errorText(error)}</p>;
  if (!status) return <p className="tc-muted" role="status">{c.loading}</p>;
  const preview = status.previewAsAdmin ? <p className="tc-notice" style={{ marginBottom: '1.5rem' }}>{c.adminPreview}</p> : null;
  if (status.underage) return <>{preview}<p className="tc-notice">{c.underage}</p></>;
  const profile = status.profile;
  const setProfile = (p) => setStatus((s) => ({ ...s, profile: p }));
  if (profile && profile.status === 'suspended') return <>{preview}<p className="tc-notice is-error">{c.suspended}</p><p><Link to="/contact" className="tc-link">{c.contact}</Link></p></>;
  if (!profile) return <>{preview}<ProfileSection profile={null} onProfileChange={setProfile} /></>;

  const tabs = isAdmin ? [...TABS, { key: 'moderation', icon: ShieldCheck }] : TABS;
  const sectionKey = section === 'member' ? 'discover' : section;
  const labels = c.tabs || CONTENT.tabs;

  let body = null;
  if (section === 'member' && subId) body = <MemberProfile memberId={subId} myProfile={profile} />;
  else if (section === 'profile') body = <ProfileSection profile={profile} onProfileChange={setProfile} />;
  else if (section === 'connections') body = <ConnectionsSection onChange={(r) => setIncoming((r.incoming || []).length)} />;
  else if (section === 'partners') {
    body = (
      <div className="tc-stack">
        <DiscoverSection fixedOpenTo="thinking_partner" heading={c.partnersHeading} intro={c.partnersIntro} />
        <ConnectionsSection type="thinking_partner" heading={c.myPartners} />
      </div>
    );
  } else if (section === 'guides') {
    body = (
      <div className="tc-stack">
        <p className="tc-notice">{c.guidesNote}</p>
        <div className="tc-row" role="group">
          <button type="button" className={`tc-btn${guideMode === 'guiding' ? '' : ' is-ghost'}`} aria-pressed={guideMode === 'guiding'} onClick={() => setGuideMode('guiding')}>{c.findGuide}</button>
          <button type="button" className={`tc-btn${guideMode === 'seeking_guidance' ? '' : ' is-ghost'}`} aria-pressed={guideMode === 'seeking_guidance'} onClick={() => setGuideMode('seeking_guidance')}>{c.findSeekers}</button>
        </div>
        {guideMode === 'guiding'
          ? <DiscoverSection fixedOpenTo="guiding" heading={c.guidesHeading} intro={c.guidesIntro} />
          : <DiscoverSection fixedOpenTo="seeking_guidance" heading={c.seekersHeading} intro={c.seekersIntro} />}
        <ConnectionsSection type="guidance" heading={c.myGuidance} />
      </div>
    );
  } else if (section === 'collaborations') body = subId ? <CollaborationWorkspace collaborationId={subId} /> : <CollaborationsSection />;
  else if (section === 'messages') body = <MessagesSection memberId={subId} />;
  else if (section === 'moderation' && isAdmin) body = <ModerationSection />;
  else body = <DiscoverSection />;

  return (
    <>
      {preview}
      <nav aria-label={c.sectionNav}>
        <ul className="tc-tabs">
          {tabs.map(({ key, icon: Icon }) => (
            <li key={key}>
              <Link to={key === 'discover' ? '/connections' : `/connections/${key}`} className="tc-tab" aria-current={sectionKey === key ? 'page' : undefined}>
                <Icon size={15} aria-hidden="true" /> {labels[key]}
                {key === 'connections' && incoming > 0 && <span className="tc-badge-count">{fillTemplate(c.incomingCount, { count: incoming })}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {body}
    </>
  );
}
