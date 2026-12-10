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
| `@rascal/theme/ui` | Komponentit: Button, Card, ActionCard, PageContainer, PageHeader, StatTile, BigNumber, TrendLabel, Chip, ListRow, SelectableTile, SegmentedControl, StatusLine, EmptyState, Notice, LineChart/BarChart/PaceChart sekä Radix-pohjaiset Dialog, AlertDialog, DropdownMenu, Popover, Tooltip, Select, Checkbox, Switch, Input, Textarea, Label, Separator, Skeleton, Badge. Lisäksi `cn()`. |
| `@rascal/theme/ui` (sovelluksen runko) | `SidebarProvider`, `Sidebar`, `SidebarHeader`/`Content`/`Footer`, `SidebarSection`, `SidebarItem`, `SidebarBrand`, `SidebarCollapseButton`, `isActivePath`, `bestActiveHref`; `AccountMenu` + `AccountAvatar` (tili, brändit, tuotteen vaihto); `NotificationBell`. |
| `@rascal/theme/ui` (listat ja paneelit) | `Tabs`/`TabsList`/`TabsTrigger`/`TabsContent` ja reittivälilehdet `NavTabs`; `Table`-osat ja `DataTable` (TanStack: lajittelu, sivutus, valinta, selain- tai palvelintila); `Pagination`; `SearchInput`; `Sheet` (`side="bottom"` mobiilin alapaneeli, `"right"` sivupaneeli). |
| `@rascal/theme/ui/toast` | `Toaster` (kerran juuressa), `toast`, `showToast(message, type)`, `showUndoToast`. Vaatii `sonner`in. |
| `@rascal/theme/ui/command` | `CommandPalette` (⌘K), `useCommandPaletteShortcut`, `openCommandPalette()` ja `Command*`-osat valitsimiin. |
| `@rascal/theme/ui/markdown` | `Markdown` (react-markdown + GFM, ei raakaa HTML:ää, `nofollow`, `shiftHeadings`, `linkTone`). Palvelinturvallinen: ei "use client" -banneria. |
| `@rascal/theme/ui/undo-toast` | `showUndoToast` (vaatii `sonner`in sovelluksessa). |
| `npx rascal-design-check` | Vahti: laskee rikkomukset (hex, Tailwind-sävyt, text-[Npx], raa'at `<button>`it, inline-tyylit, liukuvärit, lasi) ja vertaa repon lähtötasoon. Luvut saavat vain laskea. |
| `npx rascal-design-codemod` | Mekaaninen siirto: `colors` (sävyt rooleiksi, `--accent blue` CRM:lle) ja `text` (text-[Npx] asteikkoon). |

## Käyttöönotto

```bash
npm i "@rascal/theme@https://github.com/Rascal-Company/rascal-design/archive/refs/tags/v0.5.0.tar.gz"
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
- Sivun sisältö on PageContainerissa: keskellä ja enintään sivun leveyden levyinen, ei koko ikkunan levyinen (ks. Sivun leveys).
- Trendi on aina TrendLabel: nuoli ja sana, ei pelkkä väri.

## Sivun leveys (v0.5.0)

Leveällä näytöllä sisältö pysyy keskellä. `PageContainer` antaa leveyden ja keskityksen, `width` valitsee portaan. Samat leveydet ovat luokkina `max-w-page-*` (tokenit `--container-page-*` theme.css:ssä). Portaat on otettu Rascal AI:n (beta) ja CRM:n sivuista joulukuussa 2026:

| `width` | Luokka | Leveys | Käyttö nyt |
|---|---|---|---|
| `narrow` | `max-w-page-narrow` | 768 px | lomakkeet ja luettava teksti (Rascal AI: raportit, käyttöönotto) |
| `compact` | `max-w-page-compact` | 1152 px | tavallinen sivu Rascal AI:ssa (tilit, mainonta, SEO); CRM:n soittokeskus, massapuhelut ja sekvenssit (nyt 1080) |
| `default` | `max-w-page` | 1280 px | CRM:n sivut ja yleisnäkymä, Rascal AI:n analytiikka |
| `wide` | `max-w-page-wide` | 1440 px | Rascal AI:n dashboard |
| `full` | `max-w-page-full` | 1700 px | sisällön työtilat (julkaisut, blogi, brändi, sähköpostimarkkinointi; nyt 1600–1760) |

```tsx
<PageContainer>
  <PageHeader label="Asiakkaat" title="6 yritystä ja 10 kontaktia." />
</PageContainer>
```

Sivun reunus (padding) tulee sovelluksen kehyksestä, ei PageContainerista. Sivu, joka ulottuu tarkoituksella reunasta reunaan (esim. CRM:n yleisnäkymän työpöytä), rajaa itsensä itse.

## Mitä sovellus ei enää tee itse (v0.4.0)

Nämä tulevat kirjastosta. Sovellus antaa vain datan, oikeudet, reitit ja tekstit:

| Tarve | Komponentti | Sovellukseen jää |
|---|---|---|
| Sivupalkki ja navigaatiorivit | `SidebarProvider` + `Sidebar` + `SidebarItem` | rivien määrittely, oikeudet ja feature-portit, laskurien luvut, aktiivinen polku |
| Tilivalikko ja tuotteen vaihto | `AccountMenu` | `fetchProfile`/`fetchProducts` (`@rascal/auth`), brändin vaihto, uloskirjautuminen |
| Ilmoituskello | `NotificationBell` | ilmoitusten haku, realtime, luetuksi merkintä |
| Ilmoitukset | `Toaster` + `toast` | – |
| Välilehdet | `Tabs` tai `NavTabs` (reitit) | – |
| Taulukko | `DataTable` tai `Table` | sarakkeet, palvelinhaku, CSV-vienti |
| Alapaneeli ja sivupaneeli | `Sheet` | sisältö |
| Komentopaletti | `CommandPalette` | ryhmät ja haku |
| Sivutus ja hakukenttä | `Pagination`, `SearchInput` | – |
| Markdown | `Markdown` | – |

Välilehtien ulkoasu on yksi: pilleririvi. Valinta saman datan näkymistä (Kuukausi / Vuosi) on edelleen SegmentedControl.

## Muutoksen julkaisu

1. Muuta `theme.css` tai `src/`.
2. `npm run check` (typecheck, testit, build). `dist/` commitoidaan, koska sovellukset asentavat paketin GitHubin tarballista.
3. Nosta `package.json`:n versio, commitoi, tagaa ja pushaa: `git tag v0.3.2 && git push --tags`.
4. Nosta tarballin tagi jokaisessa sovelluksessa.

Kontrasti: `tests/contrast.spec.ts` tarkistaa jokaisen tekstiroolin 4,5:1 kaikissa neljässä tilassa (oranssi tai sininen, vaalea tai tumma). Uusi aksentti lisätään `theme.css`:ään ja testin `MODES`-listaan.
