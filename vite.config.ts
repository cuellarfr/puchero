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
    // "storybook-modes" runs them once more in high contrast mode and with less
    // motion, two settings of the reader's computer. See .storybook/modes.ts.
    projects: (
      [
        { name: "storybook", theme: "light" },
        { name: "storybook-dark", theme: "dark" },
        { name: "storybook-modes", theme: "dark", modes: true },
      ] as { name: string; theme: string; modes?: boolean }[]
    ).map(({ name, theme, modes }) => ({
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
        name,
        browser: {
          enabled: true,
          headless: true,
          // A desktop-sized window. Vitest's default is phone-sized, where the
          // sidebar turns into a sheet.
          viewport: { width: 1280, height: 800 },
          provider: playwright(
            modes
              ? {
                  contextOptions: {
                    forcedColors: "active",
                    reducedMotion: "reduce",
                  },
                }
              : {}
          ),
          instances: [{ browser: "chromium" as const }],
        },
      },
    })),
  },
})
