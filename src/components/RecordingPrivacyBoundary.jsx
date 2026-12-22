import React from 'react';
import { useLocation } from 'react-router-dom';
import { isRecordingSensitivePath, RECORDING_BLOCK_CLASS } from '@/lib/recording-privacy';

/**
 * RecordingPrivacyBoundary — keeps sensitive pages out of session recordings.
 *
 * On a sensitive page (see src/lib/recording-privacy.js) the children render
 * inside an element carrying Base44's recorder block class, so the recording
 * stores a blank placeholder instead of the page content. The element uses
 * `display: contents`, so layout is unchanged.
 *
 * The wrapper is keyed by sensitivity: moving between a public and a
 * sensitive page mounts a fresh element, so the block class is present from
 * the moment the sensitive content is first added to the page (the recorder
 * decides what to block when a node first appears).
 *
 * `always` blocks regardless of the page, for overlays that show personal
 * details (such as the profile prompt).
 */
export default function RecordingPrivacyBoundary({ children, always = false }) {
  const { pathname } = useLocation();
  const sensitive = always || isRecordingSensitivePath(pathname);
  return (
    <div
      key={sensitive ? 'recording-blocked' : 'recording-open'}
      className={sensitive ? RECORDING_BLOCK_CLASS : undefined}
      data-recording-private={sensitive ? 'true' : undefined}
      style={{ display: 'contents' }}
    >
      {children}
    </div>
  );
}
