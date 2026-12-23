import { useTranslatedContent } from '@/lib/i18n/useTranslatedContent';

/**
 * Labels shared across the Connections section: what members are open to,
 * connection types, report reasons, item kinds and server error messages.
 * Keys are the stored values; only the labels are translated.
 */
export const COMMON = {
  openTo: {
    general: 'General connections',
    thinking_partner: 'Thinking partnerships',
    seeking_guidance: 'Receiving guidance',
    guiding: 'Guiding others',
  },
  types: {
    general: 'Connection',
    thinking_partner: 'Thinking partner',
    guidance: 'Guidance',
  },
  reasons: {
    harassment: 'Harassment or bullying',
    spam: 'Spam or unwanted promotion',
    inappropriate: 'Inappropriate content',
    impersonation: 'Impersonation or a fake profile',
    safety: 'A safety concern',
    underage: 'The member may be under 18',
    other: 'Something else',
  },
  kinds: {
    meeting: 'Meeting',
    milestone: 'Milestone',
    resource: 'Resource',
    work: 'Completed work',
    reflection: 'Reflection',
  },
  errors: {
    sign_in_required: 'Please sign in to continue.',
    not_available: 'Tamu Connections is not available yet.',
    profile_required: 'Activate your Connections profile first.',
    profile_paused: 'Your profile is paused. Resume it on My Profile to do this.',
    suspended: 'Your Connections access is suspended. Please contact Tamu Academy.',
    adults_only: 'Tamu Connections is open to adults aged 18 and older.',
    confirmation_required: 'Please confirm you are 18 or older and accept the Community Guidelines.',
    display_name_required: 'Please enter the name you want other members to see.',
    photo_url_not_allowed: 'That photo could not be used. Please upload it again.',
    not_open_to_general: 'This member is not open to general connections right now.',
    not_open_to_thinking_partners: 'This member is not open to thinking partnerships right now.',
    not_open_to_guiding: 'This member is not offering guidance right now.',
    not_seeking_guidance: 'This member is not looking for guidance right now.',
    already_requested: 'A request is already waiting for a reply.',
    already_connected: 'You are already connected in this way.',
    not_connected: 'You can only do this with members you are connected with.',
    rate_limited: 'You have done this many times in a short period. Please try again later.',
    title_required: 'Please add a title.',
    invite_required: 'Invite at least one of your connections.',
    too_many_members: 'A collaboration can have up to eight members.',
    invalid_link: 'Links must start with http:// or https://.',
    invalid_date: 'Please enter a valid date.',
    four_to_six_meetings: 'Choose between four and six meetings.',
    start_date_required: 'Please choose a start date.',
    reason_required: 'Please choose a reason.',
    message_required: 'Please write a message.',
    not_found: 'This could not be found, or is no longer available to you.',
    generic: 'Something went wrong. Please try again.',
  },
};

export function useConnectionsText() {
  const { content } = useTranslatedContent('connections-common', COMMON);
  const errorText = (err) => {
    const code = (err && (err.code || err.message)) || 'generic';
    return (content.errors && content.errors[code]) || COMMON.errors[code] || (content.errors && content.errors.generic) || COMMON.errors.generic;
  };
  return { common: content, errorText };
}
