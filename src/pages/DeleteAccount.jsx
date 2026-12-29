import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import PageLayout from '@/components/page/PageLayout';
import PageHero from '@/components/page/PageHero';
import PageSection from '@/components/page/PageSection';
import { DeletionLists, SUPPORT_EMAIL } from '@/components/profile/DeleteAccountCard';
import { useAuth } from '@/lib/AuthContext';
import { useTranslation } from '@/lib/i18n';
import { fillTemplate } from '@/lib/i18n/fill-template';

/**
 * /delete-account — the public account deletion page that Google Play's
 * Data safety form links to. It works without signing in: it explains how to
 * delete an account in the app or on the site, sends signed-in learners
 * straight to the deletion form on My Profile, and tells anyone who cannot
 * sign in how to ask by email. After a deletion the learner lands here with
 * ?deleted=1 and sees a confirmation.
 */
export default function DeleteAccount() {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();
  const [params] = useSearchParams();
  const deleted = params.get('deleted') === '1';
  const profileTarget = '/profile#delete-account';

  return (
    <PageLayout>
      <PageMeta title={t('accountDeletion.metaTitle')} description={t('accountDeletion.metaDescription')} path="/delete-account" />
      <PageHero
        eyebrow={t('accountDeletion.pageEyebrow')}
        heading={deleted ? t('accountDeletion.doneHeading') : t('accountDeletion.pageHeading')}
        subheading={deleted ? t('accountDeletion.doneBody') : t('accountDeletion.pageIntro')}
      />
      {!deleted && (
        <>
          <PageSection heading={t('accountDeletion.stepsHeading')} style={{ marginBottom: 0 }}>
            <ol className="font-body" style={S.steps}>
              <li>{t('accountDeletion.step1')}</li>
              <li>{t('accountDeletion.step2')}</li>
              <li>{t('accountDeletion.step3')}</li>
            </ol>
            <Link
              to={isAuthenticated ? profileTarget : `/login?returnTo=${encodeURIComponent('/delete-account')}`}
              className="font-body"
              style={S.cta}
            >
              {isAuthenticated ? t('accountDeletion.goToDeletion') : t('accountDeletion.signInToDelete')}
            </Link>
          </PageSection>
          <PageSection style={{ marginBottom: 0 }}>
            <div style={{ maxWidth: '640px' }}><DeletionLists t={t} /></div>
          </PageSection>
          <PageSection heading={t('accountDeletion.cannotSignInHeading')} tone="tinted">
            <p className="font-body" style={S.body}>
              {fillTemplate(t('accountDeletion.cannotSignInBody'), { email: SUPPORT_EMAIL })}
            </p>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="font-body" style={S.link}>{SUPPORT_EMAIL}</a>
          </PageSection>
        </>
      )}
      <PageSection>
        <Link to="/privacy" className="font-body" style={S.link}>{t('accountDeletion.privacyLink')}</Link>
      </PageSection>
    </PageLayout>
  );
}

const S = {
  steps: { color: 'rgba(243,234,216,0.85)', fontSize: '0.97rem', lineHeight: 1.8, paddingLeft: '1.3rem', listStyle: 'decimal', maxWidth: '640px', marginBottom: '1.5rem' },
  body: { color: 'rgba(243,234,216,0.85)', fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '640px', marginBottom: '0.75rem' },
  cta: { display: 'inline-flex', alignItems: 'center', minHeight: '48px', padding: '0.7rem 1.4rem', fontSize: '0.95rem', fontWeight: 500, color: '#1a0f0a', backgroundColor: '#e8b85b', borderRadius: '3px', textDecoration: 'none' },
  link: { display: 'inline-flex', alignItems: 'center', minHeight: '44px', color: '#e8b85b', fontSize: '0.95rem', textDecoration: 'underline', textUnderlineOffset: '3px' },
};
