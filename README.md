# cv-with-claude-v1

Static CV site for Aleksandr Nichiporovich — built with Eleventy, plain CSS, and vanilla JS. Live at [anichiporovich.dev](https://anichiporovich.dev).

## Tech stack

| Layer | Choice |
|---|---|
| Static site generator | [Eleventy](https://www.11ty.dev/) 3.1.2 |
| Templates | Nunjucks (`.njk`) |
| Styles | Plain CSS — `@import` chain, bundled at build time |
| Scripts | Vanilla JS (`theme.js`, `nav.js`, `animations.js`) |
| Fonts | Space Grotesk (headings) + JetBrains Mono (body/labels) via Google Fonts |
| Hosting | GitHub Pages |

### Design system — OP_TERMINAL

Two themes toggled by the DARK_TOXIC / LIGHT_PAPER buttons in the top nav. Choice is stored in `localStorage` under the key `op_theme`.

- **dark-toxic** (default): carbon `#131313` background, lime `#C8FF00` accent
- **light-paper**: white `#FFFFFF` background, mustard-olive accent

Zero border-radius, hairline 1px borders, monospace everywhere except display headings.

## Data structure

All content lives in `src/content/` as Markdown files with YAML frontmatter. A directory-level `content.json` sets `permalink: false` so Eleventy treats every file as data rather than generating a standalone HTML page. Eleventy collections defined in `.eleventy.js` expose the files to Nunjucks templates.

```
src/
├── _data/
│   ├── site.json          # Global metadata: name, title, email, social URLs
│   └── build.js           # Build date ({{ build.date }})
│
├── content/
│   ├── about.md           # Bio text (markdown body)
│   ├── skills.md          # Skill list in frontmatter
│   ├── contact.md         # (legacy, site.json values used directly)
│   │
│   ├── experience/        # One .md per employer
│   │   └── luware.md      # frontmatter: company, role, location, startDate,
│   │                      #              endDate, current, order
│   │                      # body: markdown bullet points
│   │
│   ├── projects/          # One .md per project
│   │   └── luware.md      # frontmatter: title, startDate, endDate,
│   │                      #              technologies[], order
│   │                      # body: markdown description
│   │
│   ├── education/         # One .md per degree
│   │   └── bsuir.md       # frontmatter: shortName, institution, field,
│   │                      #              startYear, endYear, location, order
│   │
│   └── certifications/    # One .md per certificate
│       └── react.md       # frontmatter: name, issuer, date (ISO), displayDate,
│                          #              examCode
│
├── _includes/
│   ├── layouts/base.njk   # Root HTML layout (head, skip link, body structure)
│   └── components/        # One .njk per section (hero, about, skills, ...)
│
├── css/
│   ├── styles.css         # @import entry point (bundled to a single file at build)
│   ├── tokens.css         # CSS custom properties for both themes
│   ├── reset.css
│   ├── base.css
│   ├── layout.css
│   ├── animations.css
│   └── components/        # One .css per section component
│
├── js/
│   ├── theme.js           # Theme switcher — reads/writes op_theme in localStorage
│   ├── nav.js             # IntersectionObserver — highlights active sidebar link
│   └── animations.js      # Scroll-reveal — adds .is-visible to [data-animate] elements
│
└── assets/
    ├── favicon.svg        # Carbon+lime SVG favicon with prefers-color-scheme variant
    ├── profile.jpg / .webp
    ├── icon-search.svg
    └── icon-menu.svg
```

### Ordering content

`experience` and `projects` are sorted by `order: 1` frontmatter (ascending — 1 = most recent). `certifications` are sorted by `date` descending (newest first). Set the `order` field in any entry to control its position.

### Adding an entry

Copy an existing `.md` file in the relevant subdirectory, update the frontmatter fields, and rebuild. No template changes needed.

## Running locally

**Prerequisites:** Node.js 18+

```bash
npm install
npm run dev      # dev server with live reload → http://localhost:8080
```

```bash
npm run build    # production build → _site/
```

The build step also bundles all CSS `@import` files into a single `styles.css` and strips documentation comments (≈44% size reduction, logged to the console).
