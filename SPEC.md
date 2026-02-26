# SPEC.md
# Aleksandr Nichiporovich — CV Static Website: Solution Specification

**Version:** 1.0
**Date:** 2026-02-24
**Prepared by:** Solution Architect
**Source:** REQUIREMENTS.md v1.0
**Status:** Ready for Implementation

---

## 1. Executive Summary

A fully static, single-page CV website for Aleksandr Nichiporovich, a Principal Software Engineer
specialising in the Microsoft stack. Built with Eleventy (11ty) as the static site generator, plain
CSS with CSS custom properties for styling, and minimal vanilla JavaScript. All content lives in
Markdown files with YAML frontmatter — no CMS, no database, no server-side code. Hosted on GitHub
Pages, deployed automatically via GitHub Actions on every push to `main`.

---

## 2. Architecture Decision Record (ADR)

| Decision | Options Considered | Choice | Rationale |
|---|---|---|---|
| Static Site Generator | Jekyll, Astro, Hugo, Next.js, Eleventy | **Eleventy 11ty** | Best-in-class Markdown support; no framework lock-in; JS ecosystem; per-file collection model maps perfectly to the content structure; no native GH Pages coupling (unlike Jekyll) giving us full control |
| Styling | Tailwind CSS, SCSS, plain CSS | **Plain CSS with custom properties** | Zero build-tool dependency for CSS; design tokens via CSS variables give full theming power including dark mode; simpler mental model; no purging step; user preference |
| Templating Engine | Liquid, Nunjucks, Handlebars | **Nunjucks (njk)** | Eleventy first-class support; full-featured (macros, imports, filters); familiar Jinja2 syntax |
| JavaScript | React, Alpine.js, vanilla JS | **Vanilla JS (ES modules)** | Requirements need only: dark mode toggle, hamburger nav, scroll animation observer, active nav highlight. Zero framework overhead needed |
| Hosting | Netlify, Vercel, GitHub Pages | **GitHub Pages** | Free, integrated with existing GitHub repo, meets constraints |
| CI/CD | Manual, Netlify CD, GitHub Actions | **GitHub Actions** | Native GH integration; free for public repos; full control over build steps |
| CSS Methodology | BEM, OOCSS, utility-first | **Component-scoped CSS files + CSS custom properties** | One CSS file per UI component; global design tokens; no naming convention overhead for a project this size |
| Dark Mode | CSS classes, `data-theme` attribute, media query only | **`data-theme` attribute on `<html>` + `prefers-color-scheme` detection** | Supports manual override stored in localStorage while respecting system preference on first load; clean CSS with `[data-theme="dark"]` selector |
| OG Image | Profile photo, custom banner | **Profile photo (`/assets/profile.jpg`)** | Already available; personal; suitable for v1 |
| Non-project content | JSON in `_data/`, markdown files | **Markdown files for all content** | Consistent editing workflow; git-native; readable without tooling; user preference |
| Content singletons | `_data/*.json`, markdown pages | **Markdown files with `permalink: false`** | Keeps all content in `src/content/`; prevents page generation while keeping files in Eleventy collections |
| Branch strategy | `main`/`develop`, `main`/`staging` | **`main` = production only** | Solo developer; no staging needed in v1; simplest pipeline |
| Custom domain | v1 scope, post-launch | **Post-launch, documented in `CUSTOM_DOMAIN_GUIDE.md`** | Domain not yet purchased; site works on `*.github.io` initially |

---

## 3. Technology Stack

| Layer | Technology | Version / Notes |
|---|---|---|
| Static Site Generator | Eleventy (11ty) | `^3.x` latest stable |
| Templating | Nunjucks | Built into Eleventy |
| Styling | Plain CSS | CSS custom properties, `@media` queries, no preprocessor |
| JavaScript | Vanilla JS (ES modules) | 3 small files: `theme.js`, `nav.js`, `animations.js` |
| Markdown Parser | markdown-it | Eleventy default |
| Package Manager | npm | Node.js LTS |
| Version Control | Git / GitHub | Repository already exists |
| Hosting | GitHub Pages | Free tier |
| CI/CD | GitHub Actions | On push to `main` |
| Analytics | None | Not in v1 |
| CMS | None | Content via markdown files + git |

---

## 4. Project Structure

```
project-root/
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Actions: build + deploy
├── src/
│   ├── _data/
│   │   └── site.json               # Site-level config: name, title, url, tagline, description
│   ├── _includes/
│   │   ├── layouts/
│   │   │   └── base.njk            # HTML shell: <head>, nav, main, footer
│   │   └── components/
│   │       ├── nav.njk             # Sticky navigation + dark mode toggle
│   │       ├── hero.njk            # Profile photo, name, tagline, social links
│   │       ├── about.njk           # Bio section
│   │       ├── skills.njk          # Weighted tag cloud
│   │       ├── experience.njk      # Vertical timeline
│   │       ├── projects.njk        # Card grid
│   │       ├── education.njk       # Education + certifications list
│   │       ├── contact.njk         # Contact links
│   │       └── footer.njk          # Footer with copyright year
│   ├── content/
│   │   ├── content.json            # Directory data: permalink: false for all content files
│   │   ├── about.md                # Body = bio text; no structured frontmatter needed
│   │   ├── skills.md               # Frontmatter: skills array [{name, weight}]
│   │   ├── contact.md              # Frontmatter: email, linkedin, twitter, github
│   │   ├── experience/
│   │   │   ├── experience.json     # Directory data: tags, permalink: false
│   │   │   ├── luware.md
│   │   │   ├── notime.md
│   │   │   └── itransition.md
│   │   ├── projects/
│   │   │   ├── projects.json       # Directory data: tags, permalink: false
│   │   │   ├── luware.md
│   │   │   ├── notime.md
│   │   │   ├── defibrillator-database.md
│   │   │   ├── work-permit-system.md
│   │   │   └── student-loans.md
│   │   ├── education/
│   │   │   ├── education.json      # Directory data: permalink: false
│   │   │   └── bsuir.md
│   │   └── certifications/
│   │       ├── certifications.json # Directory data: permalink: false
│   │       ├── react-development.md
│   │       ├── sharepoint-2010-solutions.md
│   │       ├── sharepoint-2013-core.md
│   │       ├── aspnet-mvc.md
│   │       ├── sharepoint-2013-advanced.md
│   │       ├── html5-js-css3.md
│   │       ├── web-applications.md
│   │       └── app-builder.md
│   ├── css/
│   │   ├── tokens.css              # CSS custom properties (design tokens)
│   │   ├── reset.css               # Box-sizing, margin reset
│   │   ├── base.css                # Body, typography, links, focus styles
│   │   ├── layout.css              # .container, responsive grid helpers
│   │   ├── dark-mode.css           # [data-theme="dark"] token overrides
│   │   ├── animations.css          # Scroll fade-in, prefers-reduced-motion guard
│   │   ├── components/
│   │   │   ├── nav.css
│   │   │   ├── hero.css
│   │   │   ├── about.css
│   │   │   ├── skills.css
│   │   │   ├── experience.css
│   │   │   ├── projects.css
│   │   │   ├── education.css
│   │   │   ├── contact.css
│   │   │   └── footer.css
│   │   └── styles.css              # @import entry point — imports all above
│   ├── js/
│   │   ├── theme.js                # Dark mode: system pref + localStorage + toggle
│   │   ├── nav.js                  # Hamburger toggle + active section observer
│   │   └── animations.js           # IntersectionObserver scroll fade-in
│   └── index.njk                   # Single-page entry: includes all section components
├── assets/
│   └── profile.jpg                 # Professional photo (existing)
├── .eleventy.js                    # Eleventy config: collections, passthrough, shortcodes
├── package.json
├── SPEC.md
├── REQUIREMENTS.md
├── CUSTOM_DOMAIN_GUIDE.md          # Step-by-step: buy domain → DNS → GitHub Pages
└── original-cv.md                  # Source of truth for content (reference only)
```

