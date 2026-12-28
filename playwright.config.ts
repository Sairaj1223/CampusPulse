import { defineConfig } from '@playwright/test'

// Set PLAYWRIGHT_CHANNEL=chrome to use the Chrome that is already installed.
export default defineConfig({
  testDir: 'e2e',
  workers: 1,
  timeout: 60_000,
  retries: 0,
  reporter: [['list']],
  use: { contextOptions: { reducedMotion: 'reduce' }, launchOptions: { args: ['--enable-unsafe-swiftshader'] }, baseURL: 'http://localhost:4100', channel: process.env.PLAYWRIGHT_CHANNEL, viewport: { width: 360, height: 780 }, locale: 'en-IN', screenshot: 'only-on-failure', trace: 'retain-on-failure' },
  webServer: { command: 'npx tsx e2e/server.ts', url: 'http://localhost:4100/login', reuseExistingServer: false, stdout: 'pipe' },
})
