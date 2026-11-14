import { defineConfig } from "@playwright/test"
import path from "path"
import { fileURLToPath } from "url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..")

export default defineConfig({
  testDir: "./tests",
  timeout: 10000,
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL: "http://localhost:5173",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],
  webServer: [
    {
      command: "npm run start:test",
      cwd: path.join(repoRoot, "part4/bloglist"),
      url: "http://localhost:3003/api/blogs",
      reuseExistingServer: true,
      timeout: 30000,
    },
    {
      command: "npm run dev",
      cwd: path.join(repoRoot, "part5/bloglist-frontend"),
      url: "http://localhost:5173",
      reuseExistingServer: true,
      timeout: 60000,
    },
  ],
})
