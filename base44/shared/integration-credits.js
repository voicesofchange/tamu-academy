/**
 * One switch for the app's own integration spend.
 *
 * While paused, no code path the running app can reach makes a billable
 * integration call: AI translation, agent replies and automated email all
 * stop, and each returns the "not available" answer it already had, so pages
 * still render and records still save. Nothing errors and nothing retries.
 *
 * Owner-run work is outside this: builder chat is billed as message credits,
 * and an AI client connected over MCP reads and writes records without
 * integrations.
 *
 * Flip INTEGRATION_CREDITS_PAUSED to false to let the app spend again.
 */
export const INTEGRATION_CREDITS_PAUSED = false;

export function integrationCreditsPaused() {
  return INTEGRATION_CREDITS_PAUSED;
}