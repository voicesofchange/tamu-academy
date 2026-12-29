import React from 'react';
import { Link } from 'react-router-dom';
import CoursePageTemplate from '@/components/courses/CoursePageTemplate';
import CourseOverviewSection from '@/components/courses/CourseOverviewSection';
import StatusBadge from '@/components/page/StatusBadge';
import SokoCourseProgress from '@/components/courses/soko/SokoCourseProgress';
import { useSokoLabels } from '@/components/courses/soko/SokoLabelsProvider';
import {
  SAUTI_ZA_SOKO_COURSE,
  SAUTI_ZA_SOKO_COURSE_SLUG,
  SAUTI_ZA_SOKO_PEER_TRACK,
} from '@/lib/sauti-za-soko-tracks';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { useTranslation } from '@/lib/i18n';
import { restoreCourse } from '@/lib/i18n/restore-course';

/**
 * Sauti za Soko — the course overview page. It reuses the shared course
 * overview layout and supplies its own progress component, plus a section
 * describing the optional Peer Facilitator track.
 *
 * The course's own text is translated through the shared system; the course
 * name (Sauti za Soko) is on the do-not-translate list and comes back exactly
 * as written. The slug and module routes are restored afterwards.
 */
export default function SautiZaSoko() {
  const labels = useSokoLabels();
  const { language } = useTranslation();
  const { content } = useTranslatedContent('soko-course-overview', SAUTI_ZA_SOKO_COURSE);
  const { content: peerTrack } = useTranslatedContent('soko-peer-track', SAUTI_ZA_SOKO_PEER_TRACK);
  return (
    <CoursePageTemplate
      course={restoreCourse(content, SAUTI_ZA_SOKO_COURSE, language)}
      progressSlot={<SokoCourseProgress />}
    >
      <CourseOverviewSection
        surface="light"
        eyebrow={labels.peerTrackEyebrow}
        heading={peerTrack.title}
      >
        <div style={{ padding: '28px 32px', border: '1px solid #dcc8a8', borderRadius: '4px', background: '#fffaf1' }}>
          <div style={{ marginBottom: '0.85rem' }}>
            <StatusBadge label={peerTrack.certificate} tone="light" />
          </div>
          <p className="font-body" style={{ color: '#725a46', fontSize: '15px', lineHeight: 1.75, fontWeight: 300, marginBottom: '1.25rem' }}>
            {labels.peerSummary}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', marginBottom: '1.5rem' }}>
            <div style={{ padding: '16px 18px', border: '1px solid #dcc8a8', borderRadius: '4px', background: '#fffdf8' }}>
              <span className="font-body" style={{ color: '#85561a', fontSize: 'max(10px, var(--tamu-text-floor, 0px))', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 500, display: 'block', marginBottom: '0.3rem' }}>
                {labels.peerEntryRequirementLabel}
              </span>
              <span className="font-body" style={{ color: '#725a46', fontSize: '13px', lineHeight: 1.6 }}>
                {labels.peerEntryRequirement}
              </span>
            </div>
            <div style={{ padding: '16px 18px', border: '1px solid #dcc8a8', borderRadius: '4px', background: '#fffdf8' }}>
              <span className="font-body" style={{ color: '#85561a', fontSize: 'max(10px, var(--tamu-text-floor, 0px))', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 500, display: 'block', marginBottom: '0.3rem' }}>
                {labels.peerEstimatedTimeLabel}
              </span>
              <span className="font-body" style={{ color: '#725a46', fontSize: '13px', lineHeight: 1.6 }}>
                {labels.peerEstimatedTime}
              </span>
            </div>
          </div>
          <Link
            to={`/courses/${SAUTI_ZA_SOKO_COURSE_SLUG}/peer-facilitator`}
            className="font-body tamu-tap"
            style={{ display: 'inline-flex', alignItems: 'center', color: '#9b5d1d', fontSize: 'max(11px, var(--tamu-text-floor, 0px))', letterSpacing: '0.13em', textTransform: 'uppercase', textDecoration: 'none', fontWeight: 500, borderBottom: '1px solid #c18a36', paddingBottom: '2px' }}
          >
            {labels.peerViewTrack} &rarr;
          </Link>
        </div>
      </CourseOverviewSection>
    </CoursePageTemplate>
  );
}