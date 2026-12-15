import fs from "fs"
import { defineConfig, devices } from "@playwright/test"

// In a git worktree, scripts/dev-ports.sh saves this worktree's port offset.
const getPort = () => {
  if (process.env.PORT) {
    return Number(process.env.PORT)
  }

  try {
    const offset = Number(fs.readFileSync("tmp/dev-port-offset", "utf8"))
    return 4000 + (offset || 0)
  } catch {
    return 4000
  }
}

const PORT = getPort()

export default defineConfig({
  testDir: "./playwright/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 5 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || `http://localhost:${PORT}`,
    trace: "on-first-retry",
    extraHTTPHeaders: {
      "PLAYWRIGHT-ID": process.env.PLAYWRIGHT_ID || "",
    },
  },

  expect: {
    timeout: 10000, // 10 seconds for assertions
  },

  // Start local dev server before running tests (skip when using external base URL)
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: "scripts/start.sh",
        port: PORT,
        env: { PORT: String(PORT) },
        reuseExistingServer: !process.env.CI,
        timeout: 120000, // 2 minutes to start the server
      },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
})