---

## 5. Design System

### 5.1 Design Tokens (CSS Custom Properties)

Defined in `src/css/tokens.css` under `:root`. Overridden in `src/css/dark-mode.css`
under `[data-theme="dark"]`.

| Token | Light Value | Dark Value | Usage |
|---|---|---|---|
| `--color-primary` | `#2563EB` | `#3B82F6` | CTAs, links, accents |
| `--color-primary-hover` | `#1D4ED8` | `#60A5FA` | Link/button hover state |
| `--color-bg` | `#FFFFFF` | `#0F172A` | Page background |
| `--color-surface` | `#F8FAFC` | `#1E293B` | Cards, sections, nav bg |
| `--color-surface-hover` | `#F1F5F9` | `#263348` | Card hover, tag hover |
| `--color-text` | `#0F172A` | `#F1F5F9` | Primary body text |
| `--color-text-muted` | `#64748B` | `#94A3B8` | Dates, labels, captions |
| `--color-border` | `#E2E8F0` | `#334155` | Card borders, dividers |
| `--color-accent` | `#DBEAFE` | `#1E3A5F` | Tag cloud background |
| `--font-sans` | `'Inter', system-ui, sans-serif` | ← same | All text |
| `--font-mono` | `'JetBrains Mono', monospace` | ← same | Tech tags (optional) |
| `--radius-sm` | `4px` | ← same | Small badges |
| `--radius-md` | `8px` | ← same | Cards, inputs |
| `--radius-full` | `9999px` | ← same | Pill tags |
| `--shadow-sm` | `0 1px 3px rgba(0,0,0,0.08)` | `0 1px 3px rgba(0,0,0,0.3)` | Default card |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.1)` | `0 4px 12px rgba(0,0,0,0.4)` | Card hover |
| `--nav-height` | `64px` | ← same | Scroll offset for anchors |
| `--transition-theme` | `background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease` | ← same | Theme switch transition |

### 5.2 Responsive Breakpoints

| Name | Min Width | CSS media query | Usage |
|---|---|---|---|
| mobile | 0px | (base / default) | Single column, stacked layout |
| tablet | 768px | `@media (min-width: 768px)` | 2-column grids, side-by-side hero |
| desktop | 1024px | `@media (min-width: 1024px)` | 3-column project grid, full nav |
| wide | 1280px | `@media (min-width: 1280px)` | Max content width cap |

### 5.3 Typography Scale

| Role | Element | Size (mobile) | Size (desktop) | Weight | Line-height |
|---|---|---|---|---|---|
| Name / Display | `h1` | `2rem` | `3rem` | 700 | 1.1 |
| Section Heading | `h2` | `1.5rem` | `2rem` | 700 | 1.2 |
| Sub-heading | `h3` | `1.125rem` | `1.25rem` | 600 | 1.3 |
| Body | `p` | `1rem` | `1rem` | 400 | 1.7 |
| Small / Caption | `small` | `0.875rem` | `0.875rem` | 400 | 1.5 |
| Skill tag (min) | `span` | `0.75rem` | `0.75rem` | 400 | — |
| Skill tag (max) | `span` | `1.25rem` | `1.5rem` | 700 | — |

---

## 6. Content Architecture

### 6.1 Eleventy Collections Strategy

All content files live in `src/content/`. Directory data files (`.json`) set `permalink: false`
globally so no standalone pages are generated — content is available only through collections
consumed by `index.njk`.

Collections are configured in `.eleventy.js`:

```
collections.experience     ← src/content/experience/*.md (sorted by frontmatter `order` ASC)
collections.projects       ← src/content/projects/*.md   (sorted by frontmatter `order` ASC)
collections.education      ← src/content/education/*.md
collections.certifications ← src/content/certifications/*.md (sorted by `date` DESC)
collections.about          ← src/content/about.md         (single item)
collections.skills         ← src/content/skills.md        (single item, data in frontmatter)
collections.contact        ← src/content/contact.md       (single item, data in frontmatter)
```

### 6.2 Frontmatter Schemas

#### `src/content/about.md`
```yaml
---
title: About Me
---
[Bio body text — narrative markdown]
```

#### `src/content/skills.md`
```yaml
---
title: Skills & Technologies
skills:
  - name: C#
    weight: 10
  - name: .NET
    weight: 10
  # ... (full list in Section 6.3)
---
```
*(No body text needed)*

#### `src/content/contact.md`
```yaml
---
email: a.nichiporovich@gmail.com
linkedin: https://www.linkedin.com/in/nichiporovicha/
twitter: https://x.com/NichiporovichA
github: https://github.com/CroixANI
---
```

#### `src/content/experience/*.md`
```yaml
---
company: Luware BLR
role: Principal Senior Engineer
location: Belarus (Remote)
startDate: February 2020
endDate: ""           # empty = present
current: true
order: 1              # 1 = most recent (ascending order = reverse-chron render)
---
[Body: responsibilities as markdown bullet list]
```

#### `src/content/projects/*.md`
```yaml
---
title: Luware — Call Center Platform
company: Luware
startDate: March 2020
endDate: ""
position: Principal Senior Engineer
teamSize: "15–20 developers"
technologies:
  - Azure Kubernetes Services
  - Kubernetes
  - Docker
  - .NET Core
  - Microsoft Teams
  - Redis
  - RavenDB
  - NATS
  - Akka.NET
order: 1
---
[Body: project description and responsibilities]
```

#### `src/content/education/*.md`
```yaml
---
institution: Belarusian State University of Informatics and Radio Electronics
shortName: BSUIR
degree: Bachelor's Degree
field: Computer Systems and Networks
location: Minsk, Belarus
startYear: 2001
endYear: 2006
order: 1
---
```

#### `src/content/certifications/*.md`
```yaml
---
name: Developing ASP.NET MVC Web Applications
issuer: Microsoft
examCode: "486"
date: 2015-02-01     # ISO 8601 for sorting
displayDate: "February 2015"
order: 3
---
```

### 6.3 Skills Data (complete list for `skills.md`)

Weights derived from frequency and depth of use across `original-cv.md` project history.
Scale: 1 = basic familiarity, 10 = primary/expert (19 years).

| Skill | Weight | Skill | Weight |
|---|---|---|---|
| C# | 10 | Azure DevOps | 6 |
| .NET | 10 | Docker | 6 |
| Azure | 9 | Kubernetes | 6 |
| SharePoint | 8 | Entity Framework | 6 |
| ASP.NET MVC | 8 | jQuery | 6 |
| SQL Server | 7 | HTML | 6 |
| JavaScript | 7 | CSS | 5 |
| Git | 7 | REST APIs | 5 |
| .NET Core | 7 | Redis | 5 |
| CI/CD | 6 | xUnit / Moq | 4 |
| WPF | 4 | PowerShell | 4 |
| Akka.NET | 4 | NATS | 4 |
| WCF | 3 | Windows Forms | 2 |

### 6.4 `src/_data/site.json` — Site-Level Configuration

This file holds metadata used in `<head>` and structured data (not editable content — that lives
in `src/content/`).

```json
{
  "name": "Aleksandr Nichiporovich",
  "title": "Principal Software Engineer",
  "tagline": "Microsoft-stack engineer specialising in cloud-native architecture and enterprise content management",
  "description": "CV of Aleksandr Nichiporovich — Principal Software Engineer with 19+ years of .NET and Microsoft Azure expertise.",
  "siteUrl": "https://CroixANI.github.io/cv",
  "ogImage": "/assets/profile.jpg",
  "email": "a.nichiporovich@gmail.com",
  "linkedin": "https://www.linkedin.com/in/nichiporovicha/",
  "twitter": "https://x.com/NichiporovichA",
  "github": "https://github.com/CroixANI",
  "experienceStartYear": 2006
}
```

---

## 7. Component Specifications

### 7.1 Navigation (`nav.njk`)

- **Desktop (≥1024px):** Horizontal bar. Left: `Aleksandr N.` text logo (links to `#hero`).
  Right: anchor links `About · Skills · Experience · Projects · Education · Contact` + dark mode
  toggle button (moon/sun SVG icon).
- **Mobile (<1024px):** Text logo left. Hamburger icon (☰) right. Clicking opens a full-width
  dropdown with the same links stacked vertically.
- **Sticky:** `position: sticky; top: 0; z-index: 100`. Background: `--color-surface` with
  `backdrop-filter: blur(8px)`.
- **Active link:** `aria-current="page"` (set via IntersectionObserver in `nav.js`) + CSS
  `.active` class with `--color-primary` color and bottom border accent.
- **Skip link:** `<a href="#main-content" class="skip-link">` — visually hidden until focused.
- **Scroll offset:** All `<section>` elements have `scroll-margin-top: var(--nav-height)`.

### 7.2 Hero (`hero.njk`)

- **Layout:** Mobile: stacked (photo top, text below). Desktop: two-column grid (photo left,
  text right), vertically centred.
- **Photo:** `<img src="/assets/profile.jpg" alt="Aleksandr Nichiporovich — profile photo">`.
  Circular crop via CSS (`border-radius: 50%`). 200px mobile, 280px desktop.
- **Text:** `<h1>` full name. `<p class="title">` current role at Luware. `<p class="tagline">`
  tagline text.
- **Social links row:** Icon + text links for Email, LinkedIn, Twitter/X, GitHub. Icons: SVG
  inline or a minimal icon font. Opens email in `mailto:`, others in `target="_blank"`.

### 7.3 About (`about.njk`)

- Renders `collections.about[0].content` (the rendered markdown body from `about.md`).
- Dynamically computed years of experience injected via Eleventy shortcode `{% yearsOfExperience %}`.
  This outputs `new Date().getFullYear() - site.experienceStartYear` at build time.
- Section heading: `<h2>About Me</h2>`.

### 7.4 Skills (`skills.njk`)

- Renders from `collections.skills[0].data.skills` array.
- Each skill is a `<span class="skill-tag">` inside a flex-wrap container.
- Font-size mapped from `weight` (1–10) to CSS `clamp()`: weight 1 → `0.7rem`, weight 10 →
  `1.5rem`. Font-weight: weight ≥ 8 → 700, ≥ 5 → 600, else 400.
- Background: `--color-accent`. Border-radius: `--radius-full`. Padding: `0.25em 0.75em`.
- Hover: `background: --color-surface-hover`, slight `transform: scale(1.05)` (guarded by
  `prefers-reduced-motion`).

### 7.5 Experience (`experience.njk`)

- Loops over `collections.experience` (sorted by `order` ASC = most recent first).
- **Timeline layout:** Vertical left border line (`border-left: 2px solid --color-border`).
  Each entry has a circular dot marker on the left, aligned to the company name.
- Per entry: `<h3>` company + role. Date range (if `current: true`, display "Present" for
  `endDate`). Location. Rendered markdown body (responsibilities list).
- "Current" badge: small `<span class="badge-current">Current</span>` next to the role.

### 7.6 Projects (`projects.njk`)

- Loops over `collections.projects` (sorted by `order` ASC).
- **Grid:** 1 col mobile → 2 col tablet → 3 col desktop.
- Per card: `<article>`. Title + company (`<h3>`). Date range (small, muted). Rendered markdown
  body (description + responsibilities). Technologies as small pill tags (from `technologies[]`
  frontmatter array).
- Hover: `box-shadow: --shadow-md`, `transform: translateY(-2px)` (guarded by
  `prefers-reduced-motion`).

### 7.7 Education (`education.njk`)

- **Two sub-sections:** "Education" + "Certifications".
- Education: loops `collections.education`. Renders: institution name, degree, field, years,
  location.
- Certifications: loops `collections.certifications` (sorted by `date` DESC). Renders: cert
  name, issuer, exam code (if present), display date.
- Simple list layout — no timeline needed.

### 7.8 Contact (`contact.njk`)

- Reads contact links from `collections.contact[0].data`.
- Three large link items: Email (`mailto:`), LinkedIn, Twitter/X. No contact form.
- Layout: centred column. Each item: icon + label + URL display text. Hover: primary colour.

### 7.9 Footer (`footer.njk`)

- Single line: `© {% year %} Aleksandr Nichiporovich`.
- `{% year %}` Eleventy shortcode outputs `new Date().getFullYear()` at build time.
- Dark/light theme respects page theme automatically.

---

## 8. SEO & Metadata Plan

All meta tags live in the `<head>` section of `base.njk`, populated from `_data/site.json`.

| Tag | Value |
|---|---|
| `<title>` | `Aleksandr Nichiporovich — Principal Software Engineer` |
| `<meta name="description">` | From `site.description` |
| `<link rel="canonical">` | `{{ site.siteUrl }}` |
| `og:title` | Same as `<title>` |
| `og:description` | Same as meta description |
| `og:image` | `{{ site.siteUrl }}/assets/profile.jpg` |
| `og:url` | `{{ site.siteUrl }}` |
| `og:type` | `website` |
| `twitter:card` | `summary_large_image` |
| `twitter:site` | `@NichiporovichA` |
| `twitter:title` | Same as `<title>` |
| `twitter:description` | Same as meta description |
| `twitter:image` | Same as `og:image` |

**JSON-LD Person schema** (`<script type="application/ld+json">` in `<head>`):
```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Aleksandr Nichiporovich",
  "jobTitle": "Principal Software Engineer",
  "email": "mailto:a.nichiporovich@gmail.com",
  "url": "{{ site.siteUrl }}",
  "image": "{{ site.siteUrl }}/assets/profile.jpg",
  "sameAs": [
    "https://www.linkedin.com/in/nichiporovicha/",
    "https://x.com/NichiporovichA",
    "https://github.com/CroixANI"
  ],
  "knowsAbout": ["C#", ".NET", "Azure", "SharePoint", "..."]
}
```

`sitemap.xml`: Generated using `@11ty/eleventy-plugin-sitemap` or manual Nunjucks template.
`robots.txt`: Static file in `src/` with `User-agent: * / Allow: /`.

---

## 9. Performance Plan

| Concern | Strategy | Target |
|---|---|---|
| Profile image | Provide WebP alongside original JPEG; `<picture>` element with fallback | LCP < 2.5s |
| Profile image size | Resize to max 600px wide; compress to < 150KB | — |
| Fonts | Google Fonts `Inter` with `&display=swap`; `<link rel="preconnect">` | CLS < 0.1 |
| JavaScript | Three small ES module files; deferred loading (`defer` attribute) | TBT < 200ms |
| CSS | No unused styles (component-scoped); no build-time purging needed | FCP < 1.8s |
| Caching | GitHub Pages sets cache headers; assets are content-hashed via file names | — |
| Lighthouse Performance | Fully static output; no client-side rendering | ≥ 80 |
| Lighthouse Accessibility | Semantic HTML, ARIA, contrast | ≥ 80 |
| Lighthouse SEO | Complete meta, JSON-LD, sitemap | ≥ 80 |
| Lighthouse Best Practices | HTTPS (GitHub Pages default), no console errors | ≥ 80 |

---

## 10. Accessibility Plan

| Requirement | Implementation |
|---|---|
| Standard | WCAG 2.1 AA |
| Colour contrast | ≥ 4.5:1 normal text, ≥ 3:1 large text — both light and dark themes |
| Focus rings | `outline: 2px solid var(--color-primary); outline-offset: 2px` on `:focus-visible` |
| Keyboard nav | Full tab order; hamburger menu keyboard-accessible; no focus traps |
| Skip link | First element in `<body>`; visible on focus |
| Semantic HTML | `<header>`, `<nav>`, `<main id="main-content">`, `<section aria-label="...">`, `<footer>` |
| Images | `alt` attribute on all `<img>` elements |
| Motion | All CSS transitions + JS animations wrapped in `@media (prefers-reduced-motion: no-preference)` |
| Dark mode | Sufficient contrast verified in both themes before shipping |

---

## 11. GitHub Actions Workflow

File: `.github/workflows/deploy.yml`

```yaml
name: Build and Deploy CV

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - uses: actions/configure-pages@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./_site
      - id: deployment
        uses: actions/deploy-pages@v4
```

**`package.json` scripts:**
```json
{
  "scripts": {
    "build": "eleventy",
    "dev": "eleventy --serve --watch"
  }
}
```

---

## 12. Open Questions Resolved

| # | Question | Decision |
|---|---|---|
| Q6 | Custom domain | Not purchased yet. Full guide in `CUSTOM_DOMAIN_GUIDE.md`. Site works on `*.github.io` for v1. |
| Q7 | OG image | Profile photo (`/assets/profile.jpg`) — user confirmed. |
| Q8 | Eleventy vs Jekyll | Eleventy confirmed — more control, JS ecosystem, no GH Pages coupling, better collection model. |
| — | CSS approach | Plain CSS with custom properties + responsive media queries — user confirmed. |
| — | Content format | 100% markdown files with YAML frontmatter — user confirmed. |
| — | Branch strategy | `main` = production only. Simple for solo developer. |

---

## 13. Out of Scope (v1)

| Feature | Deferred To |
|---|---|
| Downloadable PDF CV | v2 |
| Project filtering by technology tag | v2 |
| Analytics integration | v2 |
| Multilingual support | v2 |
| AI cover letter / tailored CV generator | v2/v3 |
| Blog section | v3+ |
| Testimonials | v3+ |
| Contact form | TBD |

---

## 14. Implementation Task List

Tasks are ordered by dependency. Each task is atomic and independently verifiable. Complete phases
in order. All tasks are assigned to the **Developer** role.

> **Working notes for Developer:**
> - Enter plan mode before starting any non-trivial task (3+ steps)
> - Mark task `in_progress` before starting, `completed` only when verified
> - Run `npm run dev` to check output in browser at each step
> - Source of all content: `original-cv.md` in the project root

---

### Phase 0 — Repository & Project Initialization

- [X] **0.1** Initialise npm project
  - `npm init -y` in project root (if `package.json` doesn't already exist)
  - Create `.gitignore` with: `node_modules/`, `_site/`, `.DS_Store`, `*.log`
  - **Done when:** `package.json` and `.gitignore` exist; `node_modules` is not tracked

- [X] **0.2** Install Eleventy
  - `npm install --save-dev @11ty/eleventy`
  - Add scripts to `package.json`: `"build": "eleventy"`, `"dev": "eleventy --serve --watch"`
  - **Done when:** `npm run dev` starts without errors (even with no source files yet)

- [X] **0.3** Create Eleventy configuration file
  - Create `.eleventy.js` at project root
  - Set input: `src/`, output: `_site/`, includes: `_includes`, data: `_data`
  - Set template formats: `["njk", "md", "html"]`
  - Configure `markdownTemplateEngine: "njk"` and `htmlTemplateEngine: "njk"`
  - **Done when:** `npm run build` reads from `src/` and writes to `_site/`

- [X] **0.4** Create full folder structure
  - Create all directories listed in Section 4 (Project Structure)
  - Add `.gitkeep` placeholders in empty directories
  - **Done when:** All directories in Section 4 exist in the repository

- [X] **0.5** Configure passthrough copy for static assets
  - In `.eleventy.js`, add `eleventyConfig.addPassthroughCopy("src/assets")`
  - Add `eleventyConfig.addPassthroughCopy("src/css")`
  - Add `eleventyConfig.addPassthroughCopy("src/js")`
  - Copy `./assets/profile.jpg` → `src/assets/profile.jpg`
  - **Done when:** After `npm run build`, `_site/assets/profile.jpg` exists

- [X] **0.6** Register Eleventy shortcodes
  - In `.eleventy.js`, add shortcode `year`: returns `${new Date().getFullYear()}`
  - Add shortcode `yearsOfExperience`: returns `${new Date().getFullYear() - 2006}`
  - **Done when:** `{% year %}` and `{% yearsOfExperience %}` work in any template

- [X] **0.7** Create blank index page to verify pipeline
  - Create `src/index.njk` with minimal valid HTML and a heading `<h1>CV — under construction</h1>`
  - **Done when:** `npm run build` produces `_site/index.html`; dev server renders the page at `localhost:8080`

---

### Phase 1 — GitHub Actions CI/CD Pipeline

- [X] **1.1** Create GitHub Actions workflow file
  - Create `.github/workflows/deploy.yml` with the full content from Section 11
  - **Done when:** File exists with valid YAML; workflow triggers on push to `main`

- [X] **1.2** Enable GitHub Pages via Actions in repository settings
  - Navigate to repository Settings → Pages → Source → select **GitHub Actions**
  - **Done when:** GitHub Pages source is set to "GitHub Actions" (not a branch)

- [X] **1.3** Push to `main` and verify first deployment
  - Commit and push all files created in Phase 0
  - Monitor the Actions tab — confirm workflow runs and succeeds
  - **Done when:** Site is accessible at `https://CroixANI.github.io/[repo-name]/` and displays the placeholder page

---

### Phase 2 — Global Site Data

- [X] **2.1** Create `src/_data/site.json`
  - Populate with all fields from Section 6.4 (name, title, tagline, description, siteUrl,
    ogImage, email, social URLs, experienceStartYear)
  - **Done when:** File exists with all fields; `{{ site.name }}` resolves correctly in a template

- [X] **2.2** Create `src/content/content.json` (directory data file)
  - Content: `{ "permalink": false }`
  - This prevents any content markdown file from generating its own standalone page
  - **Done when:** Adding a markdown file to `src/content/` does not create a page in `_site/`

---

### Phase 3 — Eleventy Collections

- [X] **3.1** Configure `experience` collection
  - In `.eleventy.js`: `getFilteredByGlob("src/content/experience/*.md")` sorted by
    `data.order` ascending (order 1 = most recent, renders first)
  - **Done when:** `collections.experience` is non-empty after adding any experience markdown file

- [X] **3.2** Configure `projects` collection
  - Same pattern as `experience`, glob: `src/content/projects/*.md`, sort by `data.order` ASC
  - **Done when:** `collections.projects` is accessible and sorted correctly in templates

- [X] **3.3** Configure `education` and `certifications` collections
  - `education`: glob `src/content/education/*.md`
  - `certifications`: glob `src/content/certifications/*.md`, sorted by `data.date` DESC
  - **Done when:** Both collections accessible in templates

- [X] **3.4** Configure singleton collections (`about`, `skills`, `contact`)
  - `about`: glob `src/content/about.md`
  - `skills`: glob `src/content/skills.md`
  - `contact`: glob `src/content/contact.md`
  - **Done when:** `collections.about | first`, `collections.skills | first`, `collections.contact | first` resolve in templates

---

### Phase 4 — Base Layout & Design Tokens

- [X] **4.1** Define CSS design tokens in `src/css/tokens.css`
  - Define all CSS custom properties from Section 5.1 under `:root`
  - **Done when:** File exists with all light-mode tokens defined

- [X] **4.2** Create dark mode token overrides in `src/css/dark-mode.css`
  - Define `[data-theme="dark"] { ... }` with all overridden dark values from Section 5.1
  - **Done when:** Adding `data-theme="dark"` to `<html>` visibly changes background and text colours

- [X] **4.3** Create CSS reset in `src/css/reset.css`
  - `box-sizing: border-box` on `*`; remove default margin/padding on body, headings, lists
  - **Done when:** Browser default styles are neutralised

- [X] **4.4** Create base typography styles in `src/css/base.css`
  - `body`: `font-family: var(--font-sans)`, `background: var(--color-bg)`, `color: var(--color-text)`, `line-height: 1.7`
  - Heading sizes h1–h3 per typography scale in Section 5.3
  - Links: `color: var(--color-primary)`, hover: `--color-primary-hover`
  - Focus visible: `outline: 2px solid var(--color-primary); outline-offset: 2px`
  - **Done when:** A page with headings and body text renders with correct hierarchy and colours

- [X] **4.5** Create responsive container in `src/layout.css`
  - `.container`: `max-width: 1100px; margin: 0 auto; padding: 0 1.5rem`
  - Responsive padding: `@media (min-width: 768px) { padding: 0 2rem }`
  - Section spacing: `.section { padding: 5rem 0 }` with responsive adjustment
  - **Done when:** Content is centred with correct padding at all three breakpoints

- [X] **4.6** Create `src/css/styles.css` entry point
  - `@import` all CSS files in correct order:
    `tokens.css → dark-mode.css → reset.css → base.css → layout.css → animations.css →` all `components/*.css`
  - **Done when:** A single `<link rel="stylesheet" href="/css/styles.css">` loads all styles

- [X] **4.7** Create base layout template `src/_includes/layouts/base.njk`
  - Full HTML5 boilerplate: `<!DOCTYPE html>`, `lang="en"`, charset, viewport
  - `<head>`: CSS link, title from `site.json`, Google Fonts preconnect for Inter
  - `<body>` structure: nav component include, `<main id="main-content">`, footer component include
  - Dark mode theme script tag (inline, in `<head>`, before CSS — see Phase 5)
  - `{{ content | safe }}` inside `<main>`
  - **Done when:** Any page using `layout: "layouts/base.njk"` renders a valid full-page HTML document

- [X] **4.8** Add Google Fonts (Inter) to base layout
  - Add `<link rel="preconnect" href="https://fonts.googleapis.com">`
  - Add `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`
  - Add font import: Inter 400, 600, 700 with `&display=swap`
  - **Done when:** Inter font loads correctly; confirmed in browser DevTools Network tab

---

### Phase 5 — Dark Mode

- [X] **5.1** Create dark mode JavaScript `src/js/theme.js`
  - On script load (inline in `<head>` to prevent FOUC):
    1. Read `localStorage.getItem('theme')`
    2. If not set, read `prefers-color-scheme` media query
    3. Apply `document.documentElement.setAttribute('data-theme', ...)` immediately
  - Export `toggleTheme()` function: flips current theme and saves to `localStorage`
  - **Done when:** Refreshing the page preserves the chosen theme; first visit applies OS preference

- [X] **5.2** Add inline theme initialisation script to `base.njk`
  - Place a `<script>` block in `<head>` (before CSS link) that runs the localStorage/media-query check synchronously
  - This prevents white flash when dark mode is active
  - **Done when:** No flash of wrong theme on page load in either mode

- [X] **5.3** Wire dark mode toggle button
  - Toggle button already placed in nav (see Phase 7)
  - Add `click` event listener to toggle button in `theme.js`: calls `toggleTheme()`
  - Update button icon/aria-label to reflect current state (moon for light mode, sun for dark mode)
  - **Done when:** Clicking the toggle switches theme; icon updates; preference persists across reload

- [X] **5.4** Add CSS transitions for theme switching
  - In `src/css/base.css`: apply `transition: var(--transition-theme)` to `body`, nav, cards, tags
  - Wrap transition rule in `@media (prefers-reduced-motion: no-preference)`
  - **Done when:** Theme switch is animated smoothly; users with reduced-motion preference see instant switch

---

### Phase 6 — Navigation Component

- [X] **6.1** Create `src/_includes/components/nav.njk`
  - Semantic `<nav aria-label="Main navigation">`
  - Left: `<a href="#hero" class="nav-logo">Aleksandr N.</a>`
  - Desktop links: `<ul>` with `<li><a href="#about">About</a></li>` × 6 sections
  - Dark mode toggle `<button id="theme-toggle" aria-label="Toggle dark mode">` with SVG icon
  - Hamburger `<button id="menu-toggle" aria-label="Open menu" aria-expanded="false">` (hidden on desktop)
  - **Done when:** Nav renders with all links and both buttons at desktop width

- [X] **6.2** Style navigation in `src/css/components/nav.css`
  - `position: sticky; top: 0; z-index: 100`
  - Background: `var(--color-surface)` with `backdrop-filter: blur(8px)`
  - Height: `var(--nav-height)` (64px); flex layout, space-between
  - Desktop: links visible, hamburger hidden (`display: none`)
  - Mobile (< 1024px): links hidden, hamburger visible
  - Bottom border: `1px solid var(--color-border)`
  - **Done when:** Nav sticks at top on scroll; looks correct at desktop and mobile

- [X] **6.3** Add skip-to-content link
  - `<a href="#main-content" class="skip-link">Skip to main content</a>` as first element in `<body>` in `base.njk`
  - CSS in `base.css`: visually hidden by default; visible on `:focus` (position absolute, top/left, background `--color-primary`, white text)
  - **Done when:** Pressing Tab on page load shows the skip link; activating it moves focus to `<main id="main-content">`

- [X] **6.4** Implement mobile hamburger menu
  - Create `src/js/nav.js`
  - Toggle `aria-expanded` on the hamburger button
  - Toggle `.nav-open` class on `<nav>` to show/close the mobile menu
  - Close menu when a nav link is clicked (smooth UX)
  - **Done when:** Hamburger opens/closes the mobile menu; closing on link click works; keyboard-accessible

- [X] **6.5** Implement smooth scroll with nav offset
  - CSS: `html { scroll-behavior: smooth }` inside `@media (prefers-reduced-motion: no-preference)`
  - All `<section>` elements have `scroll-margin-top: var(--nav-height)` so content isn't hidden under the sticky nav
  - **Done when:** Clicking any nav link scrolls smoothly to the correct section with no content hidden under the nav

- [X] **6.6** Implement active section highlighting on scroll
  - In `src/js/nav.js`: IntersectionObserver watching all `<section[id]>` elements
  - When a section enters the viewport (threshold ~40%), add `.active` class and `aria-current="true"` to the corresponding nav link; remove from others
  - **Done when:** Active nav link visually highlights as the user scrolls through sections

---

### Phase 7 — Content Markdown Files

- [X] **7.1** Create `src/content/about.md`
  - Frontmatter: `title: "About Me"`
  - Body: professional bio adapted from `original-cv.md` → "About" section
  - Mention 19+ years, .NET expertise, Microsoft ecosystem, team leadership, enterprise content management
  - **Done when:** File created with accurate bio; renders correctly as HTML via `content` property in Eleventy

- [X] **7.2** Create `src/content/skills.md`
  - Frontmatter: `title: "Skills & Technologies"` + full `skills:` array from Section 6.3
  - (26 skills with weight 1–10)
  - **Done when:** File exists; `collections.skills | first` in a template exposes the `data.skills` array

- [X] **7.3** Create `src/content/contact.md`
  - Frontmatter: `email`, `linkedin`, `twitter`, `github` from site data
  - No body content needed
  - **Done when:** File exists; contact links accessible via `collections.contact | first`

- [X] **7.4** Create experience markdown files
  - Create 3 files in `src/content/experience/` using schema from Section 6.2:
    `luware.md` (order: 1, current: true), `notime.md` (order: 2), `itransition.md` (order: 3)
  - Body: responsibilities as markdown bullet lists (from `original-cv.md` → EXPERIENCE section)
  - Create `src/content/experience/experience.json` with `{ "permalink": false }`
  - **Done when:** All 3 files exist with accurate data; `collections.experience` has 3 items sorted order 1→3

- [X] **7.5** Create project markdown files
  - Create 5 files in `src/content/projects/` using schema from Section 6.2:
    `luware.md` (order: 1), `notime.md` (order: 2), `defibrillator-database.md` (order: 3),
    `work-permit-system.md` (order: 4), `student-loans.md` (order: 5)
  - Body: description + responsibilities (from `original-cv.md` → Projects section)
  - Create `src/content/projects/projects.json` with `{ "permalink": false }`
  - **Done when:** All 5 files exist with accurate data; `collections.projects` has 5 items sorted correctly

- [X] **7.6** Create education markdown file
  - Create `src/content/education/bsuir.md` using schema from Section 6.2
  - Data: BSUIR, Computer Systems and Networks, 2001–2006, Minsk, Belarus
  - Create `src/content/education/education.json` with `{ "permalink": false }`
  - **Done when:** File exists; `collections.education` has 1 item

- [X] **7.7** Create certification markdown files
  - Create all 8 files in `src/content/certifications/` using schema from Section 6.2
  - List (name / issuer / code / date):
    1. React Development / HTML Academy / — / 2020-08-01
    2. Designing and Developing SharePoint 2010 / Microsoft / 576 / 2011-04-01
    3. Developing SharePoint Server 2013 Core / Microsoft / 488 / 2015-01-01
    4. Developing ASP.NET MVC Web Applications / Microsoft / 486 / 2015-02-01
    5. Developing SharePoint Server 2013 Advanced / Microsoft / 489 / 2015-02-01
    6. Programming in HTML5 with JavaScript and CSS3 / Microsoft / 480 / 2015-02-01
    7. Web Applications / — / — / 2016-09-01
    8. App Builder / — / — / 2016-09-01
  - Create `src/content/certifications/certifications.json` with `{ "permalink": false }`
  - **Done when:** All 8 files exist; `collections.certifications` has 8 items sorted by date DESC

---

### Phase 8 — Hero Section

- [X] **8.1** Create `src/_includes/components/hero.njk`
  - Profile photo: `<img src="/assets/profile.jpg" alt="Aleksandr Nichiporovich — profile photo">`
  - `<h1>{{ site.name }}</h1>`, title `<p>`, tagline `<p>`
  - Social links row: email (`mailto:{{ site.email }}`), LinkedIn, Twitter, GitHub — each with
    an SVG icon and accessible label
  - **Done when:** All content renders with correct data from `site.json`

- [X] **8.2** Create `src/css/components/hero.css`
  - Mobile: flex-column, photo centred, text centred
  - Tablet+: two-column grid (`grid-template-columns: auto 1fr`), photo left, text right, vertically centred
  - Photo: `width: 200px; height: 200px; border-radius: 50%; object-fit: cover`
  - Desktop photo: `width: 280px; height: 280px`
  - Social links row: flex, gap, `--color-text-muted` default colour, `--color-primary` hover
  - **Done when:** Hero renders correctly in both themes at all three breakpoints

---

### Phase 9 — About Section

- [X] **9.1** Create `src/_includes/components/about.njk`
  - `<section id="about" aria-label="About Me">`
  - Render `collections.about | first` — output its `.content` (rendered markdown body)
  - Insert `{% yearsOfExperience %}` dynamically at the right place in the bio output
  - **Done when:** Bio text renders with correct dynamic year count

- [X] **9.2** Create `src/css/components/about.css`
  - Max-width `700px`, centred. Standard section padding.
  - **Done when:** About section is readable and visually consistent with overall layout

---

### Phase 10 — Skills Section

- [X] **10.1** Create `src/_includes/components/skills.njk`
  - `<section id="skills" aria-label="Skills and Technologies">`
  - Loop: `{% for skill in (collections.skills | first).data.skills %}`
  - Each skill: `<span class="skill-tag" style="--weight: {{ skill.weight }}">{{ skill.name }}</span>`
  - **Done when:** All 26 skill tags render

- [X] **10.2** Create `src/css/components/skills.css`
  - Container: `display: flex; flex-wrap: wrap; gap: 0.5rem`
  - `.skill-tag`: `background: var(--color-accent); border-radius: var(--radius-full); padding: 0.25em 0.75em`
  - Font-size via CSS `clamp()` based on `--weight`: `font-size: calc(0.7rem + (var(--weight) - 1) * 0.075rem)`
  - Font-weight based on weight level (use CSS custom property math or class variants)
  - **Done when:** Tags visibly vary in size based on weight; layout wraps cleanly on all screen sizes

- [X] **10.3** Add skill tag hover effects in `skills.css`
  - Hover: `background: var(--color-surface-hover); transform: scale(1.05)`
  - Wrap transform in `@media (prefers-reduced-motion: no-preference)`
  - Transition: `transition: transform 0.15s ease, background 0.15s ease`
  - **Done when:** Hover state is visible; no animation when reduced motion is preferred

---

### Phase 11 — Work Experience Section

- [X] **11.1** Create `src/_includes/components/experience.njk`
  - `<section id="experience" aria-label="Work Experience">`
  - Loop `collections.experience`
  - Per entry: `<article>` with `<h3>` company + role, date range (showing "Present" when `current === true`),
    location, rendered `content` body
  - "Current" badge: `{% if entry.data.current %}<span class="badge">Current</span>{% endif %}`
  - **Done when:** All 3 experience entries render with correct data

- [X] **11.2** Create `src/css/components/experience.css`
  - Timeline: `border-left: 2px solid var(--color-border)` on the entries container
  - Each entry: `position: relative; padding-left: 2rem; margin-bottom: 2.5rem`
  - Timeline dot: `::before` pseudo-element, circle `8px × 8px`, `background: var(--color-primary)`, positioned on the left border
  - Company name: bold, `--color-text`. Role: slightly muted. Date range + location: `--color-text-muted`, `font-size: 0.875rem`
  - `.badge`: small pill `background: var(--color-primary); color: white; font-size: 0.75rem; border-radius: var(--radius-full)`
  - **Done when:** Timeline is visually clear; "Current" badge visible on Luware entry; responsive on mobile

---

### Phase 12 — Projects Section

- [X] **12.1** Create `src/_includes/components/projects.njk`
  - `<section id="projects" aria-label="Projects">`
  - Loop `collections.projects`
  - Per card `<article class="project-card">`: `<h3>` title, date range (muted), rendered `content` body,
    tech tags loop: `{% for tech in project.data.technologies %}<span class="tech-tag">{{ tech }}</span>{% endfor %}`
  - **Done when:** All 5 project cards render with correct title, description, date range, and tech tags

- [X] **12.2** Create `src/css/components/projects.css`
  - Container: `display: grid; gap: 1.5rem`
  - Mobile: `grid-template-columns: 1fr`
  - Tablet: `grid-template-columns: repeat(2, 1fr)`
  - Desktop: `grid-template-columns: repeat(3, 1fr)`
  - Card: `background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 1.5rem; box-shadow: var(--shadow-sm)`
  - `.tech-tag`: small pill, `background: var(--color-accent)`, `font-size: 0.75rem`
  - **Done when:** Cards render in correct grid at all breakpoints; looks clean in both themes

- [X] **12.3** Add project card hover effects in `projects.css`
  - Card hover: `box-shadow: var(--shadow-md); transform: translateY(-2px)`
  - Wrap transform in `@media (prefers-reduced-motion: no-preference)`
  - Smooth transition: `transition: transform 0.2s ease, box-shadow 0.2s ease`
  - **Done when:** Card lifts subtly on hover; no animation when reduced motion preferred

---

### Phase 13 — Education & Certifications Section

- [X] **13.1** Create `src/_includes/components/education.njk`
  - `<section id="education" aria-label="Education and Certifications">`
  - **Education sub-section** `<h3>`: loop `collections.education`, render institution, degree, field, years, location
  - **Certifications sub-section** `<h3>`: loop `collections.certifications`, render name, issuer, exam code, display date
  - **Done when:** BSUIR degree and all 8 certifications render with correct data

- [X] **13.2** Create `src/css/components/education.css`
  - Simple list layout (no timeline)
  - Each entry: `padding: 0.75rem 0; border-bottom: 1px solid var(--color-border)`
  - Degree/cert name: bold. Institution + date: muted, small.
  - **Done when:** Section is readable and consistent with overall design in both themes

---

### Phase 14 — Contact Section

- [X] **14.1** Create `src/_includes/components/contact.njk`
  - `<section id="contact" aria-label="Contact">`
  - Read `(collections.contact | first).data`
  - Three link items: Email (`mailto:`), LinkedIn, Twitter/X — each with inline SVG icon + text label
  - All external links: `target="_blank" rel="noopener noreferrer"`
  - **Done when:** All 3 contact links render; email opens mail client; social links open in new tab

- [X] **14.2** Create `src/css/components/contact.css`
  - Centred layout. Contact items: flex row, gap, icon + text.
  - Link colour: `--color-text` default, `--color-primary` hover; underline on hover
  - **Done when:** Section is visually prominent and welcoming; links clearly clickable

---

### Phase 15 — Footer

- [X] **15.1** Create `src/_includes/components/footer.njk` and `footer.css`
  - HTML: `<footer><p>© {% year %} {{ site.name }}</p></footer>`
  - CSS: centred text, `--color-text-muted`, `--color-surface` background, `border-top: 1px solid --color-border`, padding `2rem`
  - **Done when:** Footer renders at bottom of page with correct year in both themes

---

### Phase 16 — Assemble Full Index Page

- [X] **16.1** Build `src/index.njk` — assemble all sections
  - Set `layout: "layouts/base.njk"` in frontmatter
  - Include all section components in order: hero → about → skills → experience → projects → education → contact
  - Each section wrapped in `<section id="[anchor]">` with `aria-label`
  - **Done when:** Full single-page CV renders at `localhost:8080` with all sections visible

---

### Phase 17 — Scroll Animations

- [X] **17.1** Create `src/js/animations.js`
  - IntersectionObserver: observe all elements with `[data-animate]` attribute
  - When element enters viewport (threshold: 0.15), add class `is-visible`
  - **Done when:** Sections gain `is-visible` class as they enter the viewport

- [X] **17.2** Create `src/css/animations.css`
  - Default state for `[data-animate]`: `opacity: 0; transform: translateY(24px)`
  - `.is-visible` state: `opacity: 1; transform: translateY(0); transition: opacity 0.5s ease, transform 0.5s ease`
  - Entire animation rule block wrapped in `@media (prefers-reduced-motion: no-preference)`:
    — inside the guard: animated transitions as above
    — outside the guard (or in a `prefers-reduced-motion: reduce` block): `opacity: 1; transform: none` immediately
  - **Done when:** Sections fade-up on scroll; content is immediately visible with reduced motion preference

- [X] **17.3** Apply `data-animate` to all section components
  - Add `data-animate` attribute to the root element of: about, skills, experience entries,
    project cards, education entries, contact items
  - Load `animations.js` in `base.njk` with `defer` attribute
  - **Done when:** All sections animate in as user scrolls; hero visible immediately (no animation on hero)

---

### Phase 18 — SEO, Meta Tags & Structured Data

- [X] **18.1** Add `<title>` and `<meta description>` to `base.njk`
  - `<title>{{ site.name }} — {{ site.title }}</title>`
  - `<meta name="description" content="{{ site.description }}">`
  - `<link rel="canonical" href="{{ site.siteUrl }}">`
  - **Done when:** Correct title and description visible in browser tab and page source

- [X] **18.2** Add Open Graph meta tags to `base.njk`
  - `og:title`, `og:description`, `og:image`, `og:url`, `og:type: website`
  - All populated from `site.json`
  - **Done when:** OG tags present; verify with [Open Graph Debugger](https://developers.facebook.com/tools/debug/)

- [X] **18.3** Add Twitter Card meta tags to `base.njk`
  - `twitter:card: summary_large_image`, `twitter:site`, `twitter:title`, `twitter:description`, `twitter:image`
  - **Done when:** Twitter card tags present; verify with [Twitter Card Validator](https://cards-dev.twitter.com/validator)

- [X] **18.4** Add JSON-LD Person structured data to `base.njk`
  - `<script type="application/ld+json">` in `<head>` with the Person schema from Section 8
  - `knowsAbout`: array of skill names from `site.json` or hardcoded top skills
  - **Done when:** JSON-LD is valid; tested with [Google Rich Results Test](https://search.google.com/test/rich-results)

- [X] **18.5** Add `robots.txt` and generate `sitemap.xml`
  - Create `src/robots.txt` (passthrough copied): `User-agent: * \nAllow: /\nSitemap: {{ site.siteUrl }}/sitemap.xml`
  - Create `src/sitemap.njk` with `permalink: /sitemap.xml` outputting XML with the site URL and last-modified date
  - **Done when:** `/robots.txt` and `/sitemap.xml` accessible after deployment; sitemap contains the site URL

---

### Phase 19 — Performance Optimisation

- [X] **19.1** Optimise profile photo
  - Resize `profile.jpg` to max 600px × 600px if larger (use any image tool)
  - Compress to ≤ 150KB
  - Create a WebP version (`profile.webp`) using a conversion tool (e.g., `cwebp`, Squoosh, or online converter)
  - Update `hero.njk` to use `<picture>`: WebP source + JPEG fallback
  - **Done when:** WebP served to supporting browsers; photo file ≤ 150KB; hero image loads quickly

- [X] **19.2** Optimise font loading
  - Verify Google Fonts URL includes `&display=swap`
  - Profile photo `<img>` tag: add `loading="eager"` (it's LCP, should not be lazy-loaded)
  - All other images below the fold: `loading="lazy"`
  - **Done when:** Inter font loads without layout shift; no CLS from font loading

- [X] **19.3** Load JavaScript files with `defer`
  - All `<script>` tags in `base.njk` (except the inline theme initialisation) use `defer` attribute
  - **Done when:** No render-blocking JavaScript; scripts load after HTML parsing

---

### Phase 20 — Accessibility Audit

- [X] **20.1** Audit ARIA landmarks and semantic structure
  - Open axe DevTools browser extension on the deployed site
  - Verify: `<header>`, `<nav aria-label>`, `<main id="main-content">`, `<footer>` all present
  - Each `<section>` has either `aria-label` or is preceded by a heading
  - **Done when:** Zero axe landmark violations

- [X] **20.2** Audit colour contrast
  - Check all text/background combinations in both light and dark mode using browser DevTools or Colour Contrast Analyser
  - Normal text: ≥ 4.5:1; large text (≥ 18px bold or ≥ 24px regular): ≥ 3:1
  - Fix any failing combinations by adjusting token values
  - **Done when:** All text passes contrast requirements in both themes

- [X] **20.3** Audit keyboard navigation and focus indicators
  - Tab through the entire page — verify: skip link appears first, all links/buttons reachable, no focus traps
  - Focus ring must be visible on every interactive element (nav links, toggle, cards with links)
  - Hamburger menu must be fully keyboard-operable (open, navigate links, close with Escape)
  - **Done when:** Full keyboard navigation works without issues; focus rings clearly visible

---

### Phase 21 — QA & Lighthouse

- [X] **21.1** Run Lighthouse on deployed site — Performance
  - Run from Chrome DevTools → Lighthouse on the production GitHub Pages URL (not localhost)
  - Fix top issues until Performance ≥ 80 (typically: image size, render-blocking, unused CSS)
  - **Done when:** Lighthouse Performance score ≥ 80

- [X] **21.2** Run Lighthouse — Accessibility, Best Practices, SEO
  - Address any failures in each category
  - **Done when:** Accessibility ≥ 80, Best Practices ≥ 80, SEO ≥ 80

- [X] **21.3** Cross-browser testing
  - Open deployed site in Chrome, Firefox, Safari, Edge (desktop)
  - Check: layout, dark mode toggle, animations, hover effects, nav
  - Fix any browser-specific issues
  - **Done when:** Site renders correctly in all four browsers with no console errors

- [X] **21.4** Mobile device testing
  - Test on iOS Safari and Android Chrome (real devices or simulators)
  - Verify: hamburger menu, touch targets ≥ 44px, no horizontal overflow, readable text, hero layout
  - **Done when:** Site is fully usable on both mobile platforms

---

### Phase 22 — Custom Domain Reference (Documentation Only)

- [X] **22.1** Create `CUSTOM_DOMAIN_GUIDE.md`
  - **Step 1 — Purchase a domain:**
    Recommended registrars: Cloudflare Registrar (at-cost), Namecheap, or Google Domains.
    Suggested domain: `nichiporovich.dev` or `nichiporovich.com` (check availability).
  - **Step 2 — Configure DNS at registrar:**
    Add 4 `A` records pointing to GitHub Pages IP addresses:
    ```
    @ A  185.199.108.153
    @ A  185.199.109.153
    @ A  185.199.110.153
    @ A  185.199.111.153
    ```
    Add 1 `CNAME` record for `www`:
    ```
    www CNAME CroixANI.github.io.
    ```
  - **Step 3 — Add CNAME file to repository:**
    Create `src/CNAME` (passthrough-copied): one line with the domain, e.g. `nichiporovich.dev`
    Commit and push.
  - **Step 4 — Configure GitHub Pages:**
    Repository → Settings → Pages → Custom domain → enter your domain → Save.
    Check "Enforce HTTPS" (available after DNS propagation, ~10–60 minutes).
  - **Step 5 — Verify:**
    Visit `https://your-domain.com` — should load the CV site with a valid SSL certificate.
    Verify `www.your-domain.com` also works (redirects to apex or vice versa).
  - **Step 6 — Update `siteUrl` in `src/_data/site.json`** and `sitemap.xml` to the new domain.
  - **Done when:** Guide documents all 6 steps accurately with correct IP addresses and file locations

---

## 15. Summary Stats

| Metric | Value |
|---|---|
| Total tasks | 61 |
| Phases | 22 |
| Markdown content files | 17 (3 experience + 5 projects + 1 education + 8 certs + about + skills + contact) |
| Nunjucks components | 9 |
| CSS files | 15 |
| JS files | 3 |
| Estimated build time | ~3 minutes per phase average |

---

*SPEC.md complete. Developer role may begin at task 0.1.*
