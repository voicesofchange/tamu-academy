import { COURSE_MODULE_VIDEOS } from '@/lib/course-module-videos.generated';

/**
 * Module videos: one narrated, captioned explainer per module, rendered by
 * scripts/media/module_videos.py into public/media/courses/<course>/.
 * Only the title and length live in the bundle; the video, its captions,
 * poster and transcript are separate files fetched on request.
 */
const ROUTE = /^module-\d+$/;

export function formatVideoDuration(seconds) {
  const s = Math.round(Number(seconds) || 0);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** The module video for a course and module route, or null when there is none. */
export function getModuleVideo(courseSlug, moduleRoute) {
  if (!courseSlug || !ROUTE.test(moduleRoute || '')) return null;
  const entry = COURSE_MODULE_VIDEOS[courseSlug] && COURSE_MODULE_VIDEOS[courseSlug][moduleRoute];
  if (!entry) return null;
  const base = `/media/courses/${courseSlug}/${moduleRoute}`;
  return {
    title: entry.title,
    duration: formatVideoDuration(entry.duration),
    src: `${base}.mp4`,
    captions: `${base}.vtt`,
    poster: `${base}-poster.jpg`,
    transcript: `${base}.txt`,
  };
}

/** The module route from a module page path (/courses/<course>/<module-n>). */
export function moduleRouteFromPath(pathname, courseSlug) {
  const parts = String(pathname || '').split('/').filter(Boolean);
  return parts[0] === 'courses' && parts[1] === courseSlug && ROUTE.test(parts[2] || '') ? parts[2] : null;
}
