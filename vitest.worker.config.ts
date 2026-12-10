import { cloudflareTest, readD1Migrations } from '@cloudflare/vitest-plugin';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [
    cloudflareTest(async () => ({
      remoteBindings: false,
      miniflare: {
        compatibilityDate: '2026-12-08',
        compatibilityFlags: ['nodejs_compat'],
        d1Databases: ['DB'],
        bindings: { TEST_MIGRATIONS: await readD1Migrations('migrations') }
      }
    }))
  ],
  test: { include: ['tests/integration/**/*.test.ts'] }
});
