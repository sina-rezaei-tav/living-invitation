import { env } from 'cloudflare:workers';
import { createRequestAuth, privateHeaders } from '#lib/server/auth.js';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ request, url }) => {
  const auth = createRequestAuth(env, url.origin);
  if (!auth) {
    return new Response('Authentication unavailable', { status: 503, headers: privateHeaders });
  }

  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) return new Response('Sign-in required', { status: 401, headers: privateHeaders });

  return new Response(null, { status: 204, headers: privateHeaders });
};
