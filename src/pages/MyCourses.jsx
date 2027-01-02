import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import PageMeta from '@/components/seo/PageMeta';
import PageLayout from '@/components/page/PageLayout';
import JourneyHero from '@/components/courses/journey/JourneyHero';
import JourneyBand from '@/components/courses/journey/JourneyBand';
import JourneyCourseTile from '@/components/courses/journey/JourneyCourseTile';
import { MENTAL_HEALTH_COURSE } from '@/lib/mental-health-tracks';
import { ECONOMICS_COURSE } from '@/lib/economics-tracks';
import { SAUTI_ZA_SOKO_COURSE, SAUTI_ZA_SOKO_COURSE_SLUG } from '@/lib/sauti-za-soko-tracks';
import { WAIYAKI_COURSE, WAIYAKI_COURSE_SLUG } from '@/lib/waiyaki-tracks';
import { DIASPORA_REMITTANCE_COURSE } from '@/lib/diaspora-remittance-tracks';
import { BUILDING_WEALTH_TOGETHER_COURSE } from '@/lib/building-wealth-together-tracks';
import { GOVERNMENT_ANALYTICS_COURSE, GOVERNMENT_ANALYTICS_PUBLISHED } from '@/lib/government-analytics-tracks';
import { ENERGY_COURSE, ENERGY_COURSE_PUBLISHED } from '@/lib/energy-tracks';
import { POWER_POLICY_COURSE, POWER_POLICY_PUBLISHED } from '@/lib/power-policy-tracks';
import { UBUNTU_COURSE, UBUNTU_COURSE_PUBLISHED } from '@/lib/ubuntu-tracks';
import { DATA_STORY_COURSE, DATA_STORY_COURSE_PUBLISHED } from '@/lib/data-story-tracks';
import { DUNIA_YETU_COURSE, DUNIA_YETU_PUBLISHED } from '@/lib/dunia-yetu-tracks';
import { TEMPLATE_COURSES } from '@/lib/template-courses';
import { buildCourseProgress } from '@/lib/learner-progress';
import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';
import { useLocalizedCourses } from '@/lib/i18n/useLocalizedCourse';
import { useTranslation } from '@/lib/i18n';
import { localizeModuleNumber } from '@/lib/i18n/module-number';
import TamuGuideWidget from '@/components/agent/TamuGuideWidget';
import GuideContinueCard from '@/components/guide/GuideContinueCard';
import DashboardLearnerTools from '@/components/dashboard/DashboardLearnerTools';
import DashboardGroupFilter from '@/components/dashboard/DashboardGroupFilter';
import DashboardFocusPanel from '@/components/dashboard/DashboardFocusPanel';
import DashboardRecommendations from '@/components/dashboard/DashboardRecommendations';
import DashboardThemeSection from '@/components/dashboard/DashboardThemeSection';
import ProfileReminderCard from '@/components/dashboard/ProfileReminderCard';
import { useAuth } from '@/lib/AuthContext';
import { useDisplayMode } from '@/lib/display-mode';
import { getProfile } from '@/lib/learner-profile';
import { DASHBOARD_GROUPS, DASHBOARD_FALLBACK, DASHBOARD_VIEWS, getDashboardGroup } from '@/lib/learner-dashboard';
import { getCourseAreaId, getLearningAreaNumber } from '@/lib/course-facts';

// The same opening band the Courses page uses.
const HERO_IMG = 'https://media.base44.com/images/public/6a3c91b4c28c3d06e2889307/c5d7236bd_generated_12fdce95.jpg';

const COURSE_META = {
  [MENTAL_HEALTH_COURSE.slug]: MENTAL_HEALTH_COURSE,
  [ECONOMICS_COURSE.slug]: ECONOMICS_COURSE,
  [SAUTI_ZA_SOKO_COURSE_SLUG]: SAUTI_ZA_SOKO_COURSE,
  [WAIYAKI_COURSE_SLUG]: WAIYAKI_COURSE,
  [DIASPORA_REMITTANCE_COURSE.slug]: DIASPORA_REMITTANCE_COURSE,
  [BUILDING_WEALTH_TOGETHER_COURSE.slug]: BUILDING_WEALTH_TOGETHER_COURSE,
  ...(GOVERNMENT_ANALYTICS_PUBLISHED ? { [GOVERNMENT_ANALYTICS_COURSE.slug]: GOVERNMENT_ANALYTICS_COURSE } : {}),
  ...(ENERGY_COURSE_PUBLISHED ? { [ENERGY_COURSE.slug]: ENERGY_COURSE } : {}),
  ...(POWER_POLICY_PUBLISHED ? { [POWER_POLICY_COURSE.slug]: POWER_POLICY_COURSE } : {}),
  ...(UBUNTU_COURSE_PUBLISHED ? { [UBUNTU_COURSE.slug]: UBUNTU_COURSE } : {}),
  ...(DATA_STORY_COURSE_PUBLISHED ? { [DATA_STORY_COURSE.slug]: DATA_STORY_COURSE } : {}),
  ...(DUNIA_YETU_PUBLISHED ? { [DUNIA_YETU_COURSE.slug]: DUNIA_YETU_COURSE } : {}),
};

