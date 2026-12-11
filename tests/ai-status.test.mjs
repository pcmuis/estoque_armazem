import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import test from 'node:test';
import { reserveGeminiTestCooldown } from '../api/_lib/ai-status.ts';

test('reserves the Gemini test cooldown in a valid Firestore document path', async (t) => {
  const { privateKey } = generateKeyPairSync('rsa', {
    modulusLength: 2048,
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    publicKeyEncoding: { type: 'spki', format: 'pem' }
  });
  const previousCredentials = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  process.env.GOOGLE_SERVICE_ACCOUNT_JSON = JSON.stringify({
    client_email: 'test@example.invalid',
    private_key: privateKey
  });
  t.after(() => {
    if (previousCredentials === undefined) delete process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
    else process.env.GOOGLE_SERVICE_ACCOUNT_JSON = previousCredentials;
  });

  const firestoreRequests = [];
  t.mock.method(globalThis, 'fetch', async (input, init = {}) => {
    const url = new URL(typeof input === 'string' ? input : input instanceof URL ? input.href : input.url);
    if (url.hostname === 'oauth2.googleapis.com') {
      return new Response(JSON.stringify({ access_token: 'test-token', expires_in: 3600 }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    firestoreRequests.push({ url, init });
    if (init.method === 'PATCH') {
      return new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response('', { status: 404 });
  });

  const result = await reserveGeminiTestCooldown('test-project', 'test-user');
  assert.deepEqual(result, { allowed: true });

  const [read, write] = firestoreRequests;
  assert.equal(read.url.pathname.endsWith('/documents/aiTestCooldowns/test-user'), true);
  assert.equal(write.url.pathname.endsWith('/documents/aiTestCooldowns/test-user'), true);
  assert.equal(JSON.parse(write.init.body).name,
    'projects/test-project/databases/(default)/documents/aiTestCooldowns/test-user');
});
