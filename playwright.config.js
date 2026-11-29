const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests/e2e',

  timeout: 30000,
  retries: 0,
  workers: 1,

  reporter: [
    ['list'],
    ['junit', { outputFile: 'junit.xml' }],
    ['html', { open: 'never' }]
  ],

  use: {
    browserName: 'chromium',
    channel: 'msedge',
    headless: true,

    screenshot: 'on',
    trace: 'on',
    video: 'off'
  }
});