const ALL_COURSES = [
  MENTAL_HEALTH_COURSE,
  ECONOMICS_COURSE,
  SAUTI_ZA_SOKO_COURSE,
  WAIYAKI_COURSE,
  DIASPORA_REMITTANCE_COURSE,
  BUILDING_WEALTH_TOGETHER_COURSE,
  ...(GOVERNMENT_ANALYTICS_PUBLISHED ? [GOVERNMENT_ANALYTICS_COURSE] : []),
  ...(ENERGY_COURSE_PUBLISHED ? [ENERGY_COURSE] : []),
  ...(POWER_POLICY_PUBLISHED ? [POWER_POLICY_COURSE] : []),
  ...(UBUNTU_COURSE_PUBLISHED ? [UBUNTU_COURSE] : []),
  ...(DATA_STORY_COURSE_PUBLISHED ? [DATA_STORY_COURSE] : []),
  ...(DUNIA_YETU_PUBLISHED ? [DUNIA_YETU_COURSE] : []),
];

/**
 * A course whose last module is the end of the course has no separate
 * completion page or certificate page, so its tile points back at the course
 * overview instead of a route that does not exist.
 */
const hasCompletionPage = (slug) => COURSE_META[slug]?.hasCompletionPage !== false;

// A course tile's number is its learning area's number (course-facts.js).
const areaNumberOf = (slug) => getLearningAreaNumber(getCourseAreaId(slug));

// Each course keeps the same tile face it wears on the Courses page.
const COURSE_VISUALS = {
  [MENTAL_HEALTH_COURSE.slug]: {
    icon: 'Heart',
    accent: 'rgba(197,90,56,0.28)',
    meta: [
      { icon: 'Layers', label: '7 modules' },
      { icon: 'Clock', label: 'Self-paced' },
      { icon: 'BarChart', label: 'Introductory' },
    ],
  },
  [ECONOMICS_COURSE.slug]: {
    icon: 'TrendingUp',
    accent: 'rgba(217,155,55,0.30)',
    meta: [
      { icon: 'Layers', label: '6 modules' },
      { icon: 'Clock', label: 'Self-paced' },
      { icon: 'BarChart', label: 'Introductory' },
    ],
  },
  [SAUTI_ZA_SOKO_COURSE_SLUG]: {
    icon: 'Store',
    accent: 'rgba(217,155,55,0.30)',
    meta: [
      { icon: 'Layers', label: '7 modules' },
      { icon: 'Clock', label: 'Self-paced' },
      { icon: 'BarChart', label: 'Applied' },
    ],
  },
  [WAIYAKI_COURSE_SLUG]: {
    icon: 'Scroll',
    accent: 'rgba(197,130,50,0.26)',
    meta: [
      { icon: 'Layers', label: '5 modules' },
      { icon: 'Clock', label: 'Self-paced' },
      { icon: 'BarChart', label: 'Research-based' },
    ],
  },
  [DIASPORA_REMITTANCE_COURSE.slug]: {
    icon: 'Banknote',
    accent: 'rgba(217,155,55,0.30)',
    meta: [
      { icon: 'Layers', label: '3 modules' },
      { icon: 'Clock', label: 'Self-paced' },
      { icon: 'BarChart', label: 'Foundational' },
    ],
  },
  [BUILDING_WEALTH_TOGETHER_COURSE.slug]: {
    icon: 'Users',
    accent: 'rgba(217,155,55,0.30)',
    meta: [
      { icon: 'Layers', label: '9 modules' },
      { icon: 'Clock', label: 'Self-paced' },
      { icon: 'BarChart', label: 'Applied' },
    ],
  },
  'government-analytics': {
    icon: 'Landmark',
    accent: 'rgba(122,90,56,0.30)',
    meta: [
      { icon: 'Layers', label: '8 modules' },
      { icon: 'Clock', label: 'Self-paced' },
      { icon: 'BarChart', label: 'Beginner to intermediate' },
    ],
  },
  'dunia-yetu': {
    icon: 'Globe2',
    accent: 'rgba(79,140,110,0.30)',
    meta: [
      { icon: 'Layers', label: '6 modules' },
      { icon: 'Clock', label: 'Self-paced' },
      { icon: 'BarChart', label: 'Beginner' },
    ],
  },
  'data-that-tells-a-story': {
    icon: 'BarChart',
    accent: 'rgba(79,179,181,0.30)',
    meta: [
      { icon: 'Layers', label: '6 modules' },
      { icon: 'Clock', label: 'Self-paced' },
      { icon: 'BarChart', label: 'Beginner to intermediate' },
    ],
  },
  'ubuntu-and-the-public-good': {
    icon: 'Users',
    accent: 'rgba(160,110,60,0.30)',
    meta: [
      { icon: 'Layers', label: '4 modules' },
      { icon: 'Clock', label: 'Self-paced' },
      { icon: 'BarChart', label: 'Beginner' },
    ],
  },
  'power-policy-and-the-public-good': {
    icon: 'Landmark',
    accent: 'rgba(122,90,56,0.30)',
    meta: [
      { icon: 'Layers', label: '5 modules' },
      { icon: 'Clock', label: 'Self-paced' },
      { icon: 'BarChart', label: 'Beginner to intermediate' },
    ],
  },
  'energy-green-growth-sustainable-development': {
    icon: 'Zap',
    accent: 'rgba(196,150,52,0.30)',
    meta: [
      { icon: 'Layers', label: '8 modules' },
      { icon: 'Clock', label: 'Self-paced' },
      { icon: 'BarChart', label: 'Beginner to intermediate' },
    ],
  },
};

