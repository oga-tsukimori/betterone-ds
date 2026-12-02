import type { StorybookConfig } from "@storybook/nextjs-vite"
import { dirname } from "node:path"
import { fileURLToPath } from "node:url"

const config: StorybookConfig = {
  stories: ["../stories/**/*.stories.@(ts|tsx)"],
  addons: [getAbsolutePath("@storybook/addon-a11y"), getAbsolutePath("@storybook/addon-docs")],
  framework: getAbsolutePath("@storybook/nextjs-vite"),
  features: {
    // Storybook 11 reads component props from a dev server by default, which a static build
    // (the Vercel deploy) does not have. Use the build-time docgen so Controls work there too.
    docgenServer: false,
  },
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
  storySorts: [{ order: ["Pages", "Foundations", "Forms & Inputs", "Display & Data", "Navigation", "Overlay & Feedback", "Chat", "Layout"] }],
}

export default config

;/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that are set up within a monorepo.
 */
function getAbsolutePath(value: string): any {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
