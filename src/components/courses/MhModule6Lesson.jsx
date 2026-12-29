import React, { useState } from 'react';
import PageMeta from '@/components/seo/PageMeta';
import ModuleLessonLayout from '@/components/courses/module/ModuleLessonLayout';
import ModuleLessonSection from '@/components/courses/module/ModuleLessonSection';
import CoursePractice from '@/components/courses/shared/CoursePractice';
import ModuleBreadcrumbs from '@/components/courses/module/ModuleBreadcrumbs';
import ModuleHero from '@/components/courses/module/ModuleHero';
import ModuleProgressBar from '@/components/courses/module/ModuleProgressBar';
import LessonVideo from '@/components/courses/module/LessonVideo';
import MhKijaniScenario from '@/components/courses/MhKijaniScenario';
import MhAmplifyLab from '@/components/courses/MhAmplifyLab';
import MhModule6KnowledgeCheck from '@/components/courses/MhModule6KnowledgeCheck';
import MhModule6Progress from '@/components/courses/MhModule6Progress';
import { GoldDivider } from '@/components/courses/MhLessonOrnaments';
import MhModuleNav from '@/components/courses/MhModuleNav';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { fillTemplate } from '@/lib/i18n/fill-template';
import { MH_MODULE_CONTENT } from '@/lib/i18n/mh-module-content';

// Visible text on this screen, translated with the rest of the page.
const UI_TEXT = {
  requiredEducationalDisclaimer: 'Required educational disclaimer',
  amplifySafetyWarning: 'AMPLIFY safety warning',
  fictionalOrPublicSituationReminder: 'Fictional or public situation reminder',
  privacyNotice: 'Privacy notice',
  personalDisclosureNotice: 'Personal disclosure notice',
  contentAndSafetyNoteBefore: 'Content and safety note before media',
  contentAndSafetyNoteBefore2: 'Content and safety note before explanation and cases',
  contentAndSafetyNoteBefore3: 'Content and safety note before interactive scenario',
  contentAndSafetyNoteBefore4: 'Content and safety note before applied activity',
};

