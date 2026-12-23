import { base44 } from '@/api/base44Client';

/**
 * Calls the connectionsApi backend function. Resolves with the response body;
 * rejects with an Error whose `code` is the server's error code (for example
 * "not_connected"), which the UI turns into a translated message.
 */
export async function callConnections(action, params = {}) {
  try {
    const res = await base44.functions.invoke('connectionsApi', { action, ...params });
    const body = res && res.data !== undefined ? res.data : res;
    if (body && body.ok === false) {
      const err = new Error(body.error || 'generic');
      err.code = body.error || 'generic';
      err.fromConnections = true;
      throw err;
    }
    return body || {};
  } catch (e) {
    if (e && e.fromConnections) throw e;
    // The Base44 SDK rejects with its own error, which carries the response
    // body as `data` (plain axios errors carry it as `response.data`).
    const data = (e && e.data) || (e && e.response && e.response.data);
    const err = new Error((data && data.error) || 'generic');
    err.code = (data && data.error) || 'generic';
    err.fromConnections = true;
    throw err;
  }
}
