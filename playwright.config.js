const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests/e2e',

  timeout: 30000,
  retries: 0,
  workers: 1,

  reporter: [
    ['list'],
    ['junit', { outputFile: 'junit.xml' }]
  ],

  use: {
    browserName: 'chromium',
    channel: 'msedge',
    headless: true,
    video: 'off',
    screenshot: 'off',
    trace: 'off'
  }
});