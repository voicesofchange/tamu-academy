import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';
import { clientKeyFromRequest, allowRequestWithinLimits } from '../../shared/rate-limit.js';
import { integrationCreditsPaused } from '../../shared/integration-credits.js';

const INQUIRY_TYPES = [
  'Early Access Signup',
  'Prospective Learner or Programme Interest',
  'Educator or Facilitator',
  'University or Institutional Partnership',
  'Youth or Community Organization',
  'Funder or Supporter',
  'Media or Interview Inquiry',
  'General Inquiry',
];

const PROGRAMME_OPTIONS = [
  'Tamu Academy First Lessons',
  'Power, Policy and the Public Good (Pathway Under Development)',
  'Ubuntu and the Public Good (Proposed Pilot)',
  'Tamu Intercultural AI Leadership Lab (Proposed Initiative)',
  'Partnership Opportunities',
  'Learning Resources',
  'Not Sure Yet',
];

const REFERRAL_OPTIONS = [
  'Search engine',
  'Social media',
  'Friend or colleague',
  'School or university',
  'Youth or community organization',
  'Event or programme',
  'Other',
];

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

Deno.serve(async (req) => {
  try {
    // Request body size limit: reject payloads over 32 KB
    const contentLength = parseInt(req.headers.get('content-length') || '0', 10);
    if (contentLength > 32768) {
      console.warn('[submitContactInquiry] Request body too large:', contentLength);
      return Response.json({ success: false, error: 'Request too large.' }, { status: 413 });
    }

    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));

    // Honeypot — silently succeed without storing anything
    if (body.honeypot) {
      console.log('[submitContactInquiry] Honeypot triggered — discarding submission');
      return Response.json({ success: true });
    }

    // Abuse controls. This endpoint is public by design (visitors are not
    // signed in), so it is limited server-side before anything is written
    // or emailed: per client and in aggregate, using durable storage that
    // is shared across requests and function instances.
    const clientKey = await clientKeyFromRequest(req);
    const withinLimits = await allowRequestWithinLimits(base44, 'contact_inquiry', [
      { key: `client:${clientKey}`, limit: 5, windowMs: 15 * 60 * 1000 },
      { key: 'global', limit: 60, windowMs: 60 * 60 * 1000 },
    ]);
    if (!withinLimits) {
      console.warn('[submitContactInquiry] Rate limit reached — request rejected');
      return Response.json(
        { success: false, error: 'Too many requests. Please try again a little later.' },
        { status: 429 }
      );
    }

    // Normalise and extract only expected inputs
    const full_name = str(body.full_name, 120);
    const email = str(body.email, 200).toLowerCase();
    const country = str(body.country, 80);
    const inquiry_type = typeof body.inquiry_type === 'string' ? body.inquiry_type : '';
    const rawMessage = typeof body.message === 'string' ? body.message : '';

    // Server-side validation
    const errors = {};
    if (!full_name) errors.full_name = 'Full name is required.';
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'A valid email address is required.';
    if (!country) errors.country = 'Country is required.';
    if (!INQUIRY_TYPES.includes(inquiry_type)) errors.inquiry_type = 'A valid inquiry type is required.';
    if (rawMessage.length > 2000) errors.message = 'Message must not exceed 2,000 characters.';
    else if (rawMessage.trim().length < 50) errors.message = 'Message must be at least 50 characters.';
    if (body.privacy_acknowledgment !== true) errors.privacy_acknowledgment = 'Privacy acknowledgment is required.';

    if (Object.keys(errors).length > 0) {
      console.warn('[submitContactInquiry] Validation failed:', JSON.stringify(errors));
      return Response.json({ success: false, errors }, { status: 400 });
    }

    // Whitelist: only approved fields are ever persisted.
    // status is forced to 'new'; internal_notes is intentionally excluded.
    const programme_interest = PROGRAMME_OPTIONS.includes(body.programme_interest)
      ? body.programme_interest : undefined;
    const referral_source = REFERRAL_OPTIONS.includes(body.referral_source)
      ? body.referral_source : undefined;

    const record = {
      full_name,
      email,
      country,
      city_or_community: str(body.city_or_community, 120) || undefined,
      organization: str(body.organization, 200) || undefined,
      role: str(body.role, 120) || undefined,
      inquiry_type,
      programme_interest,
      message: rawMessage.trim(),
      referral_source,
      updates_consent: body.updates_consent === true,
      privacy_acknowledgment: true,
      source_page: str(body.source_page, 200) || undefined,
      status: 'new',
    };

    await base44.asServiceRole.entities.ContactInquiry.create(record);

    try {
      await base44.analytics.track({
        eventName: 'contact_inquiry_submitted',
        properties: { inquiry_type: inquiry_type },
      });
    } catch (err) {
      console.warn('[submitContactInquiry] analytics.track failed:', err && err.message);
    }

    // Notification budget. The submission is stored either way, but the team
    // notification is skipped once the hourly cap is reached, so this public
    // endpoint cannot be used to flood the team inbox or spend the app's
    // email quota.
    const mayNotify = await allowRequestWithinLimits(base44, 'contact_notify', [
      { key: 'global', limit: 20, windowMs: 60 * 60 * 1000 },
    ]);

    // Send notification email. Free-text inputs are HTML-escaped before being
    // inserted into the notification body/subject so a malicious submission
    // cannot inject markup into the administrator's email client. Enum
    // fields (inquiry_type, programme_interest, referral_source) are already
    // whitelist-validated above and are safe to interpolate directly.
    const amp = '&' + 'amp;';
    const lt = '&' + 'lt;';
    const gt = '&' + 'gt;';
    const quot = '&' + 'quot;';
    const apos = '&' + '#39;';
    const escapeEmail = (s) =>
      (typeof s === 'string'
        ? s
            .replace(/&/g, amp)
            .replace(/</g, lt)
            .replace(/>/g, gt)
            .replace(/"/g, quot)
            .replace(/'/g, apos)
        : '');
    const escName = escapeEmail(full_name);
    const escEmail = escapeEmail(email);
    const escCountry = escapeEmail(country);
    const escCity = escapeEmail(record.city_or_community);
    const escOrg = escapeEmail(record.organization);
    const escRole = escapeEmail(record.role);
    const escMessage = escapeEmail(record.message);

    const emailBody = `New contact inquiry received on Tamu Academy.\n\nName: ${escName}\nEmail: ${escEmail}\nCountry: ${escCountry}${escCity ? '\nCity/Community: ' + escCity : ''}${escOrg ? '\nOrganization: ' + escOrg : ''}${escRole ? '\nRole: ' + escRole : ''}\nInquiry Type: ${inquiry_type}${programme_interest ? '\nProgramme Interest: ' + programme_interest : ''}\n\nMessage:\n${escMessage}${referral_source ? '\n\nReferral Source: ' + referral_source : ''}\nUpdates Consent: ${record.updates_consent ? 'Yes' : 'No'}`;
    if (mayNotify && !integrationCreditsPaused()) {
      await base44.asServiceRole.integrations.Core.SendEmail({
        to: 'sustainthevoices@gmail.com',
        subject: `New Inquiry: ${inquiry_type} — ${escName}`,
        body: emailBody,
      }).catch((err) => console.warn('[submitContactInquiry] Email notification failed:', err.message));
    } else {
      console.warn('[submitContactInquiry] Notification budget reached — stored without emailing the team');
    }

    // Return only success — never the stored record or internal fields
    return Response.json({ success: true });

  } catch (error) {
    // Log internally; never expose error details to the caller
    console.error('[submitContactInquiry] Unexpected error:', error.message);
    return Response.json(
      { success: false, error: 'An error occurred. Please try again.' },
      { status: 500 }
    );
  }
});