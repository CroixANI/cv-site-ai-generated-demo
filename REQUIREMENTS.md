# REQUIREMENTS.md
# CV Static Website — Requirements Document

**Version:** 1.0
**Date:** 2026-02-18
**Prepared by:** Requirements Analyst
**For:** Solution Architect

---

## 1. Project Overview

### 1.1 Purpose
This project is a personal CV static website for Aleksandr Nichiporovich, a Principal Software Engineer specializing in Microsoft technologies. The primary goal is to support an active job search by presenting a compelling, professional profile to recruiters and technical hiring managers. The site must allow a visitor to quickly assess Aleksandr's seniority, technology stack, and career trajectory, and make it easy to initiate contact.

### 1.2 Target Audience
- **Primary:** Recruiters and technical hiring managers at software companies
- **Secondary:** Potential colleagues or collaborators discovering the profile via LinkedIn or GitHub sharing

### 1.3 Success Criteria
- A recruiter or hiring manager can assess the candidate's seniority and specialization within 60 seconds of landing on the page
- Site achieves a Lighthouse score of **80+** across Performance, Accessibility, Best Practices, and SEO
- The site is fully usable on mobile, tablet, and desktop devices
- The page loads correctly and renders well when shared as a link on LinkedIn and Twitter (Open Graph preview)

---

## 2. Owner Profile

| Field | Value |
|---|---|
| Name | Aleksandr Nichiporovich |
| Current Title | Principal Software Engineer at Luware |
| Tagline | *"Microsoft-stack engineer specializing in cloud-native architecture and enterprise content management"* |
| Years of Experience | 19+ years (since December 2006) — dynamically calculated |
| Key Domains | Backend development, Microsoft Azure cloud, enterprise content & document management, SaaS |
| Contact Email | a.nichiporovich@gmail.com |
| LinkedIn | https://www.linkedin.com/in/nichiporovicha/ |
| Twitter / X | https://x.com/NichiporovichA |
| GitHub | https://github.com/CroixANI |

---

## 3. Content Requirements

### 3.1 Required Sections
All sections appear on a single page with anchor-based navigation.

- **Hero / Introduction** — Full name, current title, tagline, professional photo (`./assets/profile.jpg`), and quick links (email, LinkedIn, Twitter/X, GitHub)
- **About Me** — Short professional bio drawn from `original-cv.md`. Highlights 19+ years of .NET expertise, Microsoft ecosystem specialization, team leadership, and enterprise content management focus. Years of experience displayed as a dynamically calculated value (`current year − 2006`)
- **Skills & Technologies** — Weighted tag cloud where visual size/weight of each tag reflects frequency and depth of use across the career. Tags sourced and weighted from `original-cv.md` project history
- **Work Experience** — Vertical timeline layout. Each entry shows: company name, role/title, date range, location, and key responsibilities/achievements as bullet points
- **Projects / Portfolio** — Card grid layout. Each card shows: project name, short description, technologies used (as small tags), and time period. Content sourced from `original-cv.md`
- **Education & Certifications** — Simple list. Includes: BSUIR degree (2001–2006, Computer Systems and Networks) and certifications (ASP.NET MVC 2015, React Development 2020)
- **Contact** — Section with direct links only: Email, LinkedIn, Twitter/X. No contact form

### 3.2 Content Assets Available
- [x] Professional photo — `./assets/profile.jpg`
- [ ] Logo / personal brand assets — **None** (to be designed from scratch)
- [x] Written bio — available in `original-cv.md`
- [x] Work experience details — available in `original-cv.md`
- [x] Project descriptions — available in `original-cv.md` (5 projects)
- [ ] Testimonials / recommendations — **Not included in v1**
- [ ] Downloadable PDF CV — **Deferred to v2**

### 3.3 Source Files
| File | Purpose |
|---|---|
| `original-cv.md` | Master content source: bio, experience, projects, education, certifications, skills |
| `assets/profile.jpg` | Professional photo for hero section |

---

## 4. Design Requirements

### 4.1 Visual Style
Minimal, clean, and professional. Light background (white or very light gray). Strong typographic hierarchy with clear section separation. Subtle card-based or timeline layouts. Professional accent color (blue tones, consistent with reference sites). Subtle hover and scroll animations only — no heavy transitions or decorative graphics. The overall feel should be content-first: a recruiter's eye goes immediately to the information, not the decoration.

**Design reference images reviewed:** `bunny.jpg`, `capella.jpeg`, `cv-home.png`, `example1.jpeg` (all in `./cv-designs/`)
**Reference sites:** https://ansubkhan.com/ and https://spectreconsole.net/

### 4.2 Branding
| Element | Value |
|---|---|
| Primary Color | TBD — professional blue tone recommended (e.g., `#2563EB` or similar) |
| Secondary Color | TBD — neutral gray for text and borders |
| Background | White or very light gray (`#F9FAFB` or `#FFFFFF`) |
| Font (headings) | TBD — clean sans-serif (e.g., Inter, DM Sans, or similar) |
| Font (body) | TBD — readable sans-serif, same family or complementary |
| Logo | No — name as text only |

