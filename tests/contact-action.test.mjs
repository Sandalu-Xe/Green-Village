import test from 'node:test';
import assert from 'node:assert/strict';
import { submitContact } from '../app/contact/submit-contact.mjs';

test('action resolves only after the contact API accepts a message', async () => {
  let resolve;
  const pending = new Promise(done => { resolve = done; });
  let settled = false;
  const result = submitContact({ name: 'Test' }, async (url, options) => {
    assert.equal(url, '/api/contact');
    assert.equal(JSON.parse(options.body).name, 'Test');
    await pending;
    return Response.json({ message: 'Accepted' });
  }).then(value => { settled = true; return value; });
  await Promise.resolve();
  assert.equal(settled, false);
  resolve();
  assert.equal(await result, 'Accepted');
});

test('action rejects provider errors, rate limits, invalid responses and network failures', async () => {
  for (const status of [400, 429, 502, 503]) {
    await assert.rejects(submitContact({}, async () => Response.json({ message: 'Please retry later' }, { status })), /Please retry later/);
  }
  await assert.rejects(submitContact({}, async () => Response.json({})), /could not confirm/);
  await assert.rejects(submitContact({}, async () => new Response('<html>error</html>')), /could not confirm/);
  await assert.rejects(submitContact({}, async () => { throw new Error('offline'); }), /message is still here/);
});
