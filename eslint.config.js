import { defineConfig } from 'eslint/config';
import svelte from 'eslint-plugin-svelte';
import tseslint from 'typescript-eslint';

export default defineConfig(
  {
    ignores: [
      '.svelte-kit/**',
      '.wrangler/**',
      'worker-configuration.d.ts',
      'test-results/**',
      'playwright-report/**',
      'artifacts/**'
    ]
  },
  tseslint.configs.recommended,
  svelte.configs.recommended,
  {
    files: ['**/*.svelte'],
    languageOptions: { parserOptions: { parser: tseslint.parser } }
  }
);
