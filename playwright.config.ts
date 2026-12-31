import { defineConfig } from '@playwright/test';

const editorial = process.env.GOMGORA_EDITORIAL === '1';
const port = editorial ? 4553 : 4551;
const baseURL = `http://127.0.0.1:${port}`;
export default defineConfig({
  testDir: './tests',
  timeout: 150_000,
  workers: 2,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL, reducedMotion: 'reduce', screenshot: 'only-on-failure' },
  webServer: { command: `npm run ${editorial ? 'dev' : 'preview'} -- --host 127.0.0.1 --port ${port}`, url: baseURL },
  projects: [
    ...[375, 1440].map(width => ({
      name: String(width),
      use: { viewport: { width, height: 900 }, isMobile: width === 375, hasTouch: width === 375 },
    })),
    // Mesa recorre sus propios anchos de 320, 390 y 1440 px.
    { name: 'mesa', testDir: './qa', use: { browserName: 'chromium' } },
  ],
});
