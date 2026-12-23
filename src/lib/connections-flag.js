/**
 * Tamu Connections feature flag (frontend mirror).
 *
 * The server enforces the real flag in base44/shared/connections.js; this
 * copy only decides whether the Connections tab appears in the navigation for
 * members. While it is false, only administrators see the tab and can open
 * /connections, for review and testing. Keep the two values in step (a test
 * checks it).
 */
export const CONNECTIONS_ENABLED = false;
