import { defineConfig } from '@playwright/test';



export default defineConfig({
  testDir: './tests/specs',
  timeout: 70 * 1000,
  expect: { timeout: 5000 },
  use: {
    headless: false,
    //viewport: { width: 1280, height: 720 },
    viewport: null,
    launchOptions:{
      
       args:[ '--start-maximized'],
     // slowMo: 500,
    },
    actionTimeout: 5 * 1000,
    baseURL: 'https://qaplayground.com'
  }
});
