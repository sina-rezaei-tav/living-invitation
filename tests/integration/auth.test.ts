import { applyD1Migrations } from 'cloudflare:test';
import { env } from 'cloudflare:workers';
import { betterAuth } from 'better-auth';
import { getMigrations } from 'better-auth/db/migration';
import { testUtils } from 'better-auth/plugins';
import { expect, it } from 'vitest';
import { authOptions, createRequestAuth } from '../../src/lib/server/auth';

it('matches the generated D1 schema and reads a signed fixture session through the token index', async () => {
  const options = authOptions(env.DB, {
    baseURL: 'http://127.0.0.1:8787',
    secret: 'foundation-worker-fixture-secret-only'
  });
  const initial = await getMigrations(options);
  expect(await initial.compileMigrations()).toContain('create table "session"');

  await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
  await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
  const applied = await getMigrations(options);
  expect(await applied.compileMigrations()).toBe(';');
  expect(applied.schemaProblems).toEqual([]);

  const auth = createRequestAuth({
    DB: env.DB,
    BETTER_AUTH_URL: options.baseURL,
    BETTER_AUTH_SECRET: options.secret
  }, options.baseURL);
  if (!auth) throw new Error('Request auth failed to initialize');
  const fixture = betterAuth({ ...options, plugins: [testUtils()] });
  const { test } = await fixture.$context;
  const user = await test.saveUser(test.createUser({ email: 'foundation-fixture@example.test' }));
  const { headers, token } = await test.login({ userId: user.id });

  expect(await auth.api.getSession({ headers: new Headers() })).toBeNull();
  expect((await auth.api.getSession({ headers }))?.user.id).toBe(user.id);

  const query = 'SELECT userId FROM session WHERE token = ?';
  expect(await env.DB.prepare(query).bind(token).first('userId')).toBe(user.id);
  const plan = await env.DB.prepare(`EXPLAIN QUERY PLAN ${query}`).bind(token).first('detail');
  expect(plan).toMatch(/SEARCH session USING INDEX .*\(token=\?\)/);
});
