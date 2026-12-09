// @ts-check
import { defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',

  timeout: 40*1000,
  expect: 
  {
    timeout: 5000
  },
 
  reporter: [
    ['list'],
    ['allure-playwright']
],
 
  use: {

    browserName: 'chromium',
    headless: false,
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    screenshot: 'on',
    trace: 'on',
  },


});

