import React, { useState } from 'react';
import PageMeta from '@/components/seo/PageMeta';
import ModuleLessonLayout from '@/components/courses/module/ModuleLessonLayout';
import ModuleLessonSection from '@/components/courses/module/ModuleLessonSection';
import CoursePractice from '@/components/courses/shared/CoursePractice';
import ModuleBreadcrumbs from '@/components/courses/module/ModuleBreadcrumbs';
import ModuleHero from '@/components/courses/module/ModuleHero';
import ModuleProgressBar from '@/components/courses/module/ModuleProgressBar';
import LessonVideo from '@/components/courses/module/LessonVideo';
import MhInteractiveScenario from '@/components/courses/MhInteractiveScenario';
import MhBridgeConversationLab from '@/components/courses/MhBridgeConversationLab';
import MhModule3KnowledgeCheck from '@/components/courses/MhModule3KnowledgeCheck';
import MhModule3Progress from '@/components/courses/MhModule3Progress';
import { GoldDivider } from '@/components/courses/MhLessonOrnaments';
import MhModuleNav from '@/components/courses/MhModuleNav';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { MH_MODULE_CONTENT } from '@/lib/i18n/mh-module-content';
import { fillTemplate } from '@/lib/i18n/fill-template';

// Visible text on this screen, translated with the rest of the page.
const UI_TEXT = {
  requiredEducationalDisclaimer: 'Required educational disclaimer',
  opensInANewTab: '{v0} (opens in a new tab)',
  optionalMediaNote: 'Optional media note',
  fictionalOrCompositeSituationReminder: 'Fictional or composite situation reminder',
  rolePlaySafetyWarning: 'Role play safety warning',
  privacyNotice: 'Privacy notice',
  personalDisclosureNotice: 'Personal disclosure notice',
};

const bodyText = { color: 'rgba(243,234,216,0.78)', fontSize: '0.97rem', lineHeight: 1.85, fontWeight: 300 };
const eyebrowStyle = { color: '#e8b85b', fontSize: 'max(0.6rem, var(--tamu-text-floor, 0px))', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 500 };
const termHeading = { color: '#f8f0df', fontSize: 'clamp(1.05rem, 2.2vw, 1.3rem)', fontWeight: 400, lineHeight: 1.3, margin: '0 0 0.55rem' };

const competencyBoxStyle = {
  padding: '1.25rem 1.5rem',
  border: '1px solid rgba(232,184,91,0.22)',
  borderRadius: '4px',
  backgroundColor: 'rgba(243,234,216,0.015)',
  marginTop: '1.5rem',
};

const disclaimerBoxStyle = {
  padding: '1.4rem 1.6rem',
  border: '1px solid rgba(232,184,91,0.28)',
  borderRadius: '4px',
  backgroundColor: 'rgba(232,184,91,0.05)',
  marginTop: '1.5rem',
};

const boxStyle = {
  padding: '1.4rem 1.6rem',
  border: '1px solid rgba(232,184,91,0.22)',
  borderRadius: '4px',
  backgroundColor: 'rgba(243,234,216,0.02)',
};

const externalLinkStyle = {
  color: '#e8b85b',
  textDecoration: 'none',
  borderBottom: '1px dotted rgba(232,184,91,0.5)',
};

/** @type {import('react').CSSProperties} */

const reflectionTextareaStyle = {
  width: '100%',
  maxWidth: '100%',
  boxSizing: 'border-box',
  padding: '0.85rem 1rem',
  backgroundColor: 'rgba(243,234,216,0.04)',
  border: '1px solid rgba(232,184,91,0.3)',
  borderRadius: '4px',
  color: '#f8f0df',
  fontSize: '0.97rem',
  lineHeight: 1.6,
  fontFamily: 'inherit',
  resize: 'vertical',
};

const reflectionClearButtonStyle = {
  marginTop: '1.25rem',
  background: 'transparent',
  border: '1px solid rgba(232,184,91,0.35)',
  borderRadius: '2px',
  padding: '0.55rem 1.2rem',
  color: 'rgba(232,184,91,0.85)',
  fontSize: 'max(0.72rem, var(--tamu-text-floor, 0px))',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  fontWeight: 500,
  cursor: 'pointer',
};

