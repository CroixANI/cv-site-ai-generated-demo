# CV Site UI Kit

Single-page CV for Aleksandr Nichiporovich. Marathon-inspired tactical aesthetic.

## Files
- `index.html` — full clickable prototype, semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<aside>`, `<section>`, `<article>`, `<footer>`)
- `site.css` — component styles, imports `../../colors_and_type.css` for tokens
- `components/` — JSX building blocks (reference-only, used by docs)

## Themes
2 themes via `data-theme` on `<html>`:
- `dark-toxic` (default) — carbon canvas + lime accent
- `light-paper` — bright white canvas + lime accent

In-page switcher persists to `localStorage`.

## Sections
01 ABOUT · 02 SKILLS · 03 EXPERIENCE · 04 PROJECTS · 05 EDUCATION · 06 CONTACT.
Sidebar nav uses `IntersectionObserver` to highlight the active section.

## Components
SectionHeader, StatTile, SkillBadge, HighlightCallout, TimelineRow, ProjectCard, ContactCard, EduCard, Sidebar, TopNav, AsciiPanel.
