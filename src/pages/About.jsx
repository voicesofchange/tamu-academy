import React from 'react';
import PageMeta from '@/components/seo/PageMeta';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, FlaskConical, BadgeCheck, Globe2, Smartphone } from 'lucide-react';
import PageLayout from '@/components/page/PageLayout';
import PageHero from '@/components/page/PageHero';
import PageSection from '@/components/page/PageSection';
import PageBreadcrumbs from '@/components/page/PageBreadcrumbs';
import { useTranslation } from '@/lib/i18n';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { LEARNING_AREAS, getLiveCourseSlugsForArea } from '@/lib/course-facts';

/**
 * About — a short, learner-focused introduction to Tamu Academy: what it is,
 * what you can study (learning areas and live course availability, read from
 * the course registry in course-facts.js, never typed in by hand), why learn
 * here, who it is for, learning for organizations, and where to start.
 *
 * Only features the platform has are described: free self-paced courses,
 * research-informed lessons with practical activities and assessments, and
 * QR-verifiable certificates. Nothing here claims accreditation, academic
 * credit, partnerships or outcomes.
 */
const CONTENT = {
  heroEyebrow: 'About Tamu Academy',
  heroHeading: 'Learn without barriers. Build knowledge that matters.',
  heroSubheading: 'Tamu Academy is an online learning platform offering free, self-paced courses across economics, sustainable development, public policy, technology, wellbeing, history and leadership.',
  heroBody: 'Our courses combine academic research, practical applications and African and diaspora perspectives to help learners develop knowledge and skills relevant to today\u2019s world.',
  exploreCourses: 'Explore Courses',
  createAccount: 'Create Free Account',

  areasHeading: 'Explore Our Learning Areas',
  areasIntro: 'Courses are organized into learning areas. A course that belongs to more than one area keeps a single course page.',
  areaDescriptions: {
    'mind-and-wellbeing': 'Mental health, identity and wellbeing, understood through community and culture.',
    'economics-and-development': 'How economies work, from markets and enterprise to remittances, energy and sustainable development.',
    'ai-technology-and-digital-futures': 'Artificial intelligence, digital technology and their place in society.',
    'public-policy-and-governance': 'How public decisions are made, implemented and held to account, with evidence and ethics.',
    'waiyaki-wa-hinga': 'History, leadership and memory through the life and legacy of Waiyaki wa Hinga.',
  },
  areaNames: {
    'mind-and-wellbeing': 'Mind and Wellbeing',
    'economics-and-development': 'Economics and Development',
    'ai-technology-and-digital-futures': 'AI, Technology and Digital Futures',
    'public-policy-and-governance': 'Public Policy and Governance',
    'waiyaki-wa-hinga': 'Waiyaki wa Hinga Heritage and Leadership Collection',
  },
  availableOne: '1 course available',
  availableMany: '{count} courses available',
  inDevelopment: 'Courses in development',
  viewArea: 'View courses',
  viewAreaLabel: 'View courses in {area}',

  whyHeading: 'Why Learn With Tamu Academy?',
  benefits: [
    { title: 'Free Education', body: 'Access available courses without tuition fees.' },
    { title: 'Learn at Your Own Pace', body: 'Study around your schedule and progress at a comfortable pace.' },
    { title: 'Research-Informed Curriculum', body: 'Explore academic research, credible publications, documented case studies and practical learning activities.' },
    { title: 'Verified Certificates', body: 'Earn QR-verifiable certificates upon successfully meeting course completion requirements.' },
    { title: 'Global Perspectives', body: 'Explore global issues through African, diaspora and diverse international perspectives.' },
    { title: 'Accessible Learning', body: 'Learn across supported devices through an accessible and flexible digital learning experience.' },
  ],

  whoHeading: 'Who Can Learn With Us?',
  whoIntro: 'Tamu Academy is open to anyone who wants to learn, including:',
  audiences: [
    'Students and recent graduates',
    'Working professionals',
    'Entrepreneurs',
    'Educators',
    'Community leaders',
    'Lifelong learners',
  ],

  orgHeading: 'Learning for Organizations',
  orgBody: 'Tamu Academy offers flexible learning opportunities for individuals and organizations. Schools, universities, educators and community organizations can explore incorporating our courses into their educational programs.',
  orgCta: 'Contact Us About Your Organization',

  startHeading: 'Your next learning experience starts here.',
  startBody: 'Browse the catalog, open a free preview and start learning at your own pace.',

  metaTitle: 'About Tamu Academy | Free Online Courses',
  metaDescription: 'Tamu Academy is an online learning platform offering free, self-paced, research-informed courses in economics, sustainable development, public policy, technology, wellbeing, history and leadership, with QR-verifiable certificates.',
};

const ICONS = [BookOpen, Clock, FlaskConical, BadgeCheck, Globe2, Smartphone];

