import type { StorybookConfig } from "@storybook/nextjs-vite"

const config: StorybookConfig = {
  stories: ["../stories/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: "@storybook/nextjs-vite",
  typescript: {
    // Builds the Controls table from each component's real props.
    reactDocgen: "react-docgen-typescript",
    reactDocgenTypescriptOptions: {
      // The components live in packages/ui, outside this app, so include them explicitly.
      include: ["../../packages/ui/components/**/*.tsx"],
      exclude: ["**/*.stories.tsx"],
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      // Show every prop of the component, including inherited React Aria props and event handlers.
      propFilter: () => true,
    },
  },
  staticDirs: ["../../docs/public"],
}

export default config
