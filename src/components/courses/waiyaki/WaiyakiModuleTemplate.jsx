import React from 'react';
import PageMeta from '@/components/seo/PageMeta';
import ModuleLessonLayout from '@/components/courses/module/ModuleLessonLayout';
import ModuleLessonSection from '@/components/courses/module/ModuleLessonSection';
import ModuleTextSection from '@/components/courses/module/ModuleTextSection';
import ModuleBreadcrumbs from '@/components/courses/module/ModuleBreadcrumbs';
import ModuleProgressBar from '@/components/courses/module/ModuleProgressBar';
import ModuleNav from '@/components/courses/module/ModuleNav';
import ModuleHero from '@/components/courses/module/ModuleHero';
import WaiyakiModuleBody from '@/components/courses/waiyaki/WaiyakiModuleBody';
import WaiyakiKeyTerms from '@/components/courses/waiyaki/WaiyakiKeyTerms';
import WaiyakiSourceAnalysis from '@/components/courses/waiyaki/WaiyakiSourceAnalysis';
import WaiyakiReflection from '@/components/courses/waiyaki/WaiyakiReflection';
import WaiyakiModuleProgress from '@/components/courses/waiyaki/WaiyakiModuleProgress';
import { WAIYAKI_COURSE } from '@/lib/waiyaki-tracks';
import { useModuleFrame } from '@/components/courses/player/ModuleFrameContext';
import { stepAnchorId } from '@/components/courses/player/step-anchors';
import CoursePractice from '@/components/courses/shared/CoursePractice';
import PreviewSectionGate from '@/components/courses/preview/PreviewSectionGate';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

/** An anchor the course player's outline can jump to. */
function Step({ id, children }) {
  return (
    <div id={stepAnchorId(id)}>
      <PreviewSectionGate id={id}>{children}</PreviewSectionGate>
    </div>
  );
}

const CONTENT = {
  moduleFocus: 'Module Focus',
  estimatedTime: 'Estimated time',
  objectivesEyebrow: 'Objectives',
  objectivesHeading: 'Learning Objectives',
  introEyebrow: 'Introduction',
  introHeading: 'Lesson Introduction',
  lessonEyebrow: 'Lesson',
  conceptsEyebrow: 'Concepts',
  conceptsHeading: 'Key Terms',
  sourcesEyebrow: 'Sources',
  sourcesHeading: 'Working with the Sources',
  reflectEyebrow: 'Reflect',
  reflectHeading: 'Reflection Questions',
  requirementsEyebrow: 'Requirements',
  requirementsHeading: 'Completion Requirements',
  closingEyebrow: 'Closing',
  closingHeading: 'Module Closing',
  closingText:
    'Every claim in this module carries the guide\u2019s evidence label: documented, tradition or contested. Where the record and the oral tradition disagree, the course sets both before you rather than choosing for you.',
};

/**
 * WaiyakiModuleTemplate — the lesson page for one module of the course.
 *
 * It renders through the same shared lesson shell and the same fixed section
 * order as every other Tamu Academy course: header, objectives, introduction,
 * recorded lessons, written lesson, key terms, source work, reflection,
 * completion requirements, module closing, then navigation. Waiyaki-specific
 * material — the evidence labels, the source-analysis exercise and the
 * reflection prompts — sits inside that shared structure rather than replacing
 * it.
 *
 * Text-first by design: nothing is embedded and nothing needs downloading, so
 * the module is complete on a slow connection.
 */
