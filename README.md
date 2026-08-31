# FOKOREMOVALS
# Foko Removals — Website

React + Vite + Tailwind CSS build of the Foko Removals marketing homepage
(hero, services, about, why-choose-us, quote CTA, and contact sections).

## Stack

- **React 19** — component-based UI
- **Vite** — dev server & build tooling (`vite.config.js` wires up the
  `@tailwindcss/vite` plugin, so there's no separate PostCSS config)
- **Tailwind CSS v4** — utility styling, themed via `@theme` tokens in
  `src/index.css` (brand blue, fonts, etc.)

## Project structure

```
src/
  components/
    Navbar.jsx        floating pill nav (Home / Contact / Service)
    Hero.jsx           headline + floating contact card
    ContactForm.jsx    reusable form, used on Hero and Contact
    Services.jsx       "What we offer" service cards
    Banner.jsx         full-bleed image break
    About.jsx          blue "About Us" strip
    WhyChoose.jsx       feature grid + illustrations
    CTA.jsx             "Get a Free Quote Today" band
    Contact.jsx         dedicated contact section
    Footer.jsx          copyright bar
  data/
    content.js          business info & copy, edit here first
  App.jsx                page composition/order
  index.css              Tailwind import + design tokens
```

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build to dist/
npm run preview   # preview the production build locally
npm run lint       # oxlint
```

## Editing content

Most copy (phone number, email, address, service list, "why choose us"
copy) lives in `src/data/content.js` — change it there rather than in the
components so it stays in one place.

## Branching & collaboration

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the branch naming convention
and merge workflow the team uses to avoid duplicate/parallel merges.
