import { defineConfig, devices } from '@playwright/test';

// O monitor roda contra o /lab no ar. A caça aos bugs passa o endereço pelo BASE_URL.
const LAB = process.env.LAB_URL ?? 'https://tsvini.github.io/flowdesk/lab/';

export default defineConfig({
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  failOnFlakyTests: !!process.env.CI, // teste que só passa na segunda tentativa conta como falha
  reporter: process.env.CI ? [['blob'], ['line']] : [['html', { open: 'never' }], ['line']],
  use: {
    baseURL: LAB,
    testIdAttribute: 'data-test',
    timezoneId: 'America/Sao_Paulo',
    locale: 'pt-BR',
    trace: 'retain-on-failure',
  },
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.02, animations: 'disabled' } },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
