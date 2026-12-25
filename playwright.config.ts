import { defineConfig, devices } from "@playwright/test";

const PORT = 3101;

/** Runs against the production build: `pnpm run build` first. */
export default defineConfig({
  expect: { timeout: 8000 },
  fullyParallel: true,
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], channel: "chrome" },
    },
    { name: "phone", use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],
  testDir: "tests",
  use: { baseURL: `http://localhost:${PORT}` },
  webServer: {
    command: `pnpm run start --port ${PORT}`,
    reuseExistingServer: true,
    url: `http://localhost:${PORT}`,
  },
  workers: 4,
});
