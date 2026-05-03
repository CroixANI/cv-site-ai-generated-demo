# OP_TERMINAL // Design System

A tactical, mission-briefing aesthetic for **Aleksandr Nichiporovich's** single-page CV — a 20+ year .NET / Azure principal engineer. Inspired by **Bungie's _Marathon_** shooter-looter HUD: high-contrast dark UI, lime-yellow accent (`#C8FF00`), monospace ASCII chrome, bracketed labels, terminal microtext, and section numbering.

The site is a single-page CV (no app). Everything in this system serves one product: a 12-column dossier-style document that reads like an operative file.

## Source

- **Figma file:** `Marathon Like CV Page.fig` (mounted as VFS — single page `Main-Page` / single frame `Body`, 1280×3598).
- No codebase, no logo asset pack. Iconography is two utility SVGs from the Figma (graduation cap, search, menu) plus a CDN icon set (Lucide) for the rest.

## Variants

The system ships **two themes** — one dark, one light — both rooted in the Marathon palette austerity (one accent only):

| Theme | Base | Accent | Highlight |
|-------|------|--------|-----------|
| **dark-toxic** (default, source-of-truth) | `#131313` carbon | `#C8FF00` toxic lime | `#FFB547` warm amber |
| **light-paper** | `#FFFFFF` paper white | `#B8E600` bright lime | `#B8E600` (same accent) |

Variants share **all type, spacing, grid, and component anatomy** — only color tokens swap.

## Index

```
README.md                    ← you are here
SKILL.md                     ← agent skill manifest (Claude Code compat)
colors_and_type.css          ← all CSS vars + 2 themes + base typography
fonts/                       ← (none — Google Fonts via CDN; see Type below)
assets/                      ← icons copied out of Figma + flagged substitutions
preview/                     ← design-system review cards (registered assets)
ui_kits/
  cv-site/                   ← the CV product itself
    index.html               ← clickable prototype, theme-switchable
    components/              ← JSX building blocks
```

---

## Content fundamentals

**Voice.** Third-person operational. The CV reads like a redacted dossier — written *about* the operative, not by them. Past tense for completed tours; present for the active role. No first-person "I". No second-person "you".

> _"Lead architectural strategist for SaaS platforms integrated with Microsoft Teams."_
> — present-tense, role-as-mission, no pronoun.

**Tone.** Tactical / military-industrial / cold-war-terminal. Engineering credentials are framed as **operations** and **deployments**. Companies become **stations** or **theaters**. "Job" → "tour of duty". "Project" → "operation". Used sparingly — the actual content is still a CV; the chrome just dresses it.

**Casing.**
- **Section headers:** `01 // ABOUT`, `02 // SKILLS` — two-digit zero-padded, double-slash separator, ALL CAPS, Space Grotesk Bold 48px.
- **Microtext / labels:** `EMAIL_ADDR`, `LINKEDIN_ID`, `GRADUATED_CLASS_OF_2006` — SNAKE_CASE_UPPERCASE, mono, `letterSpacing: 1px`.
- **HUD bracket chrome:** `[USER_AUTH]`, `[ DEC 2019 – FEB 2020 ]`, `[ LUWARE ]` — square brackets with a single space of internal padding.
- **Skill badges:** `[ .NET ]`, `[ Azure ]`, `[ Kubernetes ]` — same bracket convention, mono, `#C8FF00` border + text.
- **Hashtag chips:** `#K8S`, `#NATS`, `#AKKA.NET` — UPPERCASE, no space after `#`, used for project tech stacks (smaller, subordinate to `[ ]` skill badges).
- **Body copy:** sentence case, full punctuation. Mono. Slightly muted (`color: rgba(229,226,225,0.7)` on dark).
- **Footer:** `END_OF_BRIEFING // SYSTEM_STBY // AUTH_TOKEN_779` — heavily letter-spaced (`5px`), centered, low-opacity.

**No emoji. No first-person. No exclamation marks.** The aesthetic depends on restraint.

**Numbers as content.** Years of experience, core units, key operations are rendered as **stat tiles** with a giant numeral in accent color and a `Years_XP` / `Core_Units` / `Key_Operations` SNAKE_CASE label underneath. Use `∞` for uptime / open-ended values.

