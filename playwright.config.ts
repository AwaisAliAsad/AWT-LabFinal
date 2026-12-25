import { defineConfig } from "@playwright/test";

// Own ports, so the test never touches a running dev server. Uses the installed Google Chrome.
const API = "http://localhost:4100";
const WEB = "http://localhost:3100";

export default defineConfig({
  testDir: "e2e",
  reporter: "list",
  use: { baseURL: WEB, channel: "chrome" },
  webServer: [
    { command: "node mock-api/server.js", url: `${API}/api/v1/resources`, env: { PORT: "4100" } },
    {
      command: "npm run build && npm run start -- -p 3100",
      url: `${WEB}/api/health`,
      timeout: 180_000,
      env: { API_BASE_URL: API, NEXTAUTH_URL: WEB, NEXTAUTH_SECRET: "e2e-only-secret" },
    },
  ],
});
