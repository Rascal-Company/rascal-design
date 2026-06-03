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

These apps live in separate git repos. This repo is **public**, so the package
is shared via the **public GitHub release tarball** — this resolves anonymously
over HTTPS in CI (GitHub Actions) and Vercel with no keys or registry auth. A
`git+ssh`/`github:` dependency does NOT work in CI (the runner has no SSH key).

In each app's `package.json`:

```json
{
  "dependencies": {
    "@rascal/theme": "https://github.com/Rascal-Company/rascal-design/archive/refs/tags/v0.1.0.tar.gz"
  }
}
```

To ship a token change:

1. Edit `theme.css`, commit.
2. Tag and push a new release: `git tag v0.2.0 && git push --tags`.
3. Bump the tarball URL's tag in each consuming app and run `npm install` /
   `pnpm install`.

> For local iteration before tagging, use a Vite alias to `../rascal-design`
> (see MIGRATION_PLAN.md) rather than a `file:` dependency.

## Rules

- Change a token **once** here. Never fork values per app.
- `:root` = light mode, `.dark` = dark mode. Both apps use the same `.dark` class.
- Primary brand color is the Rascal orange (`oklch(0.676 0.155 48.5)`).
