const assert = require('assert');
const { checkAuthorization, filterTools } = require('../api/auth-guard');

const KEY = 'test-key-not-a-real-secret';

// Fail closed when the server has no key configured.
assert.strictEqual(checkAuthorization({ authorization: 'Bearer x' }, undefined).status, 503);
assert.strictEqual(checkAuthorization({}, '').status, 503);

// Missing or wrong key is rejected.
assert.strictEqual(checkAuthorization({}, KEY).status, 401);
assert.strictEqual(checkAuthorization({ authorization: 'Bearer wrong' }, KEY).status, 401);
assert.strictEqual(checkAuthorization({ authorization: KEY }, KEY).status, 401);

// Correct bearer key passes, case-insensitive scheme.
assert.strictEqual(checkAuthorization({ authorization: `Bearer ${KEY}` }, KEY).ok, true);
assert.strictEqual(checkAuthorization({ authorization: `bearer ${KEY}` }, KEY).ok, true);

// Read-only email is the default scope; full exposes everything.
const tools = [
  { name: 'list-emails' }, { name: 'read-email' }, { name: 'search-emails' },
  { name: 'list-folders' }, { name: 'send-email' }, { name: 'mark-as-read' },
  { name: 'create-event' }, { name: 'delete-contact' }, { name: 'check-auth-status' },
];
assert.deepStrictEqual(
  filterTools(tools, 'read-only-email').map((t) => t.name),
  ['list-emails', 'read-email', 'search-emails', 'list-folders']
);
assert.deepStrictEqual(
  filterTools(tools, undefined).map((t) => t.name),
  ['list-emails', 'read-email', 'search-emails', 'list-folders']
);
assert.strictEqual(filterTools(tools, 'full').length, tools.length);

assert.strictEqual(checkAuthorization({}, KEY).code, 'auth_missing');
assert.strictEqual(checkAuthorization({ authorization: 'Bearer wrong' }, KEY).code, 'auth_mismatch');
assert.strictEqual(checkAuthorization({ authorization: `Bearer ${KEY}` }, `  "${KEY}"  `).ok, true);

console.log('auth-guard tests passed');
