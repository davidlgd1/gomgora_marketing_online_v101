import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['.astro/', 'dist/', 'coverage/', 'playwright-report/', 'test-results/']),
  js.configs.recommended,
  {
    files: ['**/*.{ts,mts,cts,astro}'],
    extends: [tseslint.configs.recommended],
  },
  // Astro analiza la plantilla, el bloque inicial de TypeScript y los scripts del navegador.
  astro.configs.recommended,
  {
    files: ['*.config.{js,mjs,cjs}', 'qa/**/*.js'],
    languageOptions: { globals: globals.node },
  },
  {
    // Las pruebas de Playwright también ejecutan código en el navegador con page.evaluate.
    files: ['qa/**/*.js', 'public/**/*.js'],
    languageOptions: { globals: globals.browser },
  },
  {
    rules: {
      'no-console': ['error', { allow: ['warn', 'error'] }],
    },
  },
);
