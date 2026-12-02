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
      // Keep the props a designer would actually change; hide the DOM, ARIA and event plumbing.
      propFilter: (prop) => {
        if (/^(aria-|data-)/.test(prop.name)) return false
        const file = prop.parent?.fileName ?? ""
        if (/@types\/react\//.test(file)) return ["className", "id", "dir", "lang", "title", "hidden"].includes(prop.name)
        if (/@react-types\/shared\/src\/(dom|events)\.d\.ts/.test(file)) return ["onPress", "id"].includes(prop.name)
        if (/react-aria-components\/dist\/types\/src\/utils\.d\.ts/.test(file)) return prop.name === "children"
        if (/react-aria\/dist\/types\/src\/link\//.test(file)) return false
        return true
      },
    },
  },
  staticDirs: ["../../docs/public"],
}

export default config
