import { defineConfig, devices } from "@playwright/test";

// Override with PW_PORT when 3100 is taken (e.g. several checkouts at once).
const PORT = Number(process.env.PW_PORT) || 3100;
const baseURL = `http://127.0.0.1:${PORT}`;

// Tests always run against a production build. In CI the build step runs
// first, so only `next start` is needed; locally we build before serving.
const serveProduction = `npm run start -- --port ${PORT} --hostname 127.0.0.1`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        // Optional: set PW_CHROMIUM_CHANNEL=chrome to use an installed Google
        // Chrome when Playwright's own Chromium can't be downloaded.
        channel: process.env.PW_CHROMIUM_CHANNEL || undefined,
      },
    },
  ],
  webServer: {
    command: process.env.CI
      ? serveProduction
      : `npm run build && ${serveProduction}`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 300_000,
  },
});
