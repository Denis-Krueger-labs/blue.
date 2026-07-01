# blue.

**blue.** is a university web design concept for modular floating stages and temporary event spaces.

It explores a simple idea:

> What if water was not only the background of an event, but part of the venue itself?

The project imagines modular floating platforms that can become stages, walkways, lounges, viewing decks, backstage areas, or temporary cultural spaces for festivals, concerts, waterfront events, and city culture formats.

> **Project status:** fictional / academic concept prototype.  
> blue. is not a real engineering product, commercial service, or deployable event system.

---

## Concept

Land is limited. Events need space. Waterfront cities often have strong identities connected to rivers, harbors, lakes, coasts, and bays.

blue. asks how these water surfaces could be used as temporary event spaces without permanently taking over more land.

The website presents the concept through:

- a strong editorial landing page
- a concept page explaining the idea and problem
- modular platform cards
- possible waterfront locations
- a team / collective page
- a static contact interface
- legal, privacy, and credits documentation
- a custom 404 page
- a footer theme switch for dark and light mode

---

## Design Direction

The visual style is **Editorial Festival Brutalism**.

The design combines:

- dark high-contrast layouts
- huge uppercase typography
- hard grid lines
- cyan / aqua highlights
- coral accents
- brutalist buttons
- monochrome images with hover color reveals
- technical labels and interface-like details
- event poster energy
- a fictional “floating system” identity

The goal was to avoid a generic corporate startup look.  
blue. should feel like an experimental event concept archive, somewhere between a festival poster, a design system, and a speculative infrastructure project.

---

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- CSS

---

## Project Structure

```text
src/
├─ components/
│  ├─ brand/
│  │  └─ Logo.tsx
│  ├─ layout/
│  │  ├─ Footer.tsx
│  │  ├─ Navbar.tsx
│  │  └─ PageShell.tsx
│  └─ ui/
│     ├─ ImagePanel.tsx
│     ├─ InfoCard.tsx
│     ├─ Marquee.tsx
│     ├─ SectionLabel.tsx
│     └─ ThemeToggle.tsx
├─ data/
│  ├─ images.ts
│  ├─ navigation.ts
│  └─ team.ts
├─ pages/
│  ├─ ConceptPage.tsx
│  ├─ ContactPage.tsx
│  ├─ HomePage.tsx
│  ├─ LegalPage.tsx
│  ├─ LocationsPage.tsx
│  ├─ NotFoundPage.tsx
│  ├─ PlatformsPage.tsx
│  └─ TeamPage.tsx
├─ styles/
│  └─ global.css
├─ App.tsx
└─ main.tsx
```

---

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Landing page and project overview |
| `/concept` | Explanation of the blue. concept |
| `/platforms` | Modular floating platform system |
| `/locations` | Possible waterfront locations |
| `/team` | Team / collective page with carousel |
| `/contact` | Static contact interface prototype |
| `/legal` | Impressum, Datenschutz, and credits |
| `*` | Custom 404 page |

---

## Features

### Brutalist Navigation

The navigation uses a custom brand logo, active route highlighting, and a brutalist animated CTA button.

### Theme Switch

The footer includes a dark / light interface mode switch.

The selected theme is saved in `localStorage`, so the chosen mode remains active after reloading the page.

### Team Carousel

The team page is built to handle eight team members and can be expanded later when actual names, roles, and photos are available.

### Asset-Based Visual System

Images and logos are stored under:

```text
public/assets/
├─ images/
└─ logos/
```

Important assets:

```text
public/assets/logos/blue-platform-logo.png
public/assets/logos/blue-b-monogram.png
```

---

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## Development Notes

This project was built as a polished frontend prototype. Many elements are intentionally static and concept-driven.

Examples:

- The contact form does not submit data.
- The platform specifications are fictional concept values.
- The locations are example use cases.
- The legal page contains placeholder information that must be replaced before any real publication.
- The team page uses placeholder members until real names and images are known.

---

## Legal / Privacy Note

This is a student concept prototype.

Before publishing the site publicly or submitting it as an official project page, replace all placeholder legal information in:

```text
src/pages/LegalPage.tsx
```

The Datenschutz section currently describes the prototype state and does not replace real legal review.

---

## AI Usage Statement

AI tools were used to support ideation, copywriting, layout planning, component creation, CSS generation, debugging, and documentation.

All generated content was reviewed, corrected, adapted, and integrated manually in the project context.

---

## Status

Current state:

- React/Vite project initialized
- routing implemented
- shared layout components created
- brand logo integrated
- all major pages redesigned
- responsive styling added
- footer theme switch added
- README rewritten
- legal and credits page included

Possible next steps:

- replace placeholder legal data
- add real team names and photos
- review image licensing and credits
- improve accessibility testing
- add deployment configuration
- do one final responsive QA pass
