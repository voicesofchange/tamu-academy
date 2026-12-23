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
      throw err;
    }
    return body || {};
  } catch (e) {
    if (e && e.code) throw e;
    const data = e && e.response && e.response.data;
    const err = new Error((data && data.error) || 'generic');
    err.code = (data && data.error) || 'generic';
    throw err;
  }
}