### 4.3 Dark Mode
**Required.** A toggle button allows manual switching. On first load, the site **automatically detects the user's OS/browser preference** via the `prefers-color-scheme` CSS media query and applies the appropriate theme. Dark mode must use a dark (not black) background and maintain sufficient contrast for accessibility.

### 4.4 Reference Sites
- https://ansubkhan.com/ — centered single-column layout, neutral grays, clean typography, experience timeline with dots, subtle hover animations
- https://spectreconsole.net/ — clean hierarchy, intelligent dark/light mode switching, well-organized navigation, easy to scan

### 4.5 Design Constraints
- **No** dark background as the default/only option
- **No** overly flashy or attention-seeking animations
- **No** heavy graphics, large decorative images, or video backgrounds
- **No** cluttered multi-column layouts that reduce readability

---

## 5. Functional Requirements

### 5.1 Feature List

| ID | Feature | Priority | Notes |
|---|---|---|---|
| F-01 | Responsive layout (mobile / tablet / desktop) | Must Have | Adaptive, not just scaled |
| F-02 | Single-page layout with anchor navigation | Must Have | Smooth scroll between sections |
| F-03 | Hero section with profile photo | Must Have | Photo: `./assets/profile.jpg` |
| F-04 | Weighted skills tag cloud | Must Have | Tag size reflects depth/frequency of use |
| F-05 | Work experience timeline | Must Have | Vertical timeline, reverse-chronological |
| F-06 | Project cards | Must Have | Description, tech tags, time period per card |
| F-07 | Contact links (email, LinkedIn, Twitter/X) | Must Have | No form — links only |
| F-08 | Dark mode toggle + system preference detection | Must Have | `prefers-color-scheme` on first load |
| F-09 | Dynamic years of experience | Must Have | Calculated at build time: `current year − 2006` |
| F-10 | Open Graph meta tags | Must Have | LinkedIn and Twitter/X sharing previews |
| F-11 | JSON-LD Person structured data | Must Have | For Google indexability |
| F-12 | Sitemap.xml + robots.txt | Must Have | SEO essentials |
| F-13 | Subtle hover and scroll animations | Should Have | Tasteful, not distracting |
| F-14 | Smooth scroll navigation | Should Have | Native CSS or minimal JS |
| F-15 | Downloadable PDF CV | Won't Have (v1) | Deferred to v2 — auto-generated on build |
| F-16 | Project filtering by technology tag | Won't Have (v1) | Deferred to v2 |
| F-17 | Analytics integration | Won't Have (v1) | Not needed |
| F-18 | AI cover letter / tailored CV generator | Won't Have (v1) | Deferred to v2/v3 |
| F-19 | Multilingual support | Won't Have (v1) | English only in v1 |

### 5.2 Navigation Structure
Single-page application with anchor links. Sticky or fixed top navigation bar with links to each section:

```
[Name/Logo] .... [About] [Skills] [Experience] [Projects] [Education] [Contact] [🌙 Dark Mode Toggle]
```

On mobile: hamburger menu or collapsed navigation.

### 5.3 Interactions & Animations
- **Scroll:** Subtle fade-in or slide-up as sections enter the viewport
- **Hover on project cards:** Gentle elevation or border highlight
- **Hover on skill tags:** Slight scale or color shift
- **Dark mode toggle:** Smooth theme transition (CSS transition on background/color)
- **Navigation links:** Smooth scroll to anchors
- All animations must respect `prefers-reduced-motion` media query

---

## 6. Technical Requirements

### 6.1 Technology Stack

| Layer | Choice | Notes |
|---|---|---|
| Static Site Generator | **Eleventy (11ty)** | Recommended. Best markdown support, low config, no framework lock-in, JS-based (familiar ecosystem), ideal for per-project markdown structure |
| Styling | TBD — Tailwind CSS or plain CSS/SCSS | Tailwind recommended for rapid utility styling; SA to confirm |
| JavaScript | Vanilla JS | Minimal JS for dark mode toggle, scroll animations, dynamic year calculation |
| CMS | None | Content managed directly via markdown files and git |
| Build Tool | Eleventy built-in | No additional bundler needed unless Tailwind requires it |
| Version Control | Git / GitHub | Repository already exists |

### 6.2 Content Architecture
Future-ready markdown structure (to be designed by SA):
```
/content
  /experience
    luware.md
    notime.md
    itransition.md
  /projects
    luware-project.md
    notime-project.md
    defibrillator-database.md
    work-permit-system.md
    student-loans.md
  /education
    bsuir.md
  /certifications
    aspnet-mvc.md
    react-development.md
  about.md
  contact.md
```

### 6.3 Hosting & Deployment

| Item | Value |
|---|---|
| Hosting Platform | GitHub Pages |
| Custom Domain | Not yet — TBD. **Solution Architect must include a guide** on acquiring a custom domain and configuring it for GitHub Pages (DNS settings, CNAME file) |
| CI/CD | GitHub Actions — auto-build and deploy on push to `main` branch |
| Branch Strategy | TBD — SA to recommend (e.g., `main` = production, `develop` = staging) |

