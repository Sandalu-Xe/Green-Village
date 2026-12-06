import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { contact } from '../worker/index.mjs';
const env = { RESEND_API_KEY: 'test-only', CONTACT_FROM: 'Green Village <contact@greenvillagehomestay.com>', CONTACT_RATE_LIMITER: { limit: async () => ({ success: true }) } };
const fields = { name: 'Test Guest', email: 'guest@example.com', message: 'Please tell me about availability.', website: '' };
const request = (data = fields, headers = {}, method = 'POST') => new Request('https://greenvillagehomestay.com/api/contact', { method, headers: { Origin: 'https://greenvillagehomestay.com', 'Content-Type': 'application/json', ...headers }, ...(method === 'POST' ? { body: JSON.stringify(data) } : {}) });
const neverSend = () => { throw new Error('Unexpected email attempt'); };

test('contact sends only to the fixed inbox with visitor reply-to and plain text', async () => {
  let sent;
  const response = await contact(request({ ...fields, to: 'attacker@example.com', message: '<script>test</script>' }), env, async (url, options) => {
    assert.equal(url, 'https://api.resend.com/emails'); sent = JSON.parse(options.body);
    return Response.json({ id: 'test-id' });
  });
  assert.equal(response.status, 200);
  assert.deepEqual(sent.to, ['hmgheenkenda@gmail.com']);
  assert.equal(sent.reply_to, fields.email);
  assert.equal(sent.from, env.CONTACT_FROM);
  assert.equal(sent.html, undefined);
});
test('rejects invalid input, cross-origin requests, bots and unsupported methods before sending', async () => {
  for (const data of [null, [], { ...fields, email: 'bad\r\nemail' }, { ...fields, name: 'A\nB' }, { ...fields, message: 'short' }, { ...fields, website: 'spam' }]) {
    assert.equal((await contact(request(data), env, neverSend)).status, 400);
  }
  assert.equal((await contact(request(fields, { Origin: 'https://attacker.example' }), env, neverSend)).status, 403);
  assert.equal((await contact(request(fields, { 'Content-Type': 'text/plain' }), env, neverSend)).status, 415);
  assert.equal((await contact(request(fields, {}, 'GET'), env, neverSend)).status, 405);
  const malformed = new Request('https://greenvillagehomestay.com/api/contact', { method: 'POST', headers: { Origin: 'https://greenvillagehomestay.com', 'Content-Type': 'application/json' }, body: '{' });
  assert.equal((await contact(malformed, env, neverSend)).status, 400);
});
test('limits actual body size and rate, and fails closed without configuration', async () => {
  assert.equal((await contact(request({ ...fields, message: 'a'.repeat(17000) }), env, neverSend)).status, 413);
  assert.equal((await contact(request(), {}, neverSend)).status, 503);
  assert.equal((await contact(request(), { ...env, CONTACT_RATE_LIMITER: { limit: async () => ({ success: false }) } }, neverSend)).status, 429);
});
test('never reports success on provider rejection, invalid response or network failure', async () => {
  for (const send of [async () => new Response('private error', { status: 403 }), async () => Response.json({}), async () => { throw new Error('secret'); }]) {
    const response = await contact(request(), env, send);
    assert.ok(response.status >= 500);
    assert.doesNotMatch(await response.text(), /secret|private error|test-only/);
  }
});
test('non-contact paths retain static asset routing', async () => {
  const response = await worker.fetch(new Request('https://greenvillagehomestay.com/stay'), { ASSETS: { fetch: async () => new Response('stay') } });
  assert.equal(await response.text(), 'stay');
});