**Selling-point highlights.** The brief asks for top selling points to stand out. The system surfaces them three ways:
1. **Stat tiles** in the hero (`20+ Years_XP`, `03 Core_Units`, etc.) — instant scan.
2. **Accent-color project titles** (`Call Centre Platform` in lime) inside the projects grid.
3. **A "highlight" callout block** (new component) — bordered box with `[ HIGHLIGHT ]` corner tag, accent-B color (orange/cyan), used inline in role descriptions to call out flagship achievements (e.g. "Architected SaaS platform serving 50k+ concurrent users").

---

## Visual foundations

**Layout — strict 12-column.**
- Total width 1280px, `padding: 0 256px`.
- The 256px left gutter is occupied by the **fixed sidebar nav** (`Aside`), 256px wide, full-page height.
- The right 1024px is the main canvas — divided into a **12-column grid** (`gap: 16px`, column ≈ 70.6px), with section content typically spanning all 12 cols, role timelines spanning cols 4–12 (date stamp in cols 1–3), and project cards as 6/6 splits.
- Top nav: fixed 56px bar, full 1280px width, sits *above* sidebar with a hairline lime border at the bottom.
- Section padding: `64px` all sides. Inter-section gap: implicit (sections sit edge-to-edge with hairline borders).

**Backgrounds.**
- Base canvas: `#131313` (dark) or `#F2EFEC` (light).
- Sections alternate: `#1C1B1B` (slightly lifted) ↔ transparent (just the hairline border) ↔ `#0E0E0E` (recessed). This gives a printed-ledger rhythm.
- A **scanline overlay** is faked via a 2-stop linear-gradient at 3% opacity in the page background (`linear-gradient(rgba(200,255,0,0.03) 3%, transparent 3%)`) — barely-there CRT vibe.
- **No images, no full-bleed photography, no hand-drawn illustration** (per brief). Everything is type + grid + the occasional ASCII / binary block.

**Decorative ASCII.** A 7-line binary block (`01010111 01001111 01010010 01001011 ...` = "WORK HARD SAFE") sits in a bordered panel in the hero. This is the only "imagery" the system permits — it's pure type. Reuse the same motif sparingly (max 1–2 instances per page) to mark "secured" or "encoded" zones.

**Color usage rules.**
- `#C8FF00` lime (accent-A): used for **section dividers** (4×64 px bar under each H2), **active nav fill**, **stat numerals**, **CTA backgrounds**, **skill-badge borders & text**, **project titles**, **link text**. Aggressive, ≈10% of pixels. Never on body copy.
- `rgba(200,255,0,0.1)` and `rgba(200,255,0,0.2)`: **section borders** and dividers. Always hairline (1px).
- `rgba(200,255,0,0.05)`: subtle fills inside bordered "ASCII" panels.
- Body text: `#E5E2E1` for primary, `rgba(229,226,225,0.7)` for secondary, `rgba(229,226,225,0.4)` for microlabels, `rgba(229,226,225,0.2)` for footer/decorative.
- Accent-B (orange `#FF4D2E` / cyan `#00E5FF`): reserved for **highlight callouts** and **alert states only** — never compete with accent-A.

**Type.**
- **Display:** Space Grotesk Bold (700) — section H2s (48px / -2.4 letter-spacing), stat numerals (30px), project titles (20px), hero name (96px).
- **Mono:** JetBrains Mono Regular & Bold — *all body, microlabels, badges, footer, HUD chrome*. Source uses Liberation Mono; **JetBrains Mono is substituted** because Liberation Mono is not on Google Fonts and JetBrains Mono is already used in the source for the bottom-corner HUD microblock. The system unifies on JetBrains everywhere mono is called for. **Flagged for user review.**
- **Sans body fallback:** Liberation Sans → Inter (only used if a non-mono body is needed; the source uses it once for the hero subtitle, but we keep it mono for consistency).
- **Sizes:** 8 / 10 / 11 / 12 / 14 / 16 / 20 / 24 / 30 / 48 / 96. The 8–11px microsizes are HUD chrome only.

**Spacing scale.** 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64. No values outside this scale.

**Borders.**
- Always 1px, never 2px+.
- Always a derivative of the accent (`rgba(accent, 0.1)`, `0.15`, or `0.2`) on dark, or a derivative of the foreground on light.
- Skill badges: solid 1px lime, 100% opacity — the only saturated border.

**Corner radii.** **Zero.** Everything is hard-edged. This is non-negotiable — it's the single biggest signal that we're in a tactical UI and not a generic SaaS site.

