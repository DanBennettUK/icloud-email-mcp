/**
 * Bearer-token guard and tool scoping for the hosted MCP endpoint.
 *
 * Fail closed: if no API key is configured on the server, nothing is
 * authorised. The key lives only in the hosting environment
 * (MCP_API_KEY, or the legacy POKE_API_KEY name).
 */

const crypto = require('crypto');

const READ_ONLY_EMAIL_TOOLS = [
  'list-emails',
  'read-email',
  'search-emails',
  'list-folders',
];

function timingSafeEqualString(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) {
    // Still run a comparison so length mismatch is not a fast path.
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Returns { ok: true } or { ok: false, status, error }.
 * status 503 means the server has no key configured (misconfiguration),
 * status 401 means the request did not present the right key.
 */
function checkAuthorization(headers, expectedKey) {
  if (!expectedKey) {
    return { ok: false, status: 503, error: 'Server authentication is not configured' };
  }
  const header = (headers && (headers.authorization || headers.Authorization)) || '';
  const match = /^Bearer\s+(.+)$/i.exec(String(header).trim());
  if (!match || !timingSafeEqualString(match[1].trim(), expectedKey)) {
    return { ok: false, status: 401, error: 'Unauthorized' };
  }
  return { ok: true };
}

/**
 * Default access level is read-only email. Set ACCESS_LEVEL=full on the
 * host to expose every tool (send, calendar, contacts, deletes).
 */
function filterTools(tools, accessLevel) {
  if (accessLevel === 'full') {
    return tools;
  }
  return tools.filter((tool) => READ_ONLY_EMAIL_TOOLS.includes(tool.name));
}

module.exports = {
  READ_ONLY_EMAIL_TOOLS,
  checkAuthorization,
  filterTools,
};
