// @ts-check
const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  use: { headless: true, baseURL: 'http://localhost:5173' },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
});
