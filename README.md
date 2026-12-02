# betterone-ds

Design system for betterone products, as one monorepo.

## Repo layout

```
packages/ui        components, tokens, shadcn registry (source of truth)
packages/cli       betterone-ds CLI
apps/docs          docs site (Next.js)      -> ds.<your-domain>
apps/storybook     Storybook                -> storybook.<your-domain>
apps/<product>     store-cms, inventory, pos, pos-inventory (add as each product moves in)
```

Use Node 22 (`nvm use`), then `npm install` at the root.

```bash
npm run dev               # docs site on :3000
npm run storybook         # Storybook on :6006
npm run build-storybook   # static build in apps/storybook/storybook-static
npm run registry:build    # regenerate packages/ui/public/r
npm run typecheck
```

## Deploying on Vercel

Create one Vercel project per app from this repo, each with its own Root Directory and domain:

| Project | Root Directory | Build command | Output | Domain |
| --- | --- | --- | --- | --- |
| docs | `apps/docs` | default (`next build`) | default | `ds.<your-domain>` |
| storybook | `apps/storybook` | `npm run build` | `storybook-static` | `storybook.<your-domain>` |
| each product | `apps/<product>` | default | default | its own subdomain |

Leave "Include source files outside of the Root Directory" on, because every app imports `packages/ui`. Set Node to 22.x. Add the domain under Project, Settings, Domains, then create the CNAME record Vercel shows at your DNS provider.

## Adding a product

Create `apps/<product>` as a Next.js app, add `"@betterone/ui": "*"` to its dependencies, copy the `paths` block and `next.config.ts` from `apps/docs`, and import `packages/ui/styles/globals.css` from its own `globals.css`. Edit a component once in `packages/ui` and every app and Storybook picks it up.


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
