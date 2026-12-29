import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { deleteAccountData } from '../../shared/account-deletion.js';

/**
 * deleteMyAccount — the signed-in learner deletes their own Tamu Academy
 * account and the data linked to it (see base44/shared/account-deletion.js
 * for exactly what is deleted and what is kept).
 *
 * Request body: { confirmEmail: string }
 *
 * GUARANTEES
 *   - Only the signed-in user's own account can be deleted. The account
 *     comes from the session; nothing in the request body can name another.
 *   - The learner must type the email address on their account. It is
 *     compared, ignoring case and surrounding spaces, with the session's
 *     email, so a stray click or a forged request cannot delete anything.
 *   - Administrator accounts cannot be deleted here, so the app can never
 *     lose its last administrator by accident; another administrator
 *     removes them from the Base44 dashboard.
 *   - The user record is removed last, so a failure part-way leaves the
 *     account in place and the learner can simply try again.
 *
 * Responses: 200 { ok: true, deleted: true } · 400 confirmation_required |
 * email_mismatch · 401 unauthorized · 403 admin_account · 500 delete_failed
 */
export default async function deleteMyAccount(req: Request): Promise<Response> {
  const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });
  try {
    if (req.method !== 'POST') return fail(405, 'method_not_allowed');
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(() => null);
    if (!user || !user.id) return fail(401, 'unauthorized');

    const body = await req.json().catch(() => ({}));
    const typed = typeof body?.confirmEmail === 'string' ? body.confirmEmail.trim().toLowerCase() : '';
    if (!typed) return fail(400, 'confirmation_required');
    const accountEmail = String(user.email || '').trim().toLowerCase();
    if (!accountEmail || typed !== accountEmail) return fail(400, 'email_mismatch');
    if (user.role === 'admin') return fail(403, 'admin_account');

    await deleteAccountData(base44.asServiceRole.entities, user);
    // Logged without any personal data.
    console.log('[deleteMyAccount] account deleted');
    return Response.json({ ok: true, deleted: true });
  } catch (error) {
    console.error('[deleteMyAccount] failed:', error && (error as Error).message);
    return fail(500, 'delete_failed');
  }
}