function renderParagraphs(paragraphs) {
  if (!Array.isArray(paragraphs) || paragraphs.length === 0) return null;
  return paragraphs.map((p, i) => (
    <p key={i} className="font-body" style={{ ...bodyText, marginBottom: '1.15rem' }}>
      {p}
    </p>
  ));
}

function renderObjectives(items) {
  return (
    <ol className="font-body" style={{ ...bodyText, margin: 0, paddingLeft: '1.4rem' }}>
      {items.map((o, i) => (
        <li key={i} style={{ marginBottom: '0.7rem' }}>{o}</li>
      ))}
    </ol>
  );
}

function renderNumberedItems(items) {
  return (
    <ol className="font-body" style={{ ...bodyText, margin: '0 0 1.15rem 1.4rem' }}>
      {items.map((it, i) => (
        <li key={i} style={{ marginBottom: '0.6rem' }}>{it}</li>
      ))}
    </ol>
  );
}

function renderConcepts(concepts) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {concepts.map((c) => (
        <div key={c.term}>
          <h3 className="font-heading" style={termHeading}>{c.term}</h3>
          <p className="font-body" style={{ ...bodyText, margin: 0 }}>{c.definition}</p>
        </div>
      ))}
    </div>
  );
}

function renderExplanation(section, c) {
  return (
    <ModuleLessonSection key={section.sectionId} id={section.sectionId} eyebrow={c.explanationEyebrow} heading={section.heading}>
      {section.paragraphs && renderParagraphs(section.paragraphs)}
      {section.numberedItems && renderNumberedItems(section.numberedItems)}
      {section.trailingParagraphs && renderParagraphs(section.trailingParagraphs)}
      {section.subsections && section.subsections.map((sub, i) => (
        <div key={i} style={{ marginTop: i === 0 ? '1.25rem' : '1.75rem' }}>
          <h3 className="font-heading" style={termHeading}>{sub.heading}</h3>
          {renderParagraphs(sub.paragraphs)}
        </div>
      ))}
    </ModuleLessonSection>
  );
}

