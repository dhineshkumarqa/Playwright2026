// @ts-check
import { defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  retries : 1,

  timeout: 40*1000,
  expect: 
  {
    timeout: 5000
  },
 
  reporter: [
    ['list'],
    ['allure-playwright']
],
 
 projects  : [
  {
    name: "safari",
      use: {

    browserName: 'webkit',
    headless: false,
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    screenshot: 'on',
    trace: 'on',
    ...devices['iPhone 17 Pro Max']
  },
},
{
  
   name: 'chrome',
    use: {

    browserName: 'chromium',
    headless: false,
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    screenshot: 'on',
    trace: 'on',
    //viewport: {width:720,height:720},
    ignoreHTTPSErrors: true,
    permissions:['geolocation'],
    video: 'retain-on-failure'
  },
  },
 ]


});