const bodyText = { color: 'rgba(243,234,216,0.78)', fontSize: '1rem', lineHeight: 1.8, fontWeight: 300, margin: '0 0 1.25rem' };
const card = { padding: '1.4rem', border: '1px solid rgba(232,184,91,0.18)', borderRadius: '6px', backgroundColor: 'rgba(243,234,216,0.02)' };
const cardTitle = { color: '#f8f0df', fontSize: '1.1rem', fontWeight: 500, lineHeight: 1.3, margin: '0 0 0.5rem' };
const cardBody = { color: 'rgba(243,234,216,0.72)', fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300, margin: 0 };
const primaryBtn = { display: 'inline-flex', alignItems: 'center', minHeight: '44px', padding: '0.7rem 1.4rem', borderRadius: '3px', background: '#e8b85b', color: '#24150f', fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, textDecoration: 'none' };
const secondaryBtn = { ...primaryBtn, background: 'transparent', color: '#e8b85b', border: '1px solid rgba(232,184,91,0.6)' };
const grid = (min) => ({ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${min}, 1fr))`, gap: '1rem', margin: 0, padding: 0, listStyle: 'none' });

export default function About() {
  const { t } = useTranslation();
  const { content: c } = useTranslatedContent('about', CONTENT);

  const availability = (count) => {
    if (count === 0) return c.inDevelopment;
    if (count === 1) return c.availableOne;
    return fillTemplate(c.availableMany, { count });
  };

  return (
    <PageLayout>
      <PageMeta title={c.metaTitle} description={c.metaDescription} path="/about" />
      <PageBreadcrumbs items={[{ label: t('nav.home'), to: '/' }, { label: t('nav.about') }]} />

      {/* 1. About Tamu Academy */}
      <PageHero eyebrow={c.heroEyebrow} heading={c.heroHeading} subheading={c.heroSubheading} />
      <PageSection>
        <p className="font-body" style={bodyText}>{c.heroBody}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
          <Link to="/courses" className="font-body" style={primaryBtn}>{c.exploreCourses}</Link>
          <Link to="/register" className="font-body" style={secondaryBtn}>{c.createAccount}</Link>
        </div>
      </PageSection>

      {/* 2. Learning areas, with availability from the course registry */}
      <PageSection heading={c.areasHeading} tone="tinted">
        <p className="font-body" style={bodyText}>{c.areasIntro}</p>
        <ul style={grid('240px')}>
          {LEARNING_AREAS.map((area) => {
            const name = (c.areaNames && c.areaNames[area.id]) || area.label;
            const count = getLiveCourseSlugsForArea(area.id).length;
            return (
              <li key={area.id} style={{ ...card, display: 'flex', flexDirection: 'column' }}>
                <h3 className="font-heading" style={cardTitle}>{name}</h3>
                <p className="font-body" style={{ ...cardBody, flexGrow: 1 }}>{c.areaDescriptions && c.areaDescriptions[area.id]}</p>
                <p className="font-body" style={{ color: '#e8b85b', fontSize: '0.8rem', fontWeight: 500, margin: '0.9rem 0 0.6rem' }}>{availability(count)}</p>
                <Link
                  to={`/courses#${area.id}`}
                  aria-label={fillTemplate(c.viewAreaLabel, { area: name })}
                  className="font-body"
                  style={{ color: '#f3e7cf', fontSize: '0.88rem', textDecoration: 'underline', textUnderlineOffset: '3px', alignSelf: 'flex-start' }}
                >
                  {c.viewArea} &rarr;
                </Link>
              </li>
            );
          })}
        </ul>
      </PageSection>

      {/* 3. Why learn with Tamu Academy */}
      <PageSection heading={c.whyHeading}>
        <ul style={grid('250px')}>
          {(c.benefits || []).map((b, i) => {
            const Icon = ICONS[i] || BookOpen;
            return (
              <li key={b.title} style={card}>
                <Icon size={22} aria-hidden="true" style={{ color: '#e8b85b', marginBottom: '0.6rem' }} />
                <h3 className="font-heading" style={cardTitle}>{b.title}</h3>
                <p className="font-body" style={cardBody}>{b.body}</p>
              </li>
            );
          })}
        </ul>
      </PageSection>

      {/* 4. Who can learn */}
      <PageSection heading={c.whoHeading} tone="tinted">
        <p className="font-body" style={bodyText}>{c.whoIntro}</p>
        <ul style={grid('200px')}>
          {(c.audiences || []).map((a) => (
            <li key={a} className="font-body" style={{ ...card, color: '#f3e7cf', fontSize: '0.98rem', padding: '1rem 1.2rem' }}>{a}</li>
          ))}
        </ul>
      </PageSection>

      {/* 5. Learning for organizations */}
      <PageSection heading={c.orgHeading} id="partnerships">
        <p className="font-body" style={bodyText}>{c.orgBody}</p>
        <Link to="/contact?type=partnership" className="font-body" style={secondaryBtn}>{c.orgCta}</Link>
      </PageSection>

      {/* 6. Start learning */}
      <PageSection heading={c.startHeading} tone="tinted">
        <p className="font-body" style={bodyText}>{c.startBody}</p>
        <Link to="/courses" className="font-body" style={primaryBtn}>{c.exploreCourses}</Link>
      </PageSection>
    </PageLayout>
  );
}
