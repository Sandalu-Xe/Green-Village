const recipient = 'hmgheenkenda@gmail.com';
const origins = new Set(['https://greenvillagehomestay.com', 'https://www.greenvillagehomestay.com']);
const json = (status, message) => Response.json({ message }, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });

export async function contact(request, env, send = fetch) {
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  if (!origins.has(request.headers.get('Origin'))) return json(403, 'Please send your message from our website.');
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return json(415, 'Please use the contact form.');
  if (!env.RESEND_API_KEY || !env.CONTACT_FROM || !env.CONTACT_RATE_LIMITER) return json(503, 'Messaging is temporarily unavailable. Please use the Airbnb links below.');
  try {
    const { success } = await env.CONTACT_RATE_LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
    if (!success) return json(429, 'Too many attempts. Please wait a minute and try again.');
    // Bound the actual streamed body, not only the untrusted Content-Length header.
    const reader = request.body?.getReader();
    if (!reader) return json(400, 'Please complete the form.');
    const chunks = []; let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 16384) { await reader.cancel(); return json(413, 'Your message is too long.'); }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size); let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
    let data;
    try { data = JSON.parse(new TextDecoder().decode(bytes)); } catch { return json(400, 'Please complete the form.'); }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return json(400, 'Please complete the form.');
    if (data.website) return json(400, 'Unable to submit this form.');
    const { name, email, message } = data;
    if (typeof name !== 'string' || name.trim().length < 2 || name.length > 100 || /[\r\n]/.test(name) ||
        typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        typeof message !== 'string' || message.trim().length < 10 || message.length > 5000) {
      return json(400, 'Enter your name, a valid email address and a message of 10–5,000 characters.');
    }
    const response = await send('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.CONTACT_FROM, to: [recipient], reply_to: email.trim(),
        subject: 'New Green Village website enquiry',
        text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}` }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return json(502, 'We could not send your message. Please try again later or use Airbnb.');
    const result = await response.json();
    if (!result.id) return json(502, 'We could not confirm sending. Please use Airbnb if you need help.');
    return json(200, 'Thank you. Your message has been submitted. This does not confirm a reservation.');
  } catch {
    return json(503, 'We could not confirm sending. Please try later or contact us through Airbnb.');
  }
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === '/api/contact') return contact(request, env);
    return env.ASSETS.fetch(request);
  },
};
