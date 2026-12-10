import { expect, test } from '@playwright/test';

test('serves the foundation page in the built Worker', async ({ page }, testInfo) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  expect(await response?.headerValue('set-cookie')).toBeNull();
  await expect(page.getByRole('heading', { name: 'The Living Invitation' })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('foundation-360.png') });
});

test('reads an anonymous session and protects the host endpoint', async ({ request, baseURL }) => {
  if (!baseURL) throw new Error('The local Worker origin is required');
  const auth = await request.get('/api/auth/get-session');
  expect(auth.status()).toBe(200);
  expect(auth.headers()['cache-control']).toBe('private, no-store');
  expect(await auth.json()).toBeNull();
  const host = await request.get('/app');
  expect(host.status()).toBe(401);
  expect(host.headers()['cache-control']).toBe('private, no-store');

  const headers = { origin: baseURL, 'content-type': 'application/x-www-form-urlencoded' };
  expect((await request.post('/api/auth/get-session', { headers })).status()).toBe(405);
  expect((await request.post('/api/auth/sign-in/social', { headers })).status()).toBe(404);
  expect((await request.post('/api/auth/get-session', {
    headers: { ...headers, origin: 'https://example.test' }
  })).status()).toBe(403);
});