### 6.4 Performance Targets
- Lighthouse Performance: ≥ 80
- Lighthouse Accessibility: ≥ 80
- Lighthouse Best Practices: ≥ 80
- Lighthouse SEO: ≥ 80
- Target: fully static output, no client-side rendering overhead

---

## 7. Non-Functional Requirements

### 7.1 Accessibility
- **Standard:** WCAG 2.1 AA compliance
- All images must have descriptive `alt` attributes
- Sufficient color contrast in both light and dark modes (minimum 4.5:1 ratio for normal text)
- Full keyboard navigability (tab order, focus indicators)
- Respect `prefers-reduced-motion` for all animations
- Semantic HTML elements (`<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`, etc.)

### 7.2 Browser & Device Support

| Browser / Device | Support Level |
|---|---|
| Chrome (latest 2 versions) | Full |
| Firefox (latest 2 versions) | Full |
| Safari (latest 2 versions) | Full |
| Edge (latest 2 versions) | Full |
| iOS Safari (latest 2 versions) | Full |
| Android Chrome (latest 2 versions) | Full |
| Internet Explorer | Not supported |

**Responsive breakpoints:** Mobile (< 768px), Tablet (768px–1024px), Desktop (> 1024px)

### 7.3 SEO Requirements
- `<title>` and `<meta description>` tags
- **Open Graph tags:** `og:title`, `og:description`, `og:image`, `og:url` — for LinkedIn and Twitter/X link previews
- **Twitter Card meta tags**
- **JSON-LD structured data:** `Person` schema including name, job title, email, LinkedIn URL, skills
- `sitemap.xml` — auto-generated by Eleventy plugin
- `robots.txt` — allow all indexing
- Canonical URL tag

### 7.4 Internationalization
- **v1:** English only
- **Future:** Multilingual support to be considered in v2 (architecture should not prevent adding languages later — SA to note this constraint)

---

## 8. Constraints & Assumptions

### 8.1 Constraints
- The site must be **fully static** — no server-side code, no database
- Must be deployable on **GitHub Pages** (free tier)
- Must work without a custom domain initially (GitHub Pages subdomain acceptable for v1)
- No paid third-party services in v1 (no CMS, no analytics platform)
- Owner will manage all content updates directly via markdown files and git — no visual editor required

### 8.2 Assumptions
- All content (bio, work experience, projects, education, certifications) is available in `original-cv.md` and ready for use
- Professional photo (`./assets/profile.jpg`) is available and suitable for use without cropping or editing
- Owner will provide Twitter/X and GitHub handles before development begins
- Owner will define skill weights (most used → least used) before the tag cloud is built, or approve an initial weighting derived from project history
- A custom domain will be purchased separately — outside the scope of v1 development but documented for reference

---

## 9. Open Questions / TBDs

| # | Question | Owner | Priority |
|---|---|---|---|
| 1 | ~~What is the Twitter/X handle?~~ **Resolved:** https://x.com/NichiporovichA | Aleksandr | ✅ Done |
| 2 | ~~What is the GitHub handle/profile URL?~~ **Resolved:** https://github.com/CroixANI | Aleksandr | ✅ Done |
| 3 | ~~Confirm skill weights for the tag cloud~~ **Resolved:** Weights to be derived algorithmically from project history in `original-cv.md` | Aleksandr | ✅ Done |
| 4 | ~~Confirm primary accent color~~ **Resolved:** Fully delegated to Solution Architect | Aleksandr | ✅ Done |
| 5 | ~~Confirm font choices~~ **Resolved:** Fully delegated to Solution Architect | Aleksandr | ✅ Done |
| 6 | Custom domain — has one been purchased or is a target domain name in mind? | Aleksandr | Before v1 launch |
| 7 | Should the `og:image` (social sharing preview image) be the profile photo or a custom banner? | Aleksandr | Before SEO implementation |
| 8 | Framework confirmation — SA to validate Eleventy (11ty) choice vs. Jekyll given GH Pages native support | Solution Architect | During planning |

---

## 10. Out of Scope (v1)

The following features are explicitly excluded from v1 and planned for future versions:

| Feature | Target Version |
|---|---|
| Downloadable PDF CV (auto-generated on build) | v2 |
| Project filtering by technology tag (interactive tag cloud) | v2 |
| Custom domain setup | v1 launch / post-launch |
| Analytics integration (Plausible, Google Analytics, etc.) | v2 |
| Multilingual support (e.g., English + Russian) | v2 |
| AI-assisted cover letter and tailored CV PDF generator | v2 / v3 |
| Blog or articles section | v3+ |
| Testimonials / recommendations section | v3+ |
| Contact form (vs. contact links) | TBD |

---

## 11. Reference Assets

| Asset | Location | Notes |
|---|---|---|
| Existing CV content | `./original-cv.md` | Master content source |
| Profile photo | `./assets/profile.jpg` | Hero section image |
| Design references | `./cv-designs/` | 5 reference images reviewed |
| Reference site 1 | https://ansubkhan.com/ | Layout and typography inspiration |
| Reference site 2 | https://spectreconsole.net/ | Dark mode UX and navigation inspiration |

---

*Document ends. Ready for Solution Architect review.*
