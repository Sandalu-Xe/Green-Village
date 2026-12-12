// Reject every unconfirmed outcome so the action button cannot animate success.
export async function submitContact(fields, send = fetch) {
  let response;
  let result;
  try {
    response = await send('/api/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fields), signal: AbortSignal.timeout(15000),
    });
    result = await response.json();
  } catch {
    throw new Error('We could not confirm sending. Your message is still here. Please try later or use the Airbnb links below.');
  }
  if (!result || typeof result.message !== 'string') throw new Error('We could not confirm sending. Please try later or use Airbnb.');
  if (!response.ok) throw new Error(result.message);
  return result.message;
}
