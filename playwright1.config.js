// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  reporter: 'html',
  retries: 2,
  use:
  {
    headless:false,
    screenshot:'on-first-failure',
    video:'retain-on-failure',
    trace:'retain-on-failure',
    ignoreHTTPSErrors:true,
    fullyParallel:true,
    permissions:['geolocation','camera','microphone','notification','clipboard-read','clipboard-write']
    //geolocation:{latitude:9.934,longitude:8.234}
    //baseURL:'https://www.saucedemo.com/'
  },

  projects:[
{
  name:'chromiumProject',
  use: {
    headless : false,
    browserName:'chromium',
    viewport:{height:500,width:400}
 }
},

{
name:'FireFoxProject',
  use: {
    headless : false,
    browserName:'firefox',
    ...devices['iPhone 13']
 }
},

{
name:'WebkitProject',
  use: {
    headless : true,
    browserName:'webkit'
 }
}

  ]

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

