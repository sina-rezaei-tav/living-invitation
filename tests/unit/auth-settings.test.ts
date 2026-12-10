import { describe, expect, it } from 'vitest';
import { readAuthSettings } from '../../src/lib/server/auth-settings';

const secret = 'fixture-only-credentials-for-unit-tests';

describe('readAuthSettings', () => {
  it('accepts a configured HTTPS origin', () => {
    expect(readAuthSettings({ BETTER_AUTH_URL: 'https://example.test/', BETTER_AUTH_SECRET: secret }))
      .toEqual({ baseURL: 'https://example.test', secret });
  });

  it('accepts HTTP on loopback', () => {
    expect(readAuthSettings({ BETTER_AUTH_URL: 'http://127.0.0.1:8787', BETTER_AUTH_SECRET: secret }))
      .toEqual({ baseURL: 'http://127.0.0.1:8787', secret });
  });

  it.each(['http://example.test', 'https://example.test/auth', 'https://example.test/?x=1', 'https://example.test/#x', 'https://a@example.test'])('rejects %s', (url) => {
    expect(readAuthSettings({ BETTER_AUTH_URL: url, BETTER_AUTH_SECRET: secret })).toBeNull();
  });

  it('rejects missing settings or a short secret', () => {
    expect(readAuthSettings({})).toBeNull();
    expect(readAuthSettings({ BETTER_AUTH_URL: 'https://example.test', BETTER_AUTH_SECRET: 'short' })).toBeNull();
  });
});