export default function WaiyakiModuleTemplate({
  module,
  moduleRoute,
  moduleIndex,
  moduleCount,
  prevModule,
  nextModule,
  nextLabel,
  endOfCourse,
  completedKeys,
  moduleCompleted,
  completedCount,
  canSave,
  savingKey,
  completing,
  onAcknowledge,
  onComplete,
  message,
}) {
  // The lesson headings and labels, in the reader's language.
  const { content: labels } = useTranslatedContent('waiyaki-module-template', CONTENT);
  const coursePath = `/courses/${WAIYAKI_COURSE.slug}`;
  const keys = completedKeys || [];
  const sections = module.sections || [];
  const isLastModule = moduleIndex === moduleCount - 1;

  // Inside the course player its own progress bar replaces this one.
  const frame = useModuleFrame();
  const inPlayer = !!(frame && frame.inPlayer);

  return (
    <ModuleLessonLayout>
      <div className="tamu-waiyaki-centered">
      <PageMeta
        title={`${module.number}: ${module.title} | Tamu Academy`}
        description={module.lead ? module.lead.slice(0, 155) : WAIYAKI_COURSE.description}
        path={`${coursePath}/${moduleRoute}`}
        noindex
      />

      <ModuleBreadcrumbs
        pillar={WAIYAKI_COURSE.pillar}
        track={WAIYAKI_COURSE.track}
        course={WAIYAKI_COURSE.title}
        coursePath={coursePath}
        moduleLabel={module.number}
      />

      {!inPlayer && <ModuleProgressBar current={moduleIndex + 1} total={moduleCount} completed={completedCount} />}

      <ModuleHero
        courseSlug={WAIYAKI_COURSE.slug}
        eyebrow={`${module.number} · ${WAIYAKI_COURSE.title}`}
        title={module.title}
        subheading={module.subtitle}
        status={module.status}
        metaItems={[{ icon: 'Clock', label: `${labels.estimatedTime}: ${module.estimatedTime}` }]}
      />

      <Step id="objectives">
        <ModuleTextSection
          eyebrow={labels.objectivesEyebrow}
          heading={labels.objectivesHeading}
          items={module.learningObjectives}
        />
      </Step>

      <Step id="introduction">
        <ModuleTextSection
          eyebrow={labels.introEyebrow}
          heading={labels.introHeading}
          paragraphs={module.lead ? [module.lead] : undefined}
        />
      </Step>

      {sections.map((section, i) => (
        <ModuleLessonSection
          key={section.heading}
          id={i === 0 ? stepAnchorId('lesson') : undefined}
          eyebrow={i === 0 ? labels.lessonEyebrow : undefined}
          heading={section.heading}
        >
          <WaiyakiModuleBody section={section} />
        </ModuleLessonSection>
      ))}

      {Array.isArray(module.keyTerms) && module.keyTerms.length > 0 && (
        <ModuleLessonSection id={stepAnchorId('key-terms')} eyebrow={labels.conceptsEyebrow} heading={labels.conceptsHeading}>
          <WaiyakiKeyTerms terms={module.keyTerms} />
        </ModuleLessonSection>
      )}

      {module.sourceAnalysis && (
        <ModuleLessonSection
          id={stepAnchorId('source-analysis')}
          eyebrow={labels.sourcesEyebrow}
          heading={module.sourceAnalysis.heading || labels.sourcesHeading}
        >
          <WaiyakiSourceAnalysis
            analysis={module.sourceAnalysis}
            acknowledged={keys.includes('source_analysis_acknowledged')}
            canSave={canSave}
          />
        </ModuleLessonSection>
      )}

      {module.reflection && module.reflection.groups && module.reflection.groups.length > 0 && (
        <ModuleLessonSection id={stepAnchorId('reflection')} eyebrow={labels.reflectEyebrow} heading={labels.reflectHeading}>
          <WaiyakiReflection
            reflection={module.reflection}
            acknowledged={keys.includes('reflection_acknowledged')}
            canSave={canSave}
          />
        </ModuleLessonSection>
      )}

      <CoursePractice courseSlug={WAIYAKI_COURSE.slug} moduleRoute={moduleRoute} />

      <ModuleLessonSection id={stepAnchorId('requirements')} eyebrow={labels.requirementsEyebrow} heading={labels.requirementsHeading}>
        <WaiyakiModuleProgress
          completedKeys={keys}
          moduleCompleted={moduleCompleted}
          canSave={canSave}
          savingKey={savingKey}
          completing={completing}
          onAcknowledge={onAcknowledge}
          onComplete={onComplete}
          completionPath={isLastModule ? `${coursePath}/completion` : null}
          message={message}
        />
      </ModuleLessonSection>

      <Step id="closing">
        <ModuleTextSection
          eyebrow={labels.closingEyebrow}
          heading={labels.closingHeading}
          paragraphs={[labels.closingText]}
        />
      </Step>

      <ModuleNav
        coursePath={coursePath}
        courseSlug={WAIYAKI_COURSE.slug}
        prevModule={prevModule}
        nextModule={nextModule}
        nextLabel={nextLabel}
        endOfCourse={endOfCourse}
      />
      </div>
    </ModuleLessonLayout>
  );
}