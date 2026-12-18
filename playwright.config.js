const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tes',
  timeout: 20000,
  retries: 1,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: 'https://www.tomoro-coffee.id',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'Desktop Chrome', use: {...devices['Desktop Chrome'] } },
    { name: 'Mobile Chrome', use: {...devices['Galaxy S23'] } },
  ],
});

