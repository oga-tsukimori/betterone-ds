import { create } from "storybook/theming"

// Storybook's own UI, themed with the BetterOne tokens (packages/ui/styles/globals.css).
const brand = {
  brandTitle: "BetterOne Design System",
  brandUrl: "https://github.com/oga-tsukimori/betterone-ds",
  fontBase: '"Inter", ui-sans-serif, system-ui, sans-serif',
  fontCode: '"Geist Mono", ui-monospace, monospace',
  colorPrimary: "#2edca2",
  colorSecondary: "#2edca2",
  barSelectedColor: "#2edca2",
  appBorderRadius: 6,
  inputBorderRadius: 6,
}

export const light = create({
  base: "light",
  ...brand,
  brandImage: "/logo-full-light.png",
  appBg: "#f1f3f3",
  appContentBg: "#ffffff",
  appPreviewBg: "#ffffff",
  appBorderColor: "#e3e7e8",
  textColor: "#090b0c",
  textMutedColor: "#4b585b",
  barBg: "#ffffff",
  barTextColor: "#4b585b",
  barHoverColor: "#090b0c",
  inputBg: "#ffffff",
  inputBorder: "#d0d6d8",
  inputTextColor: "#090b0c",
})

export const dark = create({
  base: "dark",
  ...brand,
  brandImage: "/logo-full-dark.png",
  colorPrimary: "#45eaa5",
  colorSecondary: "#45eaa5",
  barSelectedColor: "#45eaa5",
  appBg: "#090b0c",
  appContentBg: "#161b1d",
  appPreviewBg: "#161b1d",
  appBorderColor: "#22292b",
  textColor: "#f1f3f3",
  textMutedColor: "#9ca8ab",
  barBg: "#161b1d",
  barTextColor: "#9ca8ab",
  barHoverColor: "#f1f3f3",
  inputBg: "#090b0c",
  inputBorder: "#394447",
  inputTextColor: "#f1f3f3",
})
