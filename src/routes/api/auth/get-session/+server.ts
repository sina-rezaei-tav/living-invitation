import { env } from 'cloudflare:workers';
import { createRequestAuth, privateHeaders } from '#lib/server/auth.js';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ request, url }) => {
  const auth = createRequestAuth(env, url.origin);
  if (!auth) {
    return new Response('Authentication unavailable', { status: 503, headers: privateHeaders });
  }

  const response = await auth.handler(request);
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(privateHeaders)) headers.set(name, value);
  return new Response(response.body, { status: response.status, headers });
};
