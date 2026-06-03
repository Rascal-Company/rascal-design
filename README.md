# @rascal/theme

Single source of truth for Rascal design tokens (colors, radius, fonts, base
layers) shared by **rascal-crm** (Next.js) and **rascal-ai** (Vite). Tailwind v4.

## Usage

After `@import "tailwindcss";` in the app's main CSS:

```css
@import "tailwindcss";
@import "@rascal/theme/theme.css";
```

## Consuming across separate repos

These apps live in separate git repos, so the package is shared via a **git
dependency** (no private registry needed). In each app's `package.json`:

```json
{
  "dependencies": {
    "@rascal/theme": "github:<org>/rascal-design#v0.1.0"
  }
}
```

Bump the tag here when tokens change, then `npm install` / `pnpm install` in the
consuming app to pull the update.

> During local development before the repo is published you can use a relative
> file dependency instead: `"@rascal/theme": "file:../rascal-design"`.

## Rules

- Change a token **once** here. Never fork values per app.
- `:root` = light mode, `.dark` = dark mode. Both apps use the same `.dark` class.
- Primary brand color is the Rascal orange (`oklch(0.676 0.155 48.5)`).
