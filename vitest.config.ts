import { defineConfig } from "vitest/config";

// Kept separate from vite.config.ts so tests don't load the React Router plugin.
// Tests cover data and pure logic only, so the default Node environment is enough.
export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
  },
});