const primaryButtonStyle = {
  display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
  color: '#24150f', fontSize: '0.78rem', letterSpacing: '0.06em', textTransform: 'uppercase',
  fontWeight: 600, textDecoration: 'none', border: 'none', borderRadius: '2px',
  padding: '0.75rem 1.4rem', backgroundColor: '#e8b85b',
};

const CONTENT = {
  heroEyebrow: 'My Courses',
  heroHeading: 'Your Learning Journey',
  heroSubheading: 'Continue where you left off, track your progress across courses, and access your certificates of completion.',
  stepLabel: 'Your learning journey',
  myProgress: 'My Progress',
  resourcesEyebrow: 'Your Resources',
  resourcesHeading: 'Support for your learning',
  emptyEyebrow: 'Get Started',
  emptyHeading: "You haven't enrolled in a course yet",
  emptyBody: 'Browse available courses and enroll to start tracking your progress here. Your enrolled courses, module progress, and certificates will all appear on this page.',
  browseCourses: 'Browse Courses',
  resumeEyebrow: 'Continue Learning',
  resumeHeading: 'Pick up where you left off',
  progress: 'Progress',
  of: 'of',
  modules: 'modules',
  continueAt: 'Continue at',
  enrolledEyebrow: 'Your Courses',
  enrolledHeading: 'Enrolled Courses',
  resumeAt: 'Resume at',
  reviewCompletion: 'Review Course Completion',
  courseOverview: 'Course Overview',
  viewCertificate: 'View Certificate',
  nowAvailable: 'Available now',
  inDevelopment: 'In development',
  filterLabel: 'Dashboard view',
  filterNote: 'Switching the view only changes what this page emphasises. Your saved learner group, course access and progress stay exactly the same.',
  backToMyGroup: 'Back to my group',
  tailoredFor: 'Tailored for',
  previewing: 'Previewing',
  anchorLearning: 'Learning next steps',
  anchorCommunity: 'Community pathways',
  anchorImpact: 'Career and impact',
  setGroup: 'Set your learner group',
  recommendationsEyebrow: 'Next Steps',
  recommendationsHeading: 'Your next learning steps',
  resumeRecommendation: 'Resume learning',
  quickLinksLabel: 'Also in your dashboard:',
  dataSaverTitle: 'Reading on a slow connection?',
  dataSaverBody: 'Data-Saver keeps pages light: system text, no decorative media, and recordings load only when you press play.',
  dataSaverOn: 'Turn on Data-Saver',
  dataSaverOff: 'Turn off Data-Saver',
  communityEyebrow: 'Community',
  communityHeading: 'Community pathways',
  impactEyebrow: 'What Comes Next',
  impactHeading: 'Career and impact',
};