export default function MhModule3Lesson({ course, module: mod, lesson }) {
  const { content: uiText } = useTranslatedContent('ui-components-courses-mhmodule3lesson', UI_TEXT);
  const { content: c } = useTranslatedContent('mh-module-lesson-shared', MH_MODULE_CONTENT);
  const coursePath = `/courses/${course.slug}`;
  const modulePath = `${coursePath}/${mod.route}`;

  const [reflectionSentence, setReflectionSentence] = useState('');
  const [reflectionValue, setReflectionValue] = useState('');
  const [reflectionNeed, setReflectionNeed] = useState('');
  const [knowledgeCheckGradedCount, setKnowledgeCheckGradedCount] = useState(0);

  const clearReflection = () => {
    setReflectionSentence('');
    setReflectionValue('');
    setReflectionNeed('');
  };

  const handleKnowledgeCheckGraded = () => {
    setKnowledgeCheckGradedCount((prev) => prev + 1);
  };

  return (
    <ModuleLessonLayout>
      <PageMeta
        title={`${mod.number}: ${mod.title} | Tamu Academy`}
        description={mod.description}
        path={modulePath}
        noindex
      />

      <ModuleBreadcrumbs
        pillar={course.learningArea}
        track={course.title}
        course={course.title}
        coursePath={coursePath}
        moduleLabel={mod.number}
      />
      <ModuleProgressBar
        current={course.modules.findIndex((m) => m.route === mod.route) + 1}
        total={course.modules.length}
      />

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

      <ModuleLessonSection id="module-overview" eyebrow={c.overviewEyebrow} heading={c.overviewHeading}>
        {renderParagraphs(lesson.moduleOverview.paragraphs)}
        <div style={competencyBoxStyle}>
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>
            {c.moduleCompetency}
          </span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>
            {lesson.moduleOverview.competency}
          </p>
        </div>
      </ModuleLessonSection>

      <ModuleLessonSection id="learning-objectives" eyebrow={c.objectivesEyebrow} heading={c.objectivesHeading}>
        {renderObjectives(lesson.learningObjectives.objectives)}
        <div style={disclaimerBoxStyle} aria-label={uiText.requiredEducationalDisclaimer}>
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>
            {c.disclaimerLabel}
          </span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>
            {lesson.learningObjectives.earlyDisclaimer}
          </p>
        </div>
      </ModuleLessonSection>

      <ModuleLessonSection id="core-media" eyebrow={c.coreMediaEyebrow} heading={c.requiredVideoPairHeading}>
        <p className="font-body" style={{ ...bodyText, marginBottom: '1.4rem' }}>
          {lesson.coreMedia.primary.roleInModule}
        </p>
        <div style={{ marginBottom: '2.5rem' }}>
          <LessonVideo
            video={{
              embedUrl: lesson.coreMedia.primary.embedUrl,
              watchUrl: lesson.coreMedia.primary.watchUrl,
              attributionLabel: lesson.coreMedia.primary.attributionLabel,
              source: {
                title: lesson.coreMedia.primary.title,
                speaker: lesson.coreMedia.primary.speaker,
                publisher: lesson.coreMedia.primary.publisher,
                watchUrl: lesson.coreMedia.primary.watchUrl,
                whySelected: lesson.coreMedia.primary.roleInModule,
                disclaimer: lesson.coreMedia.attributionStatement,
              },
            }}
          />
          <p className="font-body" style={{ ...bodyText, marginTop: '0.5rem', marginBottom: 0 }}>
            <a
              href={lesson.coreMedia.primary.officialPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={fillTemplate(uiText.opensInANewTab, { v0: lesson.coreMedia.primary.officialPageLabel })}
              style={externalLinkStyle}
            >
              {lesson.coreMedia.primary.officialPageLabel}
            </a>
            <span style={{ color: 'rgba(243,234,216,0.72)', fontSize: '0.78rem', marginLeft: '0.45rem' }}>
              {c.opensInNewTab}
            </span>
          </p>
        </div>
        <div>
          <LessonVideo
            video={{
              embedUrl: lesson.coreMedia.secondary.embedUrl,
              watchUrl: lesson.coreMedia.secondary.watchUrl,
              attributionLabel: lesson.coreMedia.secondary.attributionLabel,
              source: {
                title: lesson.coreMedia.secondary.title,
                speaker: lesson.coreMedia.secondary.speaker,
                publisher: lesson.coreMedia.secondary.publisher,
                watchUrl: lesson.coreMedia.secondary.watchUrl,
                whySelected: lesson.coreMedia.secondary.roleInModule,
                disclaimer: lesson.coreMedia.attributionStatement,
              },
            }}
          />
          <p className="font-body" style={{ ...bodyText, marginTop: '0.5rem', marginBottom: 0 }}>
            <a
              href={lesson.coreMedia.secondary.officialPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={fillTemplate(uiText.opensInANewTab, { v0: lesson.coreMedia.secondary.officialPageLabel })}
              style={externalLinkStyle}
            >
              {lesson.coreMedia.secondary.officialPageLabel}
            </a>
            <span style={{ color: 'rgba(243,234,216,0.72)', fontSize: '0.78rem', marginLeft: '0.45rem' }}>
              {c.opensInNewTab}
            </span>
          </p>
        </div>
      </ModuleLessonSection>

      <ModuleLessonSection id="questions-to-consider" eyebrow={c.watchEyebrow} heading={c.watchHeading}>
        <ol className="font-body" style={{ ...bodyText, margin: 0, paddingLeft: '1.4rem' }}>
          {lesson.questionsToConsider.map((q, i) => (
            <li key={i} style={{ marginBottom: '0.85rem' }}>{q}</li>
          ))}
        </ol>
      </ModuleLessonSection>

      <ModuleLessonSection id="optional-family-diaries" eyebrow={c.optionalEyebrow} heading={lesson.optionalFamilyDiaries.heading}>
        <div style={boxStyle}>
          <h3 className="font-heading" style={termHeading}>{lesson.optionalFamilyDiaries.title}</h3>
          <p className="font-body" style={{ ...bodyText, marginBottom: '0.5rem' }}>
            <strong style={{ color: 'rgba(232,184,91,0.85)', fontWeight: 500 }}>{c.publisherPrefix}:</strong> {lesson.optionalFamilyDiaries.publisher}
          </p>
          <p className="font-body" style={{ ...bodyText, marginBottom: '0.5rem' }}>
            <strong style={{ color: 'rgba(232,184,91,0.85)', fontWeight: 500 }}>{c.formatPrefix}:</strong> {lesson.optionalFamilyDiaries.format}
          </p>
          <p className="font-body" style={{ ...bodyText, marginBottom: '0.5rem' }}>
            <strong style={{ color: 'rgba(232,184,91,0.85)', fontWeight: 500 }}>{c.publishedPrefix}:</strong> {lesson.optionalFamilyDiaries.published}
          </p>
          <p className="font-body" style={{ ...bodyText, marginBottom: '1rem' }}>
            <strong style={{ color: 'rgba(232,184,91,0.85)', fontWeight: 500 }}>{c.rolePrefix}:</strong> {lesson.optionalFamilyDiaries.roleInModule}
          </p>
          <p className="font-body" style={{ ...bodyText, marginBottom: '1rem' }}>
            <a
              href={lesson.optionalFamilyDiaries.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={fillTemplate(uiText.opensInANewTab, { v0: lesson.optionalFamilyDiaries.linkLabel })}
              style={externalLinkStyle}
            >
              {lesson.optionalFamilyDiaries.linkLabel}
            </a>
          </p>
          <div style={disclaimerBoxStyle} aria-label={uiText.optionalMediaNote}>
            <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>
              {c.optionalMediaNote}
            </span>
            <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>
              {lesson.optionalFamilyDiaries.note}
            </p>
          </div>
        </div>
      </ModuleLessonSection>

      <ModuleLessonSection id="tamu-introduction" eyebrow={c.introEyebrow} heading={c.introHeading}>
        {renderParagraphs(lesson.tamuIntroduction.paragraphs)}
      </ModuleLessonSection>

      {lesson.explanation.map((section) => renderExplanation(section, c))}

      <ModuleLessonSection id="key-concepts" eyebrow={c.conceptsEyebrow} heading={c.conceptsHeading}>
        {renderConcepts(lesson.keyConcepts)}
      </ModuleLessonSection>

      <ModuleLessonSection id="case-study" eyebrow={c.caseStudyEyebrow} heading={lesson.caseStudy.title}>
        <div
          aria-label={uiText.fictionalOrCompositeSituationReminder}
          style={{
            marginTop: '0.25rem',
            marginBottom: '1.6rem',
            padding: '1.4rem 1.6rem',
            border: '1px solid rgba(232,184,91,0.28)',
            borderRadius: '4px',
            backgroundColor: 'rgba(232,184,91,0.05)',
          }}
        >
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>
            {c.fictionalSituation}
          </span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>
            {lesson.fictionalSituationReminder}
          </p>
        </div>
        <p className="font-body" style={{ ...bodyText, marginBottom: '1.5rem', fontStyle: 'italic' }}>
          {lesson.caseStudy.privacyNotice}
        </p>
        {lesson.caseStudy.cases.map((c) => (
          <div key={c.heading} style={{ marginBottom: '1.75rem' }}>
            <h3 className="font-heading" style={termHeading}>{c.heading}</h3>
            {renderParagraphs(c.paragraphs)}
          </div>
        ))}
        {renderParagraphs(lesson.caseStudy.conclusion)}
      </ModuleLessonSection>

      <ModuleLessonSection id="interactive-scenario" eyebrow={c.interactiveScenarioEyebrow} heading={lesson.interactiveScenario.title}>
        <div
          aria-label={uiText.fictionalOrCompositeSituationReminder}
          style={{
            marginBottom: '1.6rem',
            padding: '1.4rem 1.6rem',
            border: '1px solid rgba(232,184,91,0.28)',
            borderRadius: '4px',
            backgroundColor: 'rgba(232,184,91,0.05)',
          }}
        >
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>
            {c.fictionalSituation}
          </span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>
            {lesson.fictionalSituationReminder}
          </p>
        </div>
        <MhInteractiveScenario
          courseSlug={course.slug}
          moduleSlug={mod.route}
          scenario={lesson.interactiveScenario}
        />
      </ModuleLessonSection>

      <ModuleLessonSection id="bridge-conversation-lab" eyebrow={lesson.bridgeConversationLab.eyebrow} heading={lesson.bridgeConversationLab.title}>
        <div
          aria-label={uiText.fictionalOrCompositeSituationReminder}
          style={{
            marginBottom: '1.6rem',
            padding: '1.4rem 1.6rem',
            border: '1px solid rgba(232,184,91,0.28)',
            borderRadius: '4px',
            backgroundColor: 'rgba(232,184,91,0.05)',
          }}
        >
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>
            {c.fictionalSituation}
          </span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>
            {lesson.fictionalSituationReminder}
          </p>
        </div>
        <div
          aria-label={uiText.rolePlaySafetyWarning}
          style={{
            marginBottom: '1.6rem',
            padding: '1.4rem 1.6rem',
            border: '1px solid rgba(232,184,91,0.28)',
            borderRadius: '4px',
            backgroundColor: 'rgba(232,184,91,0.05)',
          }}
        >
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>
            {c.rolePlaySafety}
          </span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>
            {lesson.rolePlaySafetyWarning}
          </p>
        </div>
        <MhBridgeConversationLab lab={lesson.bridgeConversationLab} />
      </ModuleLessonSection>

      <ModuleLessonSection id="private-reflection" eyebrow={c.reflectionEyebrow} heading={lesson.privateReflection.heading}>
        <div
          aria-label={uiText.fictionalOrCompositeSituationReminder}
          style={{
            marginBottom: '1.6rem',
            padding: '1.4rem 1.6rem',
            border: '1px solid rgba(232,184,91,0.28)',
            borderRadius: '4px',
            backgroundColor: 'rgba(232,184,91,0.05)',
          }}
        >
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>
            {c.fictionalSituation}
          </span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>
            {lesson.fictionalSituationReminder}
          </p>
        </div>
        <p className="font-body" style={{ ...bodyText, marginBottom: '0.85rem' }}>
          {lesson.privateReflection.prompt}
        </p>
        <p className="font-body" style={{ ...bodyText, marginBottom: '0.85rem' }}>
          {lesson.privateReflection.followUpPrompt}
        </p>
        <textarea
          id="m3-refl-sentence-input"
          aria-label={lesson.privateReflection.valuePrompt}
          className="font-body"
          style={reflectionTextareaStyle}
          value={reflectionSentence}
          onChange={(e) => setReflectionSentence(e.target.value)}
          rows={3}
        />
        <p className="font-body" style={{ ...bodyText, marginTop: '1.6rem', marginBottom: '0.85rem' }}>
          {lesson.privateReflection.valuePrompt}
        </p>
        <textarea
          id="m3-refl-value-input"
          aria-label={lesson.privateReflection.valuePrompt}
          className="font-body"
          style={reflectionTextareaStyle}
          value={reflectionValue}
          onChange={(e) => setReflectionValue(e.target.value)}
          rows={2}
        />
        <p className="font-body" style={{ ...bodyText, marginTop: '1.6rem', marginBottom: '0.85rem' }}>
          {lesson.privateReflection.needPrompt}
        </p>
        <textarea
          id="m3-refl-need-input"
          aria-label={lesson.privateReflection.needPrompt}
          className="font-body"
          style={reflectionTextareaStyle}
          value={reflectionNeed}
          onChange={(e) => setReflectionNeed(e.target.value)}
          rows={2}
        />
        <div aria-label={uiText.privacyNotice} style={{ ...disclaimerBoxStyle, marginTop: '1.6rem' }}>
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>
            {c.privacy}
          </span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>
            {lesson.privateReflection.privacyNotice}
          </p>
        </div>
        <button type="button" onClick={clearReflection} className="font-body" style={reflectionClearButtonStyle}>
          {c.clearReflection}
        </button>
      </ModuleLessonSection>

      {/* Practice (shared across courses; never affects completion) */}

      <CoursePractice courseSlug={course.slug} moduleRoute={mod.route} />


      <ModuleLessonSection id="knowledge-check" eyebrow={c.knowledgeCheckEyebrow} heading={lesson.knowledgeCheck.heading}>
        <MhModule3KnowledgeCheck
          courseSlug={course.slug}
          moduleSlug={mod.route}
          quiz={lesson.knowledgeCheck}
          onGraded={handleKnowledgeCheckGraded}
        />
      </ModuleLessonSection>

      <ModuleLessonSection id="completion-requirements" eyebrow={c.requirementsEyebrow} heading={lesson.completionRequirements.heading}>
        <ol className="font-body" style={{ ...bodyText, margin: 0, paddingLeft: '1.4rem' }}>
          {lesson.completionRequirements.items.map((item, i) => (
            <li key={i} style={{ marginBottom: '0.7rem' }}>{item}</li>
          ))}
        </ol>
        <MhModule3Progress
          courseSlug={course.slug}
          moduleRoute={mod.route}
          completionRequirements={lesson.completionRequirements}
          progressTracking={lesson.progressTracking}
          refreshTrigger={knowledgeCheckGradedCount}
        />
      </ModuleLessonSection>

      <ModuleLessonSection id="optional-extended-assignment" eyebrow={lesson.optionalExtendedAssignment.label} heading={lesson.optionalExtendedAssignment.heading}>
        <p className="font-body" style={{ ...bodyText, marginBottom: '1.15rem' }}>
          {lesson.optionalExtendedAssignment.instruction}
        </p>
        <ol className="font-body" style={{ ...bodyText, margin: 0, paddingLeft: '1.4rem' }}>
          {lesson.optionalExtendedAssignment.requirements.map((item, i) => (
            <li key={i} style={{ marginBottom: '0.7rem' }}>{item}</li>
          ))}
        </ol>
        <div style={disclaimerBoxStyle} aria-label={uiText.personalDisclosureNotice}>
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>
            {c.personalDisclosure}
          </span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>
            {lesson.optionalExtendedAssignment.personalDisclosure}
          </p>
        </div>
      </ModuleLessonSection>

      <ModuleLessonSection id="closing-section" eyebrow={c.closingEyebrow} heading={lesson.closing.heading}>
        {renderParagraphs(lesson.closing.paragraphs)}
        <p className="font-body" style={{ ...bodyText, marginTop: '1.25rem', marginBottom: '1.25rem' }}>
          {lesson.closing.transition}
        </p>
        <div style={disclaimerBoxStyle} aria-label={uiText.requiredEducationalDisclaimer}>
          <span className="font-body" style={{ ...eyebrowStyle, display: 'block', marginBottom: '0.5rem' }}>
            {c.disclaimerLabel}
          </span>
          <p className="font-body" style={{ ...bodyText, fontStyle: 'italic', margin: 0 }}>
            {lesson.closing.finalDisclaimer}
          </p>
        </div>
      </ModuleLessonSection>

      <ModuleLessonSection id="sources-further-learning" eyebrow={c.sourcesEyebrow} heading={lesson.sourcesFurtherLearning.heading}>
        {lesson.sourcesFurtherLearning.groups.map((group) => (
          <div key={group.heading} style={{ marginBottom: '1.75rem' }}>
            <h3 className="font-heading" style={termHeading}>{group.heading}</h3>
            <ul className="font-body" style={{ ...bodyText, margin: 0, paddingLeft: '1.4rem' }}>
              {group.items.map((source) => (
                <li key={source.url} style={{ marginBottom: '0.85rem' }}>
                  <span style={{ display: 'block', marginBottom: '0.35rem' }}>{source.citation}</span>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ ...externalLinkStyle, overflowWrap: 'anywhere', wordBreak: 'break-all' }}
                  >
                    {source.url}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div style={{ marginTop: '1.5rem' }}>
          <h3 className="font-heading" style={termHeading}>{lesson.sourcesFurtherLearning.evidenceAttributionNotes.heading}</h3>
          <ol className="font-body" style={{ ...bodyText, margin: 0, paddingLeft: '1.4rem' }}>
            {lesson.sourcesFurtherLearning.evidenceAttributionNotes.items.map((note, i) => (
              <li key={i} style={{ marginBottom: '0.7rem' }}>{note}</li>
            ))}
          </ol>
        </div>
      </ModuleLessonSection>

      <GoldDivider width="260px" margin="0 0 2rem" />
      <MhModuleNav course={course} module={mod} courseSlug={course.slug} />
    </ModuleLessonLayout>
  );
}