---
name: op-terminal-design
description: Use this skill to generate well-branded interfaces and assets for OP_TERMINAL — a Marathon-inspired tactical CV/portfolio design system. Dark mission-briefing aesthetic with lime-yellow accent (#C8FF00), JetBrains Mono + Space Grotesk type, hard edges (radius 0), hairline borders, bracketed mono badges, and 12-column grid. Use for production or throwaway prototypes/mocks/CV pages.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files (`colors_and_type.css`, `preview/*`, `ui_kits/cv-site/*`, `assets/*`).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out of `assets/` and create static HTML files for the user to view. Always import `colors_and_type.css` to get the four theme tokens (`dark-toxic`, `dark-signal`, `light-paper`, `light-bunker`) — set the theme via `data-theme="..."` on `<html>`.

If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions about which theme variant and which content blocks they need, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Non-negotiables
- **No corner radii.** Everything is hard-edged (`--radius: 0`).
- **No shadows.** Depth comes from contrast and hairline borders.
- **No emoji. No first-person.** Voice is third-person tactical/operational.
- **Mono-first.** JetBrains Mono for body, micro, badges, dates. Space Grotesk Bold for display only.
- **Accent (`--accent`) is for chrome, not body text.** Use it for borders, fills, dividers, stat numerals, project titles, links.
- **Highlight (`--highlight`) is for selling-point callouts only** — never compete with accent.
- **Section numbering:** `01 // ABOUT`, `02 // SKILLS`, etc. Two-digit zero-padded, double-slash separator.
- **Bracketed labels:** `[ .NET ]`, `[ DEC 2019 – FEB 2020 ]`, `[USER_AUTH]`.
- **Hashtag chips:** `#K8S`, `#NATS` for project tech stacks (subordinate to skill badges).
