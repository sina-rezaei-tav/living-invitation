import { randomBytes } from 'node:crypto';
import { defineConfig } from '@playwright/test';

const origin = 'http://127.0.0.1:8787';

export default defineConfig({
  testDir: './tests/e2e',
  outputDir: './artifacts/test-results',
  reporter: [['list'], ['html', { outputFolder: './artifacts/playwright-report', open: 'never' }]],
  use: {
    baseURL: origin,
    browserName: 'chromium',
    launchOptions: { chromiumSandbox: true },
    javaScriptEnabled: false,
    screenshot: 'only-on-failure',
    viewport: { width: 360, height: 800 }
  },
  webServer: {
    command: 'npm run preview:worker',
    url: origin,
    reuseExistingServer: false,
    env: {
      CLOUDFLARE_INCLUDE_PROCESS_ENV: 'true',
      BETTER_AUTH_URL: origin,
      BETTER_AUTH_SECRET: randomBytes(32).toString('base64url')
    }
  }
});
