# betterone-ds

Design system for betterone products.


## Tokens

Add the tokens before any component. Components rely on them for colors, control sizes and z-index.

```bash
npx betterone-ds add tokens
```

For Burmese, set `lang="my"` and load Noto Sans Myanmar with the CSS variable `--font-noto-myanmar`:

```tsx
const fontMyanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-myanmar",
  preload: false,
})
```

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button";
```
