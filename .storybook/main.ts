import { defineMain } from "@storybook/react-vite/node"

export default defineMain({
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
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
        "Introduction",
        "Foundations",
        ["Brand", "Color", "Type", "Spacing and corners", "Icons"],
        "Components",
        "Templates",
        ["Dashboard", "Blog post", "Gallery", "Sign in", "Error pages"],
      ],
    },
  ],
})
