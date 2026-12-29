import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import PageMeta from '@/components/seo/PageMeta';
import PageLayout from '@/components/page/PageLayout';
import PageHero from '@/components/page/PageHero';
import PageSection from '@/components/page/PageSection';
import InsightStatCard from '@/components/insights/InsightStatCard';
import TranslationReviewCard from '@/components/insights/TranslationReviewCard';
import CapstoneReviewCard from '@/components/insights/CapstoneReviewCard';
import EnrollmentTrendChart from '@/components/insights/EnrollmentTrendChart';
import CourseBreakdownChart from '@/components/insights/CourseBreakdownChart';
import ModuleEngagementTable from '@/components/insights/ModuleEngagementTable';
import ModuleMilestonesChart from '@/components/insights/ModuleMilestonesChart';
import DiasporaProgressMap from '@/components/insights/DiasporaProgressMap';
import FollowUpInquiries from '@/components/insights/FollowUpInquiries';
import VoicesOfChangeAnnouncement from '@/components/insights/VoicesOfChangeAnnouncement';
import LearnerWelcomeSender from '@/components/insights/LearnerWelcomeSender';
import VoicesOpenTracking from '@/components/insights/VoicesOpenTracking';
import CertificateCorrection from '@/components/insights/CertificateCorrection';
import OutreachSenderCard from '@/components/insights/OutreachSenderCard';
import SokoContentReviewPanel from '@/components/insights/SokoContentReviewPanel';
import ModuleProgressExportCard from '@/components/insights/ModuleProgressExportCard';
import SokoFacilitatorReviewPanel from '@/components/insights/SokoFacilitatorReviewPanel';
import QaReviewPanel from '@/components/insights/QaReviewPanel';
import { useTranslation } from '@/lib/i18n';
import { useAuth } from '@/lib/AuthContext';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

// Visible text on this screen, translated with the rest of the page.
const UI_TEXT = {
  certificateCorrections: 'Certificate Corrections',
  sautiZaSokoContentReview: 'Sauti za Soko Content Review',
  sautiZaSokoPeerFacilitator: 'Sauti za Soko Peer Facilitator Review',
  courseJourneyAndQualityAssurance: 'Course Journey and Quality Assurance',
};

