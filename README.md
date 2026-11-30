# @rascal/theme: Rascalin tyylikirjasto

Yksi tyylikirjasto kaikille Rascalin fronteille: rascal-ai, rascal-crm, rascal-pages, rascal-admin ja rascal-id.

Sovellukset näyttävät samalta. Pinnat, teksti, pyöristykset, syvyys, tilavärit ja komponentit ovat yhteisiä. Ainoa ero on **korostusväri (aksentti)**:

| Sovellus | Aksentti |
|---|---|
| rascal-ai, rascal-pages, rascal-admin, rascal-id | oranssi (oletus) |
| rascal-crm | sininen (`<html data-accent="blue">`) |

## Sisältö

| Vienti | Mitä |
|---|---|
| `@rascal/theme/theme.css` | Tokenit (Tailwind v4): värit rooleina, tekstiasteikko, pyöristys, syvyys, liike. Vaalea ja tumma tila, kaksi aksenttia. |
| `@rascal/theme/ui` | Komponentit: Button, Card, ActionCard, PageHeader, StatTile, BigNumber, TrendLabel, Chip, ListRow, SelectableTile, SegmentedControl, StatusLine, EmptyState, Notice, LineChart/BarChart/PaceChart sekä Radix-pohjaiset Dialog, AlertDialog, DropdownMenu, Popover, Tooltip, Select, Checkbox, Switch, Input, Textarea, Label, Separator, Skeleton, Badge. Lisäksi `cn()`. |
| `@rascal/theme/ui/undo-toast` | `showUndoToast` (vaatii `sonner`in sovelluksessa). |
| `npx rascal-design-check` | Vahti: laskee rikkomukset (hex, Tailwind-sävyt, text-[Npx], raa'at `<button>`it, inline-tyylit, liukuvärit, lasi) ja vertaa repon lähtötasoon. Luvut saavat vain laskea. |
| `npx rascal-design-codemod` | Mekaaninen siirto: `colors` (sävyt rooleiksi, `--accent blue` CRM:lle) ja `text` (text-[Npx] asteikkoon). |

## Käyttöönotto

```bash
npm i "@rascal/theme@https://github.com/Rascal-Company/rascal-design/archive/refs/tags/v0.3.0.tar.gz"
```

Sovelluksen pää-CSS:

```css
@import "tailwindcss";
@import "@rascal/theme/theme.css";
```

`theme.css` lisää pakettikomponenttien luokat Tailwindin skannaukseen itse (`@source "./dist"`), joten omaa `@source`-riviä ei tarvita.

Fontit: Geist ja Geist Mono muuttujina `--font-geist-sans` ja `--font-geist-mono`. Vite: `@fontsource-variable/geist`, Next.js: `geist/font`.

Aksentti (vain CRM):

```tsx
<html lang="fi" data-accent="blue">
```

Linkit: ListRow ja SelectableTile käyttävät sovelluksen reititinlinkkiä, kun se annetaan kerran juuressa:

```tsx
import { RascalLinkProvider } from "@rascal/theme/ui";

// Next.js
import NextLink from "next/link";
<RascalLinkProvider component={NextLink}>{children}</RascalLinkProvider>;

// react-router
const RouterLink = React.forwardRef<HTMLAnchorElement, RascalLinkProps>(
  ({ href, ...p }, ref) => <Link ref={ref} to={href} {...p} />,
);
```

Vahti CI:hin tai pre-commitiin:

```bash
npx rascal-design-check --update   # kerran: lähtötaso design-system-baseline.json
npx rascal-design-check            # kaatuu, jos rikkomuksia tuli lisää
```

## Säännöt (Suunta D)

- Väri on aina rooli: `bg-card`, `bg-muted`, `text-foreground`, `text-muted-foreground`, `border-border`, `text-{primary|success|warning|destructive|info}-strong` ja `bg-…-subtle`. Ei hex-arvoja eikä Tailwindin sävyjä.
- Tekstikoko tulee asteikosta: `text-caption` 11, `text-body-sm` 13, `text-body` 15, `text-title-sm` 17, `text-title` 20, `text-headline` 28, `text-display` 40.
- Luvut: `numeric`-luokka tai BigNumber.
- Pyöristys: `rounded-field` (kentät ja painikkeet), `rounded-card` (kortit), `rounded-full` (sirut ja välilehdet).
- Kortit ovat litteitä (`shadow-flat` tai pelkkä reuna). `shadow-raised` popovereille ja hoverille, `shadow-overlay` modaaleille.
- Ei liukuvärejä, lasipintoja eikä emojeja. Ikonit tulevat lucide-reactista.
- Yksi korostettu (primary) toiminto per näkymä. Korostusvärin päällä teksti on `text-primary-foreground`, ei `text-white`.
- Sivu alkaa PageHeaderilla, jonka otsikko on tilannetta kuvaava lause.
- Trendi on aina TrendLabel: nuoli ja sana, ei pelkkä väri.

## Muutoksen julkaisu

1. Muuta `theme.css` tai `src/`.
2. `npm run check` (typecheck, testit, build). `dist/` commitoidaan, koska sovellukset asentavat paketin GitHubin tarballista.
3. Nosta `package.json`:n versio, commitoi, tagaa ja pushaa: `git tag v0.3.1 && git push --tags`.
4. Nosta tarballin tagi jokaisessa sovelluksessa.

Kontrasti: `tests/contrast.spec.ts` tarkistaa jokaisen tekstiroolin 4,5:1 kaikissa neljässä tilassa (oranssi tai sininen, vaalea tai tumma). Uusi aksentti lisätään `theme.css`:ään ja testin `MODES`-listaan.
