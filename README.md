# blue.

**blue.** is a university web design concept for modular floating stages and temporary event spaces.

The project explores how water surfaces could become part of live event infrastructure: concerts, festivals, waterfront culture, pop-up venues, and temporary city events.

> blue. is a fictional/student concept prototype. It is not a real product, engineering system, or commercial service.

---

## Concept

Land is limited, expensive, and often already occupied. blue. imagines a modular platform system that can create temporary event surfaces on water.

The website explains the idea through:

- a landing page with the core visual identity
- a concept page explaining the problem and system idea
- a platforms page with modular stage and venue elements
- a locations page showing possible waterfront settings
- a team page with expandable member cards
- a contact page with an experimental interface
- a documentation page with Impressum, Datenschutz, and credits placeholders

---

## Design Direction

The visual direction is **Editorial Festival Brutalism**.

Core traits:

- dark background
- hard grid lines
- huge uppercase typography
- cyan/aqua highlights
- coral/orange dot in `blue.`
- high-contrast image treatment
- grayscale images with color reveal on hover
- minimal rounded corners
- poster-like section layouts

The goal is to avoid a generic corporate landing page and instead make the project feel like an experimental event concept archive.

---

## Tech Stack

- React
- TypeScript
- Vite
- CSS
- React Router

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
│     └─ SectionLabel.tsx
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

## Pages

| Route | Description |
| --- | --- |
| `/` | Landing page and project overview |
| `/concept` | Explanation of the blue. concept |
| `/platforms` | Modular platform and event-space system |
| `/locations` | Possible waterfront locations |
| `/team` | Team / project collective page |
| `/contact` | Static contact prototype |
| `/legal` | Impressum, Datenschutz, Credits |

---

## Assets

Project assets are stored in:

```text
public/assets/
├─ images/
└─ logos/
```

Important files include:

```text
public/assets/logos/blue-platform-logo.png
public/assets/logos/blue-b-monogram.png
```

Image filenames should stay lowercase and use hyphens, for example:

```text
float-dj.jpg
float-piece.jpg
float-construction.jpg
```

---

## Legal / Privacy Note

The website is a static student prototype. The contact form is non-functional and does not submit or store data.

The Impressum and Datenschutz sections contain placeholders and must be replaced with real project information before any public or official release.

---

## AI Usage Statement

AI tools were used to support ideation, text drafting, layout planning, and code generation. All generated outputs were reviewed, edited, and adapted in the project context.

---

## Status

Current state:

- React/Vite project initialized
- routing implemented
- shared layout components added
- main pages designed and implemented
- assets integrated
- legal/documentation placeholder page added

Next possible improvements:

- replace placeholder legal data with real project information
- add real team member names and photos
- improve accessibility testing
- add deployment configuration
- final responsive QA pass
