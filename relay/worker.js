// Cloudflare Worker "together-ten-relay": hands out short-lived access to Cloudflare's TURN relay,
// so that two phones can connect when their networks block a direct connection.
// Secrets TURN_KEY_ID and TURN_KEY_API_TOKEN live in Cloudflare, never in this repository.
const GAME = 'https://kerimoff.github.io';

export default {
  async fetch(request, env) {
    // Keeps other websites out. A script can fake the origin, so the rate limit is needed too.
    if (request.method !== 'GET' || request.headers.get('Origin') !== GAME) return new Response('Forbidden', { status: 403 });
    const headers = { 'Access-Control-Allow-Origin': GAME, 'Vary': 'Origin', 'Cache-Control': 'no-store' };
    const { success } = await env.LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
    if (!success) return new Response('Too many requests', { status: 429, headers });

    const res = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${env.TURN_KEY_ID}/credentials/generate-ice-servers`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${env.TURN_KEY_API_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ ttl: 4 * 3600 }),
    });
    if (!res.ok) return new Response('Relay unavailable', { status: 502, headers });
    const { iceServers } = await res.json();
    return Response.json({ iceServers }, { headers });
  },
};
