/// <reference types="vitest/config" />
import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin"
import { playwright } from "@vitest/browser-playwright"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
    },
  },
  test: {
    // Every story runs as a test twice: once per theme, with the
    // accessibility checks. "storybook" is light, "storybook-dark" is dark.
    projects: (["light", "dark"] as const).map((theme) => ({
      extends: true,
      // Find what every story imports before the tests start. Without this, Vite
      // finds new packages halfway through, reloads, and tests fail at random.
      optimizeDeps: {
        // Look again on every run, or a new story's packages are missed.
        force: true,
        entries: [
          resolve(import.meta.dirname, "src/**/*.stories.tsx"),
          resolve(import.meta.dirname, ".storybook/preview.tsx"),
        ],
      },
      plugins: [
        // See https://storybook.js.org/docs/writing-tests/integrations/vitest-addon
        storybookTest({
          configDir: resolve(import.meta.dirname, ".storybook"),
          initialGlobals: { theme },
        }),
      ],
      test: {
        name: theme === "light" ? "storybook" : "storybook-dark",
        browser: {
          enabled: true,
          headless: true,
          // A desktop-sized window. Vitest's default is phone-sized, where the
          // sidebar turns into a sheet.
          viewport: { width: 1280, height: 800 },
          provider: playwright({}),
          instances: [{ browser: "chromium" as const }],
        },
      },
    })),
  },
})
