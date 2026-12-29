import React from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, ClipboardList } from 'lucide-react';
import StatusBadge from '@/components/page/StatusBadge';
import { useTranslation } from '@/lib/i18n';
import { useTranslatedLabel } from '@/lib/i18n/useTranslatedLabel';

/**
 * CourseCredentialPreview — the "Credential & Capstone" block of a course
 * page: one plain statement that the course awards a free, QR-verifiable
 * certificate (with a link to the public verification page), and the
 * course's practical deliverable from its own data (the milestone title,
 * status, description and, where the course has them, the points the final
 * analysis covers). `children` adds course-specific detail under the
 * deliverable, such as Building Wealth Together's capstone options.
 *
 * Course pages never show a sample or mock certificate: the real certificate
 * is only rendered for a learner who has earned it (the course certificate
 * pages) and on the public verification page for an issued code.
 */
export default function CourseCredentialPreview({ course, children }) {
  const { t } = useTranslation();
  const milestone = course.milestone || null;
  const milestoneStatus = useTranslatedLabel(milestone ? milestone.status : null);

  return (
    <div className="ccp">
      <style>{CCP_CSS}</style>
      <p className="font-body ccp-statement">
        <BadgeCheck size={18} aria-hidden="true" />
        <span>
          {t('course.certificateStatement')}{' '}
          <Link to="/verify" className="ccp-link">{t('course.verifyLink')}</Link>
        </span>
      </p>

      {milestone && (
        <div className="ccp-deliverable">
          <p className="font-body ccp-eyebrow"><ClipboardList size={15} aria-hidden="true" /> {t('course.practicalDeliverable')}</p>
          <h3 className="font-heading ccp-title">{milestone.title}</h3>
          {milestone.status && <div style={{ marginBottom: '0.85rem' }}><StatusBadge label={milestoneStatus} tone="light" /></div>}
          {milestone.description && <p className="font-body ccp-body">{milestone.description}</p>}
          {Array.isArray(milestone.analysisPoints) && milestone.analysisPoints.length > 0 && (
            <>
              <p className="font-body ccp-sub">{t('course.finalAnalysis')}</p>
              <ul className="font-body ccp-points">
                {milestone.analysisPoints.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </>
          )}
          {children}
        </div>
      )}
    </div>
  );
}

const CCP_CSS = `
.ccp { display: grid; gap: 1.25rem; max-width: 760px; }
.ccp-statement { display: flex; align-items: flex-start; gap: 0.6rem; margin: 0; color: #39251b; font-size: 0.98rem; line-height: 1.65; }
.ccp-statement svg { color: #85561a; flex-shrink: 0; margin-top: 0.2rem; }
.ccp-link { color: #9b5d1d; font-weight: 600; text-decoration: none; border-bottom: 1px solid #c18a36; white-space: nowrap; }
.ccp-link:focus-visible { outline: 2px solid #85561a; outline-offset: 2px; }
.ccp-deliverable { border: 1px solid #dcc8a8; border-radius: 8px; background: #fffaf1; padding: 1.5rem 1.6rem; }
.ccp-eyebrow { display: inline-flex; align-items: center; gap: 0.4rem; color: #85561a; font-size: max(0.66rem, var(--tamu-text-floor, 0px)); letter-spacing: 0.16em; text-transform: uppercase; font-weight: 600; margin: 0 0 0.6rem; }
.ccp-title { color: #39251b; font-size: 1.35rem; font-weight: 400; line-height: 1.25; margin: 0 0 0.75rem; }
.ccp-body { color: #725a46; font-size: 0.92rem; line-height: 1.7; margin: 0 0 1rem; }
.ccp-sub { color: #85561a; font-size: max(0.64rem, var(--tamu-text-floor, 0px)); letter-spacing: 0.16em; text-transform: uppercase; font-weight: 600; margin: 0 0 0.5rem; }
.ccp-points { color: #725a46; font-size: 0.88rem; line-height: 1.65; margin: 0 0 1rem; padding-left: 1.15rem; }
`;
