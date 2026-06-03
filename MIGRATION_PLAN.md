# Rascal-ai → rascal-crm tyylien yhtenäistäminen — suunnitelma

Tavoite: rascal-ai näyttää samalta kuin rascal-crm, ja molemmat käyttävät
yhteistä design-systeemiä (`@rascal/theme`) yli erillisten repojen.

## Lähtötilanne

| | rascal-crm (tavoite) | rascal-ai (muutetaan) |
|---|---|---|
| Framework | Next.js (App Router), TSX | Vite + React, JSX |
| Tailwind | v4, `@theme inline` | v4.1.18, `@theme` |
| Komponentit | shadcn/ui (new-york, 21 kpl) | custom (334 jsx-komponenttia) |
| Tokenit | `--primary` ym. OKLch | `--brand-primary`, `--color-*` hex |
| Fontti | Geist | Inter |
| Dark mode | täysi (`.dark` + next-themes) | ei oikeaa |
| CSS | siisti globals.css | index.css + 25 724 rivin main.css |

Mittauksia: `--brand-primary` käytössä suoraan vain 2 tiedostossa (matala riski);
Tailwind-luokat `bg-primary-500` ym. 31 tiedostossa (tulevat main.css:n `@theme`-blokista).

## Jaettu paketti (`@rascal/theme`)

Sijainti: `/Users/slemppa/Code/rascal/rascal-design/`
- `theme.css` — CRM:n tokenit (single source of truth), framework-riippumaton
- Jakelu repojen yli: **git-dependency** (`github:<org>/rascal-design#vX`) tai
  paikallisesti `file:../rascal-design` kehityksen ajan
- shadcn-komponentit jaetaan myöhemmin **shadcn custom registrynä**

## Vaiheet

### Phase 0 — Perusta ✅ (tehty)
- [x] `@rascal/theme`-paketti: `theme.css`, `package.json`, `README.md`
- [x] Tämä suunnitelma

### Phase 1 — rascal-ai: tokenit + Geist (additiivinen, ei rikkomista)
- [ ] Lisää `@import "@rascal/theme/theme.css";` main.css:ään (heti tailwind-importin jälkeen)
- [ ] Vaihda Inter → Geist (index.html + index.css font-family)
- [ ] Säilytä rascal-ai:n nykyinen `@theme`-blokki ja legacy-tokenit toistaiseksi
      → vanhat `bg-primary-500`-luokat ja 25k CSS toimivat edelleen
- [ ] Visuaalinen savutesti dev-serverillä
- **Riski: matala.** Uudet tokenit (`--primary`, `bg-background`) tulevat saataville,
  mitään ei poisteta.

### Phase 2 — rascal-crm käyttää jaettua pakettia (single source of truth)
- [ ] Asenna `@rascal/theme` rascal-crm:ään
- [ ] Korvaa globals.css:n inline-tokenit `@import "@rascal/theme/theme.css";`
- [ ] CRM:n pitää näyttää identtiseltä (sama lähde) — regressiotesti

### Phase 3 — rascal-ai: shadcn/ui käyttöön
- [ ] `components.json` (style new-york, baseColor neutral, **tsx:false** koska JSX,
      css: src/styles/main.css)
- [ ] Lisää `cn()` (clsx + tailwind-merge), `class-variance-authority`
- [ ] shadcn custom registry jaettuja komponentteja varten
- [ ] Asenna ydinkomponentit: button, card, input, dialog, tabs, select, …

### Phase 4 — Komponenttien korvaus (asteittain)
- [ ] Korvaa custom Button → shadcn Button (variantit mappaus)
- [ ] Korvaa custom Modal → shadcn Dialog
- [ ] Korvaa Tab/Slider/Input/Select → shadcn-vastineet
- [ ] Päivitä 31 tiedostoa joissa legacy primary/gray-luokat → uudet token-luokat
- Tehdään komponentti kerrallaan, ei big-bang.

### Phase 5 — main.css siivous (raskain)
- [ ] Poista legacy `@theme`-blokki kun luokat on migratoitu
- [ ] Poista redundantit komponentti-overridet jotka shadcn korvaa
- [ ] Dark mode -tuki (`.dark` toggle + next-themes-vastine Vitelle, esim. paikallinen ThemeProvider)
- [ ] Pilko main.css moduuleihin / poista kuollut CSS

## Avoimet päätökset
- Jaetun paketin hosting: git-dependency-repo (mikä org/tili?) vai file:-linkki aluksi?
- Geist-lataus Vitessä: `@fontsource/geist-sans` (npm) vs Google Fonts `<link>`
- Dark moden laajuus rascal-ai:ssa (Phase 5)