**Shadows.** None. No drop shadows, no inner shadows, no glows. Depth comes from contrast and hairline borders alone.

**Animation.**
- **No bounces. No spring physics.** Linear or `ease-out` only, ≤200ms.
- Hover on links: instant `color` swap to accent-A (no transition) **or** a 100ms `background-color` swap on filled CTAs.
- Hover on cards: hairline border opacity goes from `0.1` → `0.3`, 150ms linear.
- Active nav indicator: solid lime fill, no transition (snaps).
- Skill badges on hover: filled background `#C8FF00`, text flips to `#27420A`.
- Optional decorative: a slow scanline scrolling vertically across the hero canvas (~6s loop, low-opacity). Off by default; toggle.

**Hover / press states.**
- **Hover:** brighten border (`0.1` → `0.3`) or flip text/bg on filled CTAs.
- **Press:** no shrink, no transform — instead, a 1px lime inset border flashes for 80ms (`box-shadow: inset 0 0 0 1px #C8FF00`).
- **Focus-visible:** 2px lime outline, offset 2px (accessibility — required).

**Transparency / blur.**
- Top nav: `rgba(19,19,19,0.9)` + `backdrop-filter: blur(12px)`. The only blurred surface in the system.
- Sidebar: opaque `#1C1B1B`.
- Section overlays in the projects grid use `rgba(200,255,0,0.05)` fill — pure alpha tints, no blur.

**Layout fixed elements.** Top nav (56px, `position: fixed`), Sidebar (256px, `position: fixed`, full height). Main canvas scrolls. Footer is in-flow at the bottom.

**Cards.** Hairline border + flat fill + 32px internal padding. No radius, no shadow. The "Background" project cards layer two solid fills — outer `rgba(accent, 0.1)` shell with 1px inner gap, inner `#131313` block — to fake an offset-printed edge.

**UI ornamentation.** Three small lime rectangles stacked in the top-right corner (signal-strength bars). One graduation-cap glyph in the education card. ASCII binary block in hero. That's the entire ornamental vocabulary — keep it spare.

---

## Iconography

**Approach: minimal.** This is a type-and-grid system; icons are the exception, not the rule.

**Source icons** (copied from Figma to `assets/`):
- `icon-grad-cap.svg` — graduation cap, used in the EDUCATION card.
- `icon-search.svg` — search glyph, top-nav far-right.
- `icon-menu.svg` — hamburger / archive glyph, top-nav far-right.

These are **filled lime glyphs** (`fill: #C8FF00`), no stroke variants.

**For everything else (when icons are needed beyond the three above):** **Lucide** icon set, loaded from CDN (`https://unpkg.com/lucide@latest`). Lucide's stroked, geometric, `1.5px`-stroke style matches the tactical-utility vibe better than Heroicons or Feather. **Flagged as a substitution** — the original Figma uses no other iconography. Override via CSS to `stroke: currentColor` so theme accents apply.

**No emoji. No unicode dingbats** (except `∞` for uptime, `→` for inline arrows, `//` as a section separator, `[` / `]` as wrappers — these are typographic, not iconographic).

---

## Index of files

| File | Purpose |
|---|---|
| `README.md` | This document |
| `SKILL.md` | Claude Code-compatible skill manifest |
| `colors_and_type.css` | All design tokens (colors, type, spacing) + 4 themes |
| `assets/` | Source SVGs (graduation cap, search, menu) |
| `preview/*.html` | Design-system review cards (Type, Colors, Spacing, Components, Brand) |
| `ui_kits/cv-site/` | The CV prototype — index.html + components/ |

## Caveats / asks for the user

1. **Liberation Mono → JetBrains Mono substitution.** Liberation Mono isn't on Google Fonts. JetBrains Mono (already used in your source for HUD microtext) is the closest match and is now used everywhere mono is called for. If you'd prefer a different mono (IBM Plex Mono, Berkeley Mono, etc.), say the word.
2. **Lucide icon set** is added as a CDN dep for any icon needs beyond the 3 in the Figma. If you'd prefer a different set or want to ban additional icons entirely, let me know.
3. **No logo asset.** The wordmark is `[OP_TERMINAL_V.04]` set in Space Grotesk Bold lime — purely typographic. If you want a real glyph mark designed, that's a separate ask.
4. **The four themes** are interpretive — built to satisfy your "1–2 dark, 1–2 light, with stand-out accents" brief. Tell me which two to keep (or which to remix) and I'll trim.
