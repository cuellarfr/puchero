import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import addonThemes from '@storybook/addon-themes'

// The project's own CSS: Tailwind, shadcn's theme variables and the Inter font.
import '../src/index.css'

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // 'error' makes any accessibility violation fail the story's test,
    // in Storybook and in `npx vitest run --project=storybook`.
    a11y: {
      test: 'error',
    },
  },
})
