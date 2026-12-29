import { defineConfig } from '@playwright/test';
const baseURL = 'http://127.0.0.1:19473';
export default defineConfig({
  testDir: './qa', workers: 1, reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL, reducedMotion: 'reduce', browserName: 'chromium' },
  webServer: { command: 'npm run preview -- --host 127.0.0.1 --port 19473', url: baseURL + '/mesa/' }
});
