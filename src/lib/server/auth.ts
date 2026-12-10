import { betterAuth, type BetterAuthOptions } from 'better-auth';
import { readAuthSettings } from './auth-settings';

export function authOptions(database: D1Database, settings: { baseURL: string; secret: string }) {
  return {
    ...settings,
    database,
    emailAndPassword: { enabled: false },
    session: { disableSessionRefresh: true }
  } satisfies BetterAuthOptions;
}

export function createRequestAuth(env: WorkerEnv & Parameters<typeof readAuthSettings>[0], origin: string) {
  if (!env.DB) return null;

  const settings = readAuthSettings(env);
  if (!settings || settings.baseURL !== origin) return null;

  return betterAuth(authOptions(env.DB, settings));
}

export const privateHeaders = {
  'Cache-Control': 'private, no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow'
};
