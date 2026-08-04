# InnoPark — Selçuklu Devresi

A redesign concept for **InnoPark**, an innovation & technology park, built on the
geometric order of Anatolian Seljuk art. The *sekiz köşeli yıldız* — the eight-pointed
star constructed from two squares at 45° — is the source of every motif on the site:
the logo, the section ornaments, the monogram tiles, the girih field in the footer.

Built with React + Vite, CSS Modules and Framer Motion.

## Design principles

- **Four inks only** — deep navy `#0C1F36`, off-white paper `#F7F3EB`, Seljuk
  turquoise `#178F89`, subtle gold `#A8863F`. Flat color throughout: no gradients,
  no glassmorphism, no glow.
- **Large typography** — Fraunces (display serif) set at poster scale, Inter for body
  and small-caps labels.
- **Museum spacing** — section padding up to 190px; hairline rules instead of cards
  and shadows.
- **The storyboard** — every section opens with a numbered chapter marker
  (00 Prologue → 10 The Invitation), read like an exhibition sequence.
- **Motion** — Framer Motion throughout: scroll reveals, the hero star drawn stroke
  by stroke (`pathLength`), layout-animated company filtering, cross-faded stories,
  a staggered navigation overlay. All gated behind `prefers-reduced-motion`.

## Getting started

```bash
npm install
npm run dev       # start the dev server on http://localhost:5173
npm run build     # production build to /dist
npm run preview   # preview the production build
```

## Architecture

```
src/
├── assets/            # logo.svg, icon registry (icons.jsx), seljuk.jsx
│                      #   — SeljukStar & GirihField, the geometric system as code
├── components/
│   ├── common/        # Button, Logo, Reveal (Framer Motion), SectionHeader
│   ├── Navbar/        # 01 fixed paper bar, navy full-screen menu
│   ├── Hero/          # 00 the poster — star drawn stroke by stroke
│   ├── Statistics/    # 01 the record — count-up figures on navy
│   ├── AboutSection/  # 02 the campus — editorial spread
│   ├── EcosystemSection/  # 03 the ecosystem — hairline tessellation
│   ├── Services/          # 04 the programs — numbered index rows
│   ├── CompaniesSection/  # 05 the companies — layout-animated filter grid
│   ├── BrandsSection/     # 06 the marks — wordmark frieze with gold stars
│   ├── SuccessStories/    # 07 the stories — one quote at a time
│   ├── EventsSection/     # 08 the calendar — serif date numerals
│   ├── NewsSection/       # 09 the journal — typographic index
│   ├── CTASection/        # 10 the invitation — slow-turning star
│   └── Footer/            # colophon — monumental wordmark, girih base
├── data/              # all section content, separated from presentation
├── hooks/             # useInView, useCountUp, useScrollPosition, useBodyScrollLock
└── styles/            # the four inks, hairlines, museum spacing, type scale
```

Each component folder pairs a `.jsx` file with its `.module.css`, and every component
has a **default export**. Section content lives in `src/data/`, so copy changes never
touch component code.

## Ekran Görüntüleri

### Hakkımızda
![Hakkımızda](ekran-goruntuleri/Ekran%20g%C3%B6r%C3%BCnt%C3%BCs%C3%BC%202026-08-03%20141721.png)

### Ekibimiz
![Ekibimiz — öne çıkan kart](ekran-goruntuleri/Ekran%20g%C3%B6r%C3%BCnt%C3%BCs%C3%BC%202026-08-03%20141808.png)

### Ekibimiz
![Ekibimiz — ekip ızgarası](ekran-goruntuleri/Ekran%20g%C3%B6r%C3%BCnt%C3%BCs%C3%BC%202026-08-03%20141827.png)

### Ekosistem
![Ekosistem — bento kartı](ekran-goruntuleri/Ekran%20g%C3%B6r%C3%BCnt%C3%BCs%C3%BC%202026-08-03%20141852.png)

### Markalarımız
![Markalarımız](ekran-goruntuleri/Ekran%20g%C3%B6r%C3%BCnt%C3%BCs%C3%BC%202026-08-03%20141907.png)

### Firmalarımız
![Firmalarımız](ekran-goruntuleri/Ekran%20g%C3%B6r%C3%BCnt%C3%BCs%C3%BC%202026-08-03%20141919.png)

### Firmalarımız — Çözüm Ortaklarımız
![Çözüm Ortaklarımız](ekran-goruntuleri/Ekran%20g%C3%B6r%C3%BCnt%C3%BCs%C3%BC%202026-08-03%20141930.png)

### Etkinlikler
![Etkinlikler — öne çıkan kart](ekran-goruntuleri/Ekran%20g%C3%B6r%C3%BCnt%C3%BCs%C3%BC%202026-08-03%20141941.png)

### Etkinlikler
![Etkinlikler — ızgara](ekran-goruntuleri/Ekran%20g%C3%B6r%C3%BCnt%C3%BCs%C3%BC%202026-08-03%20144842.png)

### İletişim
![İletişim](ekran-goruntuleri/Ekran%20g%C3%B6r%C3%BCnt%C3%BCs%C3%BC%202026-08-04%20152934.png)
