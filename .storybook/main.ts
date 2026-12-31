import { defineMain } from "@storybook/react-vite/node"

export default defineMain({
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  staticDirs: [
    // The icons and the web app manifest, for manager-head.html.
    "../public",
    // The file itself, so an AI tool can be given its address. Not at
    // /DESIGN.md, which would hide the one src/docs/files.tsx imports.
    { from: "../DESIGN.md", to: "/files/DESIGN.md" },
  ],
  addons: [
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-themes",
  ],
  framework: "@storybook/react-vite",
  // Sidebar order. Storybook 11 reads it here, not from preview.tsx.
  storySorts: [
    {
      order: [
        "Get started",
        ["Introduction", "Install", "DESIGN.md", "Changelog"],
        "Foundations",
        ["Brand", "Color", "Type", "Spacing and corners", "Icons"],
        "Components",
        "Templates",
        ["Dashboard", "Blog post", "Gallery", "Sign in", "Error pages"],
      ],
    },
  ],
})