const bodyText = { color: 'rgba(243,234,216,0.7)', fontSize: '0.92rem', lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif", fontWeight: 300, maxWidth: '640px' };
const cardStyle = { padding: '1.5rem 1.75rem', border: '1px solid rgba(232,184,91,0.18)', borderRadius: '4px', backgroundColor: 'rgba(243,234,216,0.015)' };

export default function CommunityInsights() {
  const { content: uiText } = useTranslatedContent('ui-pages-communityinsights', UI_TEXT);
  const { t } = useTranslation();
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    base44.functions.invoke('getCommunityInsights', {})
      .then(res => {
        if (cancelled) return;
        setData(res && res.data ? res.data : null);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setError(true);
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const courseLabels = {
    'understanding-african-economies-and-the-global-system': t('insights.courseEconomics'),
    'mental-health-community-and-culture': t('insights.courseMentalHealth'),
  };
  const chartLabels = {
    enrollments: t('insights.enrollments'),
    completions: t('insights.completions'),
    certificates: t('insights.certificates'),
    courses: courseLabels,
  };

  return (
    <PageLayout>
      <PageMeta
        title={`${t('insights.pageTitle')} — Tamu Academy`}
        description={t('insights.pageDescription')}
        path="/insights"
      />
      <PageHero
        eyebrow={t('insights.eyebrow')}
        heading={t('insights.heading')}
        subheading={t('insights.intro')}
      />

      {isAdmin && (
        <>
          <PageSection>
            <TranslationReviewCard />
          </PageSection>

          <PageSection>
            <CapstoneReviewCard />
          </PageSection>

          <PageSection>
            <FollowUpInquiries />
          </PageSection>

          <PageSection>
            <ModuleProgressExportCard />
          </PageSection>

          <PageSection>
            <LearnerWelcomeSender />
          </PageSection>

          <PageSection>
            <OutreachSenderCard
              label="Course progress reminders"
              heading="Encourage learners who are partway through"
              description="Reaches learners who have finished at least one module of a course they are still working on, and links them straight to their next module. Runs automatically every Monday morning, and no learner hears from this stream or the check-in stream more than once a fortnight."
              functionName="sendCourseProgressReminder"
              sendVerb="a progress reminder"
              sentNote="Each recipient's next reminder is held off for a fortnight. Future reminders go out automatically."
            />
          </PageSection>

          <PageSection>
            <OutreachSenderCard
              label="Completion follow-up"
              heading="Follow up with learners who have finished"
              description="A separate note for learners who completed a course, thanking them, linking their certificate, and inviting them to share their experience or start the other course. Sent once per course, at least three days after completion so it never lands with the certificate email."
              functionName="sendCompletionFollowUp"
              sendVerb="a completion follow-up"
              sentNote="This is sent once per completed course. Future completions are followed up automatically."
            />
          </PageSection>

          <PageSection>
            <OutreachSenderCard
              label="Historical course invitation"
              heading="Reconnect with everyone we wrote to before"
              description="Reaches the people who were told about the two courses before they were complete and never enrolled: everyone previously emailed about them, plus early access signups who asked to hear from us. Registered learners are left out because the streams above already write to them, and nobody receives this invitation twice. Sends in batches of 40, so a large list drains over several reviewed sends."
              functionName="sendHistoricalCourseInvitation"
              sendVerb="this invitation"
              recipientNoun="contact"
              sentNote="Each contact is recorded once sent, so they will never receive this invitation again."
            />
          </PageSection>

          <PageSection>
            <VoicesOfChangeAnnouncement />
          </PageSection>

          <PageSection>
            <VoicesOpenTracking />
          </PageSection>

          <PageSection heading={uiText.certificateCorrections}>
            <CertificateCorrection />
          </PageSection>

          <PageSection heading={uiText.sautiZaSokoContentReview}>
            <SokoContentReviewPanel />
          </PageSection>

          <PageSection heading={uiText.sautiZaSokoPeerFacilitator}>
            <SokoFacilitatorReviewPanel />
          </PageSection>

          <PageSection heading={uiText.courseJourneyAndQualityAssurance}>
            <QaReviewPanel />
          </PageSection>
        </>
      )}

      {loading ? (
        <PageSection heading={t('insights.loadingMessage')}>
          <div style={cardStyle}>
            <p style={{ ...bodyText, margin: 0, fontStyle: 'italic', color: 'rgba(243,234,216,0.5)' }}>
              {t('insights.loadingMessage')}
            </p>
          </div>
        </PageSection>
      ) : error ? (
        <PageSection heading={t('insights.pageTitle')}>
          <div style={cardStyle}>
            <p style={{ ...bodyText, margin: 0 }}>
              {t('insights.errorMessage')}
            </p>
          </div>
        </PageSection>
      ) : data && data.totals.enrollments === 0 ? (
        <PageSection>
          <div style={cardStyle}>
            <p style={{ ...bodyText, margin: 0, fontStyle: 'italic' }}>
              {t('insights.emptyMessage')}
            </p>
          </div>
        </PageSection>
      ) : data ? (
        <>
          <PageSection heading={t('insights.totalsHeading')}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
              <InsightStatCard value={data.totals.enrollments} label={t('insights.statEnrollments')} />
              <InsightStatCard value={data.totals.completions} label={t('insights.statCompletions')} />
              <InsightStatCard value={data.totals.certificates} label={t('insights.statCertificates')} />
              <InsightStatCard value={data.totals.activeLearners} label={t('insights.statActiveLearners')} />
              <InsightStatCard value={`${data.totals.avgProgress}%`} label={t('insights.statAvgProgress')} />
              <InsightStatCard value={data.totals.stories} label={t('insights.statStories')} />
            </div>
          </PageSection>

          <DiasporaProgressMap data={data} courseLabels={courseLabels} t={t} />

          {data.enrollmentTrend.length > 0 && (
            <PageSection heading={t('insights.trendHeading')}>
              <p style={{ ...bodyText, marginBottom: '1.5rem' }}>{t('insights.trendIntro')}</p>
              <EnrollmentTrendChart data={data.enrollmentTrend} labels={chartLabels} />
            </PageSection>
          )}

          <PageSection heading={t('insights.courseHeading')}>
            <p style={{ ...bodyText, marginBottom: '1.5rem' }}>{t('insights.courseIntro')}</p>
            <CourseBreakdownChart data={data.courseBreakdown} labels={chartLabels} />
          </PageSection>

          {isAdmin && data.moduleFunnel && data.moduleFunnel.length > 0 && (
            <PageSection heading={t('insights.funnelHeading')}>
              <p style={{ ...bodyText, marginBottom: '1.5rem' }}>{t('insights.funnelIntro')}</p>
              <ModuleEngagementTable
                rows={data.moduleFunnel}
                labels={{
                  module: t('insights.funnelModule'),
                  enrolled: t('insights.funnelEnrolled'),
                  opened: t('insights.funnelOpened'),
                  completed: t('insights.funnelCompleted'),
                  completedCourse: t('insights.funnelCompletedCourse'),
                }}
              />
            </PageSection>
          )}

          {data.moduleMilestones.length > 0 && (
            <PageSection heading={t('insights.moduleHeading')}>
              <p style={{ ...bodyText, marginBottom: '1.5rem' }}>{t('insights.moduleIntro')}</p>
              <ModuleMilestonesChart data={data.moduleMilestones} labels={chartLabels} />
            </PageSection>
          )}

          {data.geographicReach.length > 0 && (
            <PageSection heading={t('insights.geoHeading')}>
              <p style={{ ...bodyText, marginBottom: '1.5rem' }}>{t('insights.geoIntro')}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {data.geographicReach.map(g => (
                  <div key={g.country} style={{
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    padding: '0.5rem 1rem', border: '1px solid rgba(232,184,91,0.18)',
                    borderRadius: '4px', backgroundColor: 'rgba(243,234,216,0.02)',
                  }}>
                    <span style={{ color: '#f8f0df', fontSize: '0.85rem', fontFamily: "'DM Sans', sans-serif" }}>{g.country}</span>
                    <span style={{ color: '#e8b85b', fontSize: '0.85rem', fontWeight: 500, fontFamily: "'DM Sans', sans-serif" }}>{g.count}</span>
                  </div>
                ))}
              </div>
            </PageSection>
          )}

          {data.storyStats.total > 0 && (
            <PageSection heading={t('insights.storyHeading')}>
              <p style={{ ...bodyText, marginBottom: '1.5rem' }}>{t('insights.storyIntro')}</p>
              <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ color: '#e8b85b', fontSize: '2.2rem', fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, lineHeight: 1 }}>
                    {data.storyStats.total}
                  </div>
                  <div style={{ color: 'rgba(243,234,216,0.6)', fontSize: 'max(0.68rem, var(--tamu-text-floor, 0px))', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: "'DM Sans', sans-serif", marginTop: '0.4rem' }}>
                    {t('insights.statStories')}
                  </div>
                </div>
                <div>
                  <div style={{ color: '#e8b85b', fontSize: '2.2rem', fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, lineHeight: 1 }}>
                    {data.storyStats.avgRating > 0 ? `${data.storyStats.avgRating} \u2605` : '—'}
                  </div>
                  <div style={{ color: 'rgba(243,234,216,0.6)', fontSize: 'max(0.68rem, var(--tamu-text-floor, 0px))', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: "'DM Sans', sans-serif", marginTop: '0.4rem' }}>
                    {t('insights.avgRating')}
                  </div>
                </div>
              </div>
            </PageSection>
          )}
        </>
      ) : null}
    </PageLayout>
  );
}