export default function MyCourses() {
  const { content: c } = useTranslatedContent('my-courses', CONTENT);
  // The course cards' labels ("7 modules", "Self-paced"…), translated.
  const { content: courseVisuals } = useTranslatedContent('my-courses-visuals', COURSE_VISUALS);
  // Course titles, descriptions and module titles in the selected language.
  const localizedCourses = useLocalizedCourses();
  const { language } = useTranslation();
  // The learner groups' labels and links, translated; ids and saved profile
  // values stay as stored.
  const { content: translatedGroups } = useTranslatedContent('dashboard-groups', DASHBOARD_VIEWS);
  const views = DASHBOARD_VIEWS.map((group, index) => ({
    ...group,
    ...(translatedGroups[index] || {}),
    id: group.id,
    profileValue: group.profileValue,
  }));
  const groups = views.slice(0, DASHBOARD_GROUPS.length);
  const localizedGroup = (group) => (group ? views.find((g) => g.id === group.id) || group : group);
  // A module the server named by its English title, shown from the course's
  // own translated module list when it is there.
  const localModule = (slug, module) => {
    if (!module) return module;
    const course = localizedCourses[slug];
    const found = course && Array.isArray(course.modules) ? course.modules.find((m) => m.route === module.route) : null;
    return { ...module, number: localizeModuleNumber(module.number, language), title: (found && found.title) || module.title };
  };
  const { user } = useAuth();
  const { isDataSaver, toggleMode } = useDisplayMode();
  // The saved learner group decides the opening view. The filter below can
  // preview another group without ever writing this field back.
  const savedGroup = getDashboardGroup(getProfile(user).learner_category);
  const [viewGroupId, setViewGroupId] = useState(null);
  const activeGroup = localizedGroup(DASHBOARD_GROUPS.find((group) => group.id === viewGroupId) || savedGroup || DASHBOARD_FALLBACK);
  const isPreviewing = Boolean(viewGroupId) && viewGroupId !== savedGroup?.id;
  const focusLabels = {
    previewing: c.previewing,
    tailoredFor: c.tailoredFor,
    learning: c.anchorLearning,
    community: c.anchorCommunity,
    impact: c.anchorImpact,
    setGroup: c.setGroup,
  };
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [pubStatus, setPubStatus] = useState(/** @type {Record<string, { isLive?: boolean }>} */ ({}));

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        // Courses built with the shared course template read the learner's own
        // enrollment and module progress rather than a course-specific
        // completion endpoint.
        const templateRecords = Promise.all(TEMPLATE_COURSES.map((course) => (user?.id
          ? Promise.all([
            base44.entities.CourseEnrollment.filter({ learner_id: user.id, course_slug: course.slug }),
            base44.entities.ModuleProgress.filter({ learner_id: user.id, course_slug: course.slug }),
          ])
          : Promise.resolve([[], []]))));
        const [mhRes, econRes, sokoRes, waiyakiRes, pubRes, templateResults, wealthRes] = await Promise.all([
          base44.functions.invoke('getMentalHealthCourseCompletion', { courseSlug: MENTAL_HEALTH_COURSE.slug }),
          base44.functions.invoke('getEconomicsCourseCompletion', { courseSlug: ECONOMICS_COURSE.slug }),
          base44.functions.invoke('getSokoCourseCompletion', { courseSlug: SAUTI_ZA_SOKO_COURSE_SLUG }),
          base44.functions.invoke('getWaiyakiCourseCompletion', { courseSlug: WAIYAKI_COURSE_SLUG }),
          base44.functions.invoke('getPublicationStatus', {}),
          templateRecords,
          // A failure here leaves the other courses showing.
          base44.functions
            .invoke('getWealthCourseCompletion', { courseSlug: BUILDING_WEALTH_TOGETHER_COURSE.slug })
            .catch(() => null),
        ]);
        if (cancelled) return;
        setPubStatus(pubRes?.data?.courses || {});
        const enrolled = [];
        if (mhRes?.data?.hasEnrollment) enrolled.push({ slug: MENTAL_HEALTH_COURSE.slug, completion: mhRes.data });
        if (econRes?.data?.hasEnrollment) enrolled.push({ slug: ECONOMICS_COURSE.slug, completion: econRes.data });
        if (sokoRes?.data?.hasEnrollment) enrolled.push({ slug: SAUTI_ZA_SOKO_COURSE_SLUG, completion: sokoRes.data });
        if (waiyakiRes?.data?.hasEnrollment) enrolled.push({ slug: WAIYAKI_COURSE_SLUG, completion: waiyakiRes.data });
        if (wealthRes?.data?.hasEnrollment) enrolled.push({ slug: BUILDING_WEALTH_TOGETHER_COURSE.slug, completion: wealthRes.data });

        TEMPLATE_COURSES.forEach((course, index) => {
          const [enrollments, moduleProgress] = templateResults[index] || [[], []];
          const progress = buildCourseProgress(course, (enrollments || [])[0] || null, moduleProgress || []);
          if (!progress.enrolled) return;
          enrolled.push({
            slug: course.slug,
            completion: {
              hasEnrollment: true,
              completedCount: progress.completedCount,
              totalModules: progress.totalModules,
              incompleteModules: progress.nextModule ? [progress.nextModule] : [],
              certificateEligible: progress.certificateEligible,
            },
          });
        });

        setCourses(enrolled);
      } catch (err) {
        // Not authenticated or error — empty state handles it.
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [user?.id]);

  const resumeTarget = courses
    .map((c) => ({
      ...c,
      meta: localizedCourses[c.slug],
      firstIncomplete: localModule(c.slug, c.completion?.incompleteModules?.[0] || null),
      completedCount: c.completion?.completedCount || 0,
    }))
    .filter((c) => c.firstIncomplete)
    .sort((a, b) => b.completedCount - a.completedCount)[0];

  const statusFor = (slug) => (pubStatus[slug]?.isLive ? c.nowAvailable : null);

  return (
    <PageLayout>
      <PageMeta
        title="My Courses | Tamu Academy"
        description="Track your enrolled courses, progress, and certificates at Tamu Academy."
        path="/my-courses"
      />

      <JourneyHero
        image={HERO_IMG}
        eyebrow={c.heroEyebrow}
        heading={c.heroHeading}
        subheading={c.heroSubheading}
        actions={[
          { label: c.browseCourses, to: '/courses' },
          { label: c.myProgress, to: '/my-progress', variant: 'secondary' },
        ]}
        step="02"
        stepLabel={c.stepLabel}
      />

      <ProfileReminderCard />

      <JourneyBand tone="dark" eyebrow={c.resourcesEyebrow} heading={c.resourcesHeading}>
        <div style={{ marginBottom: '2.5rem' }}>
          <GuideContinueCard />
        </div>
        <DashboardLearnerTools />
      </JourneyBand>

      <JourneyBand tone="dark">
        <DashboardGroupFilter
          groups={groups}
          activeId={activeGroup.id}
          isPreviewing={isPreviewing}
          onSelect={(id) => setViewGroupId(id === savedGroup?.id ? null : id)}
          onReset={() => setViewGroupId(null)}
          labels={{ label: c.filterLabel, note: c.filterNote, backToMyGroup: c.backToMyGroup }}
        />
        <DashboardFocusPanel group={activeGroup} isPreviewing={isPreviewing} labels={focusLabels} />
      </JourneyBand>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem 0' }}>
          <div style={{ width: '2rem', height: '2rem', border: '3px solid rgba(232,184,91,0.2)', borderTopColor: '#e8b85b', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      ) : courses.length === 0 ? (
        <JourneyBand tone="parchment" eyebrow={c.emptyEyebrow} heading={c.emptyHeading} intro={c.emptyBody}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '2rem' }}>
            {ALL_COURSES.map((original) => localizedCourses[original.slug] || original).map((course, index) => (
              <JourneyCourseTile
                key={course.slug}
                index={index}
                number={areaNumberOf(course.slug)}
                title={course.title}
                description={course.subtitle}
                status={statusFor(course.slug)}
                visual={courseVisuals[course.slug]}
                actions={[{ label: c.courseOverview, to: `/courses/${course.slug}` }]}
              />
            ))}
          </div>
          <Link to="/courses" className="font-body" style={primaryButtonStyle}>
            {c.browseCourses} &rarr;
          </Link>
        </JourneyBand>
      ) : (
        <>
          {resumeTarget && (
            <JourneyBand tone="tint" eyebrow={c.resumeEyebrow} heading={c.resumeHeading}>
              <div style={{ maxWidth: '520px' }}>
                <JourneyCourseTile
                  number={areaNumberOf(resumeTarget.slug)}
                  title={`${resumeTarget.firstIncomplete.number}: ${resumeTarget.firstIncomplete.title}`}
                  description={resumeTarget.meta?.title}
                  status={statusFor(resumeTarget.slug)}
                  visual={courseVisuals[resumeTarget.slug]}
                  progress={{
                    completed: resumeTarget.completedCount,
                    total: resumeTarget.completion?.totalModules || 0,
                    label: c.progress,
                  }}
                  actions={[{
                    label: `${c.continueAt} ${resumeTarget.firstIncomplete.number}`,
                    to: `/courses/${resumeTarget.slug}/${resumeTarget.firstIncomplete.route}`,
                    primary: true,
                  }]}
                />
              </div>
            </JourneyBand>
          )}

          <JourneyBand tone="parchment" eyebrow={c.enrolledEyebrow} heading={c.enrolledHeading}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
              {courses.map((enr, index) => {
                const meta = localizedCourses[enr.slug] || COURSE_META[enr.slug];
                const completedCount = enr.completion?.completedCount || 0;
                const totalModules = enr.completion?.totalModules || 0;
                const firstIncomplete = localModule(enr.slug, enr.completion?.incompleteModules?.[0] || null);
                const courseHasCompletionPage = hasCompletionPage(enr.slug);
                // A finished course built with the course template has no
                // completion page: it ends with its certificate page.
                const resumePath = firstIncomplete
                  ? `/courses/${enr.slug}/${firstIncomplete.route}`
                  : `/courses/${enr.slug}/${courseHasCompletionPage ? 'completion' : 'certificate'}`;
                const actions = [{
                  label: firstIncomplete
                    ? `${c.resumeAt} ${firstIncomplete.number}`
                    : (courseHasCompletionPage ? c.reviewCompletion : c.viewCertificate),
                  to: resumePath,
                  primary: true,
                }];
                actions.push({ label: c.courseOverview, to: `/courses/${enr.slug}` });
                if (courseHasCompletionPage && enr.completion?.certificateEligible) {
                  actions.push({ label: c.viewCertificate, to: `/courses/${enr.slug}/certificate` });
                }
                return (
                  <JourneyCourseTile
                    key={enr.slug}
                    index={index}
                    number={areaNumberOf(enr.slug)}
                    title={meta?.title}
                    description={meta?.subtitle}
                    status={statusFor(enr.slug)}
                    visual={courseVisuals[enr.slug]}
                    progress={{ completed: completedCount, total: totalModules, label: c.progress }}
                    actions={actions}
                  />
                );
              })}
            </div>
          </JourneyBand>
        </>
      )}

      <DashboardRecommendations
        id="dashboard-learning"
        eyebrow={c.recommendationsEyebrow}
        heading={c.recommendationsHeading}
        resume={resumeTarget ? {
          title: `${resumeTarget.firstIncomplete.number}: ${resumeTarget.firstIncomplete.title}`,
          body: resumeTarget.meta?.title,
          to: `/courses/${resumeTarget.slug}/${resumeTarget.firstIncomplete.route}`,
        } : null}
        items={activeGroup.learning}
        quickLinks={[...activeGroup.community, ...activeGroup.impact]}
        quickLinksLabel={c.quickLinksLabel}
        labels={{
          resume: c.resumeRecommendation,
          dataSaverTitle: c.dataSaverTitle,
          dataSaverBody: c.dataSaverBody,
          dataSaverOn: c.dataSaverOn,
          dataSaverOff: c.dataSaverOff,
        }}
        isDataSaver={isDataSaver}
        onToggleDataSaver={toggleMode}
      />

      <DashboardThemeSection id="dashboard-community" eyebrow={c.communityEyebrow} heading={c.communityHeading} items={activeGroup.community} />
      <DashboardThemeSection id="dashboard-impact" eyebrow={c.impactEyebrow} heading={c.impactHeading} items={activeGroup.impact} />

      <TamuGuideWidget />
    </PageLayout>
  );
}