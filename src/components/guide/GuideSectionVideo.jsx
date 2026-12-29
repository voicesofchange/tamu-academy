import React from 'react';
import NarratedVideo from '@/components/media/NarratedVideo';
import { getNarratedVideo } from '@/lib/narrated-videos';
import { useTranslation } from '@/lib/i18n';

/**
 * GuideSectionVideo — a section's optional companion video (or, with
 * id="intro", the guide's introductory film), placed after the section
 * banner and before the exercises. Renders nothing when there is no video.
 * Watching has no effect on progress, saving or completion: the player keeps
 * no state outside itself and writes nothing.
 */
export default function GuideSectionVideo({ id, tone = 'dark' }) {
  const { t } = useTranslation();
  const video = getNarratedVideo(id);
  if (!video) return null;
  return (
    <NarratedVideo
      video={video}
      tone={tone}
      eyebrow={id === 'intro' ? t('media.guideIntroEyebrow') : t('media.guideSectionEyebrow')}
      note={t('media.guideNote')}
    />
  );
}