const bodyText = { color: 'rgba(243,234,216,0.78)', fontSize: '0.97rem', lineHeight: 1.85, fontWeight: 300 };
const eyebrowStyle = { color: '#e8b85b', fontSize: 'max(0.6rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 500 };
const termHeading = { color: '#f8f0df', fontSize: 'clamp(1.05rem, 2.2vw, 1.3rem)', fontWeight: 400, lineHeight: 1.3, margin: '0 0 0.55rem' };
const competencyBoxStyle = { padding: '1.25rem 1.5rem', border: '1px solid rgba(232,184,91,0.22)', borderRadius: '4px', backgroundColor: 'rgba(243,234,216,0.015)', marginTop: '1.5rem' };
const disclaimerBoxStyle = { padding: '1.4rem 1.6rem', border: '1px solid rgba(232,184,91,0.28)', borderRadius: '4px', backgroundColor: 'rgba(232,184,91,0.05)', marginTop: '1.5rem' };
const boxStyle = { padding: '1.4rem 1.6rem', border: '1px solid rgba(232,184,91,0.22)', borderRadius: '4px', backgroundColor: 'rgba(243,234,216,0.02)' };
const externalLinkStyle = { color: '#e8b85b', textDecoration: 'none', borderBottom: '1px dotted rgba(232,184,91,0.5)' };
/** @type {import('react').CSSProperties} */
const reflectionTextareaStyle = { width: '100%', maxWidth: '100%', boxSizing: 'border-box', padding: '0.85rem 1rem', backgroundColor: 'rgba(243,234,216,0.04)', border: '1px solid rgba(232,184,91,0.3)', borderRadius: '4px', color: '#f8f0df', fontSize: '0.97rem', lineHeight: 1.6, fontFamily: 'inherit', resize: 'vertical' };
const reflectionClearButtonStyle = { marginTop: '1.25rem', background: 'transparent', border: '1px solid rgba(232,184,91,0.35)', borderRadius: '2px', padding: '0.55rem 1.2rem', color: 'rgba(232,184,91,0.85)', fontSize: 'max(0.72rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 500, cursor: 'pointer' };
const writtenAltBoxStyle = { marginTop: '1.5rem', padding: '1.4rem 1.6rem', border: '1px solid rgba(232,184,91,0.25)', borderRadius: '4px', backgroundColor: 'rgba(243,234,216,0.025)' };

function renderParagraphs(paragraphs) {
  if (!Array.isArray(paragraphs) || paragraphs.length === 0) return null;
  return paragraphs.map((p, i) => <p key={i} className="font-body" style={{ ...bodyText, marginBottom: '1.15rem' }}>{p}</p>);
}
function renderObjectives(items) {
  return <ol className="font-body" style={{ ...bodyText, margin: 0, paddingLeft: '1.4rem' }}>{items.map((o, i) => <li key={i} style={{ marginBottom: '0.7rem' }}>{o}</li>)}</ol>;
}
function renderNumberedItems(items) {
  return <ol className="font-body" style={{ ...bodyText, margin: '0 0 1.15rem 1.4rem' }}>{items.map((it, i) => <li key={i} style={{ marginBottom: '0.6rem' }}>{it}</li>)}</ol>;
}

function renderExplanation(section, c) {
  return (
    <ModuleLessonSection key={section.sectionId} id={section.sectionId} eyebrow={c.explanationEyebrow} heading={section.heading}>
      {section.paragraphs && renderParagraphs(section.paragraphs)}
      {section.numberedItems && renderNumberedItems(section.numberedItems)}
      {section.subBlocks && section.subBlocks.map((block, bi) => (
        <React.Fragment key={bi}>
          {block.label && <p className="font-body" style={{ ...bodyText, fontWeight: 500, marginBottom: '0.5rem' }}>{block.label}</p>}
          {block.numberedItems && renderNumberedItems(block.numberedItems)}
        </React.Fragment>
      ))}
      {section.trailingParagraphs && renderParagraphs(section.trailingParagraphs)}
    </ModuleLessonSection>
  );
}

function renderWrittenAlternative(writtenAltBoxStyle, bodyText, eyebrowStyle, section, c) {
  if (!section) return null;
  return (
    <div style={writtenAltBoxStyle} aria-label={c.writtenLearningAlternative}>
      <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>{c.writtenLearningAlternative}</span>
      <h4 className="font-heading" style={{ color: '#f8f0df', fontSize: '1.05rem', fontWeight: 400, margin: '0 0 0.7rem' }}>{section.heading}</h4>
      {section.paragraphs && renderParagraphs(section.paragraphs)}
      {section.numberedItems && renderNumberedItems(section.numberedItems)}
      {section.subBlocks && section.subBlocks.map((block, bi) => (
        <React.Fragment key={bi}>
          {block.label && <p className="font-body" style={{ ...bodyText, fontWeight: 500, marginBottom: '0.5rem' }}>{block.label}</p>}
          {block.numberedItems && renderNumberedItems(block.numberedItems)}
        </React.Fragment>
      ))}
      {section.trailingParagraphs && renderParagraphs(section.trailingParagraphs)}
    </div>
  );
}

function renderMediaItem(item, attributionStatement, explanationSections, c) {
  const writtenAltSection = item.writtenAlternativeSectionId
    ? explanationSections.find((s) => s.sectionId === item.writtenAlternativeSectionId)
    : null;
  return (
    <div style={{ marginBottom: '2.5rem' }}>
      <LessonVideo video={{
        embedUrl: item.embedUrl, watchUrl: item.watchUrl, attributionLabel: item.attributionLabel,
        source: { title: item.title, speaker: item.speaker, publisher: item.publisher, watchUrl: item.watchUrl, whySelected: item.roleInModule, disclaimer: attributionStatement },
      }} />
      {item.officialPageUrl && (
        <p className="font-body" style={{ ...bodyText, marginTop: '0.5rem', marginBottom: '0.3rem' }}>
          <a href={item.officialPageUrl} target="_blank" rel="noopener noreferrer" aria-label={fillTemplate(c.opensInNewTabLabel, { label: item.officialPageLabel })} style={externalLinkStyle}>{item.officialPageLabel}</a>
          <span style={{ color: 'rgba(243,234,216,0.72)', fontSize: '0.78rem', marginLeft: '0.45rem' }}>{c.opensInNewTab}</span>
        </p>
      )}
      {item.secondaryOfficialPageUrl && (
        <p className="font-body" style={{ ...bodyText, marginTop: '0.3rem', marginBottom: 0 }}>
          <a href={item.secondaryOfficialPageUrl} target="_blank" rel="noopener noreferrer" aria-label={fillTemplate(c.opensInNewTabLabel, { label: item.secondaryOfficialPageLabel })} style={externalLinkStyle}>{item.secondaryOfficialPageLabel}</a>
          <span style={{ color: 'rgba(243,234,216,0.72)', fontSize: '0.78rem', marginLeft: '0.45rem' }}>{c.opensInNewTab}</span>
        </p>
      )}
      {item.contentNote && (
        <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', marginTop: '0.75rem', marginBottom: 0, color: 'rgba(243,234,216,0.6)', fontSize: '0.85rem' }}>{item.contentNote}</p>
      )}
      {renderWrittenAlternative(writtenAltBoxStyle, bodyText, eyebrowStyle, writtenAltSection, c)}
    </div>
  );
}

function renderOptionalMedia(item, attributionStatement, c) {
  return (
    <div style={{ ...boxStyle, marginBottom: '1.75rem' }}>
      <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>{c.optionalExtendedMedia}</span>
      <h4 className="font-heading" style={{ color: '#f8f0df', fontSize: '1.08rem', fontWeight: 400, margin: '0 0 0.4rem' }}>{item.title}</h4>
      <p className="font-body" style={{ ...bodyText, fontSize: '0.85rem', marginBottom: '0.3rem' }}>{c.publisherPrefix}: {item.publisher}</p>
      {item.approximateLength && <p className="font-body" style={{ ...bodyText, fontSize: '0.85rem', marginBottom: '0.3rem' }}>{item.approximateLength}</p>}
      <p className="font-body" style={{ ...bodyText, fontSize: '0.85rem', marginBottom: '0.75rem' }}>{item.roleInModule}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        <a href={item.watchUrl} target="_blank" rel="noopener noreferrer" style={externalLinkStyle}>{c.watchOnYouTube}</a>
      </div>
      <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', marginTop: '0.75rem', marginBottom: 0, color: 'rgba(243,234,216,0.6)', fontSize: '0.82rem' }}>{attributionStatement}</p>
    </div>
  );
}

export default function MhModule6Lesson({ course, module: mod, lesson }) {
  const { content: uiText } = useTranslatedContent('ui-components-courses-mhmodule6lesson', UI_TEXT);
  const { content: c } = useTranslatedContent('mh-module-lesson-shared', MH_MODULE_CONTENT);
  const coursePath = `/courses/${course.slug}`;
  const modulePath = `${coursePath}/${mod.route}`;

  const [reflectionText, setReflectionText] = useState('');
  const [knowledgeCheckGradedCount, setKnowledgeCheckGradedCount] = useState(0);

  const clearReflection = () => setReflectionText('');
  const handleKnowledgeCheckGraded = () => setKnowledgeCheckGradedCount((prev) => prev + 1);

  const safetyNoteBox = (ariaLabel) => (
    <div aria-label={ariaLabel} style={{ marginBottom: '1.6rem', padding: '1.4rem 1.6rem', border: '1px solid rgba(232,184,91,0.28)', borderRadius: '4px', backgroundColor: 'rgba(232,184,91,0.05)' }}>
      <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>{c.contentSafetyNote}</span>
      <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>{lesson.contentSafetyNote}</p>
    </div>
  );

  return (
    <ModuleLessonLayout>
      <PageMeta title={`${mod.number}: ${mod.title} | Tamu Academy`} description={mod.description} path={modulePath} noindex />
      <ModuleBreadcrumbs pillar={course.learningArea} track={course.title} course={course.title} coursePath={coursePath} moduleLabel={mod.number} />
      <ModuleProgressBar current={course.modules.findIndex((m) => m.route === mod.route) + 1} total={course.modules.length} />

      <ModuleHero
        courseSlug={course.slug}
        eyebrow={`${mod.number} · ${course.title}`}
        title={mod.title}
        subheading={mod.description}
        status={mod.status}
        metaItems={[
          { icon: 'Clock', label: `${c.estimatedTime}: ${mod.estimatedTime}` },
          { icon: 'Layers', label: `${c.learningArea}: ${course.learningArea}` },
        ]}
      />

      {/* 1. Module identity and educational disclaimer */}
      <ModuleLessonSection id="module-overview" eyebrow={c.overviewEyebrow} heading={c.moduleOverviewHeadingAlt}>
        {renderParagraphs(lesson.moduleOverview.paragraphs)}
        <div style={competencyBoxStyle}>
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>{c.moduleCompetency}</span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>{lesson.moduleOverview.competency}</p>
        </div>
      </ModuleLessonSection>

      {/* 2. Learning objectives */}
      <ModuleLessonSection id="learning-objectives" eyebrow={c.objectivesEyebrow} heading={c.objectivesHeading}>
        {renderObjectives(lesson.learningObjectives.objectives)}
        <div style={disclaimerBoxStyle} aria-label={uiText.requiredEducationalDisclaimer}>
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>{c.disclaimerLabel}</span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>{lesson.learningObjectives.earlyDisclaimer}</p>
        </div>
      </ModuleLessonSection>

      {/* 3. Core media */}
      <ModuleLessonSection id="core-media" eyebrow={c.coreMediaEyebrow} heading={c.requiredVideosHeading}>
        {safetyNoteBox(uiText.contentAndSafetyNoteBefore)}
        <p className="font-body" style={{ ...bodyText, marginBottom: '1.4rem' }}>{c.threeRequiredVideosIntro}</p>
        {lesson.coreMedia.required.map((item) => renderMediaItem(item, lesson.coreMedia.attributionStatement, lesson.explanation, c))}
        {lesson.coreMedia.optionalExtended && lesson.coreMedia.optionalExtended.length > 0 && (
          <>
            <h3 className="font-heading" style={{ ...termHeading, marginTop: '2rem' }}>{c.optionalExtendedMediaHeading}</h3>
            <p className="font-body" style={{ ...bodyText, marginBottom: '1.25rem', fontSize: '0.88rem', color: 'rgba(243,234,216,0.6)' }}>{c.optionalExtendedMediaNote}</p>
            {lesson.coreMedia.optionalExtended.map((item) => renderOptionalMedia(item, lesson.coreMedia.attributionStatement, c))}
          </>
        )}
      </ModuleLessonSection>

      {/* 4. Questions to consider */}
      <ModuleLessonSection id="questions-to-consider" eyebrow={c.watchEyebrow} heading={c.watchHeading}>
        <ol className="font-body" style={{ ...bodyText, margin: 0, paddingLeft: '1.4rem' }}>
          {lesson.questionsToConsider.map((q, i) => <li key={i} style={{ marginBottom: '0.85rem' }}>{q}</li>)}
        </ol>
      </ModuleLessonSection>

      {/* 5. Original explanation */}
      <ModuleLessonSection id="tamu-introduction" eyebrow={c.introEyebrow} heading={c.introHeading}>
        {renderParagraphs(lesson.tamuIntroduction.paragraphs)}
      </ModuleLessonSection>

      {/* 6-11. Explanation sections */}
      {lesson.explanation.map((section, idx) => (
        <React.Fragment key={section.sectionId}>
          {idx === 0 && safetyNoteBox(uiText.contentAndSafetyNoteBefore2)}
          {renderExplanation(section, c)}
        </React.Fragment>
      ))}

      {/* 12. Kijani interactive scenario */}
      <ModuleLessonSection id="interactive-scenario" eyebrow={c.interactiveScenarioEyebrow} heading={lesson.interactiveScenario.title}>
        {safetyNoteBox(uiText.contentAndSafetyNoteBefore3)}
        <MhKijaniScenario courseSlug={course.slug} moduleSlug={mod.route} scenario={lesson.interactiveScenario} />
      </ModuleLessonSection>

      {/* 13. Applied activity */}
      <ModuleLessonSection id="amplify-lab" eyebrow={lesson.amplifyLab.eyebrow} heading={lesson.amplifyLab.title}>
        {safetyNoteBox(uiText.contentAndSafetyNoteBefore4)}
        <div aria-label={uiText.amplifySafetyWarning} style={{ marginBottom: '1.6rem', padding: '1.4rem 1.6rem', border: '1px solid rgba(232,184,91,0.35)', borderRadius: '4px', backgroundColor: 'rgba(232,184,91,0.07)' }}>
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>{c.amplifySafetyWarning}</span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>{lesson.amplifySafetyWarning}</p>
        </div>
        <MhAmplifyLab lab={lesson.amplifyLab} />
      </ModuleLessonSection>

      {/* 14. Private reflection */}
      <ModuleLessonSection id="private-reflection" eyebrow={c.reflectionEyebrow} heading={lesson.privateReflection.heading}>
        <div aria-label={uiText.fictionalOrPublicSituationReminder} style={{ marginBottom: '1.6rem', padding: '1.4rem 1.6rem', border: '1px solid rgba(232,184,91,0.28)', borderRadius: '4px', backgroundColor: 'rgba(232,184,91,0.05)' }}>
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>{c.fictionalOrPublicSituation}</span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>{lesson.fictionalSituationReminder}</p>
        </div>
        <p className="font-body" style={{ ...bodyText, marginBottom: '0.85rem' }}>{lesson.privateReflection.prompt}</p>
        <textarea id="m6-refl-input" aria-label={lesson.privateReflection.prompt} className="font-body" style={reflectionTextareaStyle} value={reflectionText} onChange={(e) => setReflectionText(e.target.value)} rows={4} />
        <div aria-label={uiText.privacyNotice} style={{ ...disclaimerBoxStyle, marginTop: '1.6rem' }}>
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>{c.privacy}</span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>{lesson.privateReflection.privacyNotice}</p>
        </div>
        <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', color: 'rgba(243,234,216,0.6)', fontSize: '0.85rem', marginTop: '1rem', marginBottom: 0 }}>{lesson.privateReflection.optionalNote}</p>
        <button type="button" onClick={clearReflection} className="font-body" style={reflectionClearButtonStyle}>{c.clearReflection}</button>
      </ModuleLessonSection>

      {/* Practice (shared across courses; never affects completion) */}

      <CoursePractice courseSlug={course.slug} moduleRoute={mod.route} />


      {/* 15. Knowledge check */}
      <ModuleLessonSection id="knowledge-check" eyebrow={c.knowledgeCheckEyebrow} heading={lesson.knowledgeCheck.heading}>
        <MhModule6KnowledgeCheck courseSlug={course.slug} moduleSlug={mod.route} quiz={lesson.knowledgeCheck} onGraded={handleKnowledgeCheckGraded} />
      </ModuleLessonSection>

      {/* 16. Completion requirements */}
      <ModuleLessonSection id="completion-requirements" eyebrow={c.requirementsEyebrow} heading={lesson.completionRequirements.heading}>
        <ol className="font-body" style={{ ...bodyText, margin: 0, paddingLeft: '1.4rem' }}>
          {lesson.completionRequirements.items.map((item, i) => <li key={i} style={{ marginBottom: '0.7rem' }}>{item}</li>)}
        </ol>
        <MhModule6Progress courseSlug={course.slug} moduleRoute={mod.route} completionRequirements={lesson.completionRequirements} progressTracking={lesson.progressTracking} refreshTrigger={knowledgeCheckGradedCount} />
      </ModuleLessonSection>

      {/* 17. Optional academic track */}
      <ModuleLessonSection id="optional-extended-assignment" eyebrow={lesson.optionalExtendedAssignment.label} heading={lesson.optionalExtendedAssignment.heading}>
        <p className="font-body" style={{ ...bodyText, marginBottom: '1.15rem' }}>{lesson.optionalExtendedAssignment.instruction}</p>
        <ol className="font-body" style={{ ...bodyText, margin: 0, paddingLeft: '1.4rem' }}>
          {lesson.optionalExtendedAssignment.requirements.map((item, i) => <li key={i} style={{ marginBottom: '0.7rem' }}>{item}</li>)}
        </ol>
        <div style={disclaimerBoxStyle} aria-label={uiText.personalDisclosureNotice}>
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>{c.personalDisclosure}</span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>{lesson.optionalExtendedAssignment.personalDisclosure}</p>
        </div>
      </ModuleLessonSection>

      {/* 18. Module closing and final disclaimer */}
      <ModuleLessonSection id="closing-section" eyebrow={c.closingEyebrow} heading={lesson.closing.heading}>
        {renderParagraphs(lesson.closing.paragraphs)}
        <div style={disclaimerBoxStyle} aria-label={uiText.requiredEducationalDisclaimer}>
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>{c.disclaimerLabel}</span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>{lesson.closing.finalDisclaimer}</p>
        </div>
      </ModuleLessonSection>

      {/* 19. Sources and Further Learning */}
      <ModuleLessonSection id="sources-further-learning" eyebrow={c.sourcesEyebrow} heading={lesson.sourcesFurtherLearning.heading}>
        <ul className="font-body" style={{ ...bodyText, margin: 0, paddingLeft: '1.4rem' }}>
          {lesson.sourcesFurtherLearning.items.map((source) => (
            <li key={source.url} style={{ marginBottom: '0.85rem' }}>
              <span style={{ display: 'block', marginBottom: '0.35rem' }}>{source.citation}</span>
              <a href={source.url} target="_blank" rel="noopener noreferrer" style={{ ...externalLinkStyle, overflowWrap: 'anywhere', wordBreak: 'break-all' }}>{source.url}</a>
            </li>
          ))}
        </ul>
        {lesson.sourcesFurtherLearning.reviewNote && (
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', color: 'rgba(243,234,216,0.6)', fontSize: '0.85rem', marginTop: '1.5rem', marginBottom: 0 }}>{lesson.sourcesFurtherLearning.reviewNote}</p>
        )}
      </ModuleLessonSection>

      {/* 20. Previous and next module navigation */}
      <GoldDivider width="260px" margin="0 0 2rem" />
      <MhModuleNav course={course} module={mod} courseSlug={course.slug} />
      <p className="font-body" style={{ ...bodyText, marginTop: '1.5rem', marginBottom: 0, fontStyle: 'italic', color: 'rgba(243,234,216,0.6)' }}>{lesson.closing.transition}</p>
    </ModuleLessonLayout>
  );
}