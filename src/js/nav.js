/**
 * nav.js
 * Navigation interactivity for the CV site.
 *
 * Design: Variant A — Code Native (cv-designs/Designs.pen)
 *
 * Responsibilities:
 *   Task 6.4 — Hamburger menu (open / close / Escape / click-outside)
 *   Task 6.5 — Smooth scroll + nav offset (done in CSS — base.css)
 *   Task 6.6 — Active section highlighting via IntersectionObserver
 *
 * No dependencies. Loaded with `defer` in base.njk so all DOM elements
 * exist before any code runs.
 *
 * Exported to window for potential external use:
 *   window.openMenu()   — programmatically open the mobile menu
 *   window.closeMenu()  — programmatically close the mobile menu
 */

/* ============================================================
   ELEMENT REFERENCES
   Grabbed once at module load — all functions share these refs.
   Each is null-guarded at point of use so the script is safe
   even if nav.njk hasn't been created yet (e.g. during testing).
   ============================================================ */

const header      = document.querySelector('.site-header');
const menuToggle  = document.getElementById('menu-toggle');
const mobileMenu  = document.getElementById('mobile-menu');
const navLinks    = document.querySelectorAll('.nav__link');
const mobileLinks = document.querySelectorAll('.nav__mobile-link');

/* ============================================================
   TASK 6.4 — HAMBURGER MENU
   ============================================================ */

/**
 * openMenu
 * Opens the mobile navigation menu.
 * - Adds .nav-open to <header> (CSS reveals the panel + animates bars)
 * - Sets aria-expanded="true" on the hamburger button
 * - Sets aria-hidden="false" on the menu panel
 * - Traps nothing — menu is not a modal, users can still scroll/tab
 */
function openMenu() {
  if (!header || !menuToggle || !mobileMenu) return;

  header.classList.add('nav-open');
  menuToggle.setAttribute('aria-expanded', 'true');
  menuToggle.setAttribute('aria-label', 'Close menu');
  mobileMenu.setAttribute('aria-hidden', 'false');
}

/**
 * closeMenu
 * Closes the mobile navigation menu.
 * Reverses all state changes made by openMenu().
 */
function closeMenu() {
  if (!header || !menuToggle || !mobileMenu) return;

  header.classList.remove('nav-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open menu');
  mobileMenu.setAttribute('aria-hidden', 'true');
}

/**
 * isMenuOpen
 * Returns true if the mobile menu is currently open.
 * @returns {boolean}
 */
function isMenuOpen() {
  return header ? header.classList.contains('nav-open') : false;
}

/* --- Hamburger button click -------------------------------- */
if (menuToggle) {
  menuToggle.addEventListener('click', function () {
    isMenuOpen() ? closeMenu() : openMenu();
  });
}

/* --- Close menu when a mobile nav link is clicked ----------
   Clicking a link scrolls to the section — the menu should
   collapse so the user sees the full section content.          */
mobileLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    closeMenu();
  });
});

/* --- Close menu on Escape key ------------------------------ */
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && isMenuOpen()) {
    closeMenu();
    // Return focus to the hamburger button so keyboard users
    // don't lose their position in the page.
    if (menuToggle) menuToggle.focus();
  }
});

/* --- Close menu on click outside the header ---------------- */
document.addEventListener('click', function (event) {
  if (!isMenuOpen()) return;
  // If the click target is outside the site-header, close the menu.
  if (header && !header.contains(event.target)) {
    closeMenu();
  }
});

/* ============================================================
   TASK 6.6 — ACTIVE SECTION HIGHLIGHTING
   Uses IntersectionObserver to watch all <section[id]> elements.
   When a section is ≥40% visible in the viewport, the matching
   nav link (in both desktop and mobile menus) gets:
     - class .active   (CSS applies Indigo colour + weight 500)
     - aria-current="true" (screen readers announce current section)
   All other links have these removed.
   ============================================================ */

/**
 * buildNavMap
 * Returns a Map of { sectionId → [link elements] } so we can
 * efficiently find all links that correspond to a section when
 * the observer fires — without querying the DOM on every callback.
 *
 * @returns {Map<string, Element[]>}
 */
function buildNavMap() {
  const map = new Map();

  // Collect all link elements from both desktop and mobile menus.
  const allLinks = [
    ...document.querySelectorAll('.nav__link'),
    ...document.querySelectorAll('.nav__mobile-link')
  ];

  allLinks.forEach(function (link) {
    // Extract section id from href (e.g. "#experience" → "experience").
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('#')) return;

    const id = href.slice(1); // strip the leading "#"
    if (!map.has(id)) map.set(id, []);
    map.get(id).push(link);
  });

  return map;
}

/**
 * setActiveSection
 * Marks all links for the given sectionId as active and clears all others.
 *
 * @param {string} activeSectionId
 * @param {Map<string, Element[]>} navMap
 */
function setActiveSection(activeSectionId, navMap) {
  navMap.forEach(function (links, id) {
    const isActive = id === activeSectionId;
    links.forEach(function (link) {
      link.classList.toggle('active', isActive);
      link.setAttribute('aria-current', isActive ? 'true' : 'false');
    });
  });
}

/**
 * initSectionObserver
 * Creates and starts the IntersectionObserver.
 * Observes all <section> elements that have an id attribute.
 * Threshold 0.4 means the section must be 40% visible before
 * it is considered "active" — prevents premature activation
 * when the user is between two sections.
 */
function initSectionObserver() {
  // Collect all observable sections.
  const sections = document.querySelectorAll('section[id]');
  if (!sections.length) return;

  const navMap = buildNavMap();
  if (!navMap.size) return;

  // rootMargin "-10% 0px -50% 0px" biases toward the top half of the
  // viewport — the section that the user is "reading" wins, rather than
  // the one just entering at the bottom.
  const observerOptions = {
    root:       null,   // viewport
    rootMargin: '-10% 0px -50% 0px',
    threshold:  0
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      // Only update active state when a section ENTERS the intersection zone.
      // This prevents the outgoing section from briefly clearing the active
      // state as it leaves.
      if (entry.isIntersecting) {
        setActiveSection(entry.target.id, navMap);
      }
    });
  }, observerOptions);

  sections.forEach(function (section) {
    observer.observe(section);
  });
}

// Kick off the observer after DOM is fully ready.
// (nav.js is deferred so DOM is always ready by the time this runs,
// but the guard handles any edge cases.)
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSectionObserver);
} else {
  initSectionObserver();
}

/* ============================================================
   EXPOSE ON WINDOW
   Allow external code to open/close the menu programmatically
   if needed (e.g. a future "back to top" button).
   ============================================================ */

window.openMenu  = openMenu;
window.closeMenu = closeMenu;
