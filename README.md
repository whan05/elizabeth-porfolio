# Elizabeth Portfolio

One-page portfolio built with React, Vite, and Sass. The project is now organized by responsibility so layout, page sections, shared UI, content, hooks, and styles can evolve without piling everything into a single folder.

## Structure

```text
src/
  app/
    App.jsx
    styles/
      abstracts/
      base/
      components/
      layout/
      pages/
      index.scss
  components/
    cards/
    forms/
    ui/
  content/
    siteContent.js
  hooks/
  layout/
  pages/
    home/
      HomePage.jsx
      sections/
```

## Directory Guide

- `src/app/App.jsx`
  Root app composition. Mounts the shared behavior hooks and renders the page tree inside the site layout.

- `src/layout/`
  Structural shell for the whole app.
  `SiteLayout.jsx` owns the fixed navbar, section dots, and main wrapper.
  `Navbar.jsx` renders top navigation.
  `SectionDots.jsx` renders desktop-only section indicators.

- `src/pages/home/`
  Page-level composition for the single-page site.
  `HomePage.jsx` defines section order.
  `sections/` contains one file per full-screen section.

- `src/components/ui/`
  Shared visual primitives.
  Expected usage:
  `Button.jsx` for actions and links with variants.
  `DecorativeBadge.jsx` for editorial labels and stickers.
  `SectionTitle.jsx` for section headings and supporting copy.
  `MarqueeText.jsx` for decorative repeated text bands.
  `HeroVisual.jsx` for the hero-only abstract composition.

- `src/components/cards/`
  Shared content cards.
  Expected usage:
  `ProjectCard.jsx` inside project grids.
  `PricingCard.jsx` inside pricing layouts.
  `TestimonialCard.jsx` for highlighted client quotes.

- `src/components/forms/`
  Form-specific UI.
  `ContactForm.jsx` owns the footer form markup and submit-prevention behavior for this static site.

- `src/content/siteContent.js`
  Central source for copy, nav metadata, stats, project data, pricing plans, and social links.
  Change this file first when updating content.

- `src/hooks/`
  Behavioral hooks:
  `useScrollReveal.js` reveals `.reveal` blocks as they enter view.
  `useActiveSection.js` returns the most relevant visible section and its navigation tone.
  `useSectionPager.js` restricts desktop wheel navigation to one section jump per gesture.

## Sass Architecture

All Sass lives under `src/app/styles/`.

- `abstracts/_tokens.scss`
  Global Sass variables for colors, spacing, radii, fonts, shadows, breakpoints, and timing.
  Expectation:
  Add reusable design values here before hardcoding numbers inside component partials.

- `abstracts/_mixins.scss`
  Shared Sass logic.
  Current mixins:
  `focus-ring`
  `section-container`
  `respond-tablet`
  `respond-mobile`

- `base/`
  Reset, global body rules, and keyframes.
  These files should remain generic and avoid component-specific selectors.

- `layout/`
  Styles for shell-level elements such as the navbar and section-dot navigation.

- `components/`
  One partial per reusable component family.
  Expectation:
  Keep styles close to the component API. If a selector only exists because of one component, it belongs here.

- `pages/_home-page.scss`
  Page-specific section layout.
  This file owns the hero layout, about grid, testimonial layout, contact layout, section backgrounds, and responsive section behavior.

- `index.scss`
  Single Sass entry point imported by `src/main.jsx`.
  It should only import partials; avoid adding direct selectors there.

## Harder-to-Use Styling Behavior

- Section tone system
  Sections expose `data-nav-tone="light"` or `data-nav-tone="dark"`.
  `useActiveSection.js` reads the visible section and both navbar and section dots adapt from that tone.
  Rule:
  White navigation on non-white backgrounds, black navigation on white backgrounds.

- Desktop section paging
  `useSectionPager.js` accumulates wheel delta and allows one jump per gesture.
  It is intentionally disabled below tablet/desktop breakpoint so mobile and tablet keep natural scrolling.
  If you change section heights or snap behavior, re-test this hook carefully.

- Reveal system
  Any block that should animate into view must include `.reveal`.
  `useScrollReveal.js` force-shows elements already visible on initial load, then uses `IntersectionObserver` for the rest.
  Rule:
  Do not put critical content behind `.reveal` unless it should still be readable when motion is disabled or the observer loads late.

- Hero visual
  `HeroVisual.jsx` is decorative only and hidden on tablet/mobile.
  Expectation:
  Essential messaging must stay in the hero text column, never only in the composition.

## Component Expectations

- `Button`
  Prefer variants over local one-off button styling.
  If a new visual style needs reuse, add a variant in `_button.scss`.

- `SectionTitle`
  Use whenever a new section needs a title + description block.
  Keeps hierarchy and spacing consistent.

- `ProjectCard`, `PricingCard`, `TestimonialCard`
  These expect already-shaped data objects.
  Keep data preparation in the content/page layer, not inside the card component.

- `SectionDots`
  Desktop-only navigation aid.
  It depends on `sectionNavItems` and matching section `id`s.

## Development

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Lint:

```bash
npm run lint
```
