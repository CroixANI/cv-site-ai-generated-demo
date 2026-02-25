/**
 * theme.js
 * Dark / light mode toggle for the CV site.
 *
 * Design: Variant A — Code Native (cv-designs/Designs.pen)
 * Toggling between light (#FFFFFF bg) and dark (#0F172A bg) themes.
 *
 * How it works:
 *   1. On every page load the module reads the user's stored preference from
 *      localStorage. If nothing is stored it falls back to the OS-level
 *      prefers-color-scheme media query. The resolved theme is applied to
 *      <html data-theme="..."> so tokens.css / dark-mode.css take effect.
 *
 *   2. toggleTheme() flips the active theme, persists the new value to
 *      localStorage, and updates the toggle button's icon and aria-label so
 *      keyboard / screen-reader users always know the current state.
 *
 *   3. applyTheme() is exposed on window so the inline <head> script added
 *      in task 5.2 can call the same logic synchronously (preventing FOUC).
 *
 * Responsibilities by task:
 *   5.1 (this file) — init, applyTheme, toggleTheme, getPreferredTheme
 *   5.2             — inline <head> snippet that calls applyTheme() synchronously
 *   5.3             — wires the nav toggle button click to toggleTheme()
 *
 * No dependencies. Loaded with `defer` in base.njk (task 4.7 placeholder).
 */

/* ============================================================
   CONSTANTS
   ============================================================ */

/** localStorage key used to persist the user's manual choice. */
const STORAGE_KEY = 'theme';

/** Valid theme values — map to the CSS [data-theme] selectors. */
const THEMES = {
  LIGHT: 'light',
  DARK:  'dark'
};

/* ============================================================
   CORE HELPERS
   ============================================================ */

/**
 * getPreferredTheme
 * Returns the theme the page should display on load.
 * Priority: localStorage override → OS prefers-color-scheme → light.
 *
 * @returns {'light'|'dark'}
 */
function getPreferredTheme() {
  const stored = localStorage.getItem(STORAGE_KEY);

  // 1. Honour the user's explicit manual choice if it exists and is valid.
  if (stored === THEMES.LIGHT || stored === THEMES.DARK) {
    return stored;
  }

  // 2. No stored preference — follow the OS setting.
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return THEMES.DARK;
  }

  // 3. Default to light.
  return THEMES.LIGHT;
}

/**
 * applyTheme
 * Sets data-theme on <html> so CSS tokens activate the correct palette.
 * Also exposed on window so the inline <head> script (task 5.2) can call
 * it synchronously before CSS renders, preventing any flash.
 *
 * @param {'light'|'dark'} theme
 */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

/**
 * updateToggleButton
 * Keeps the nav theme toggle button in sync with the active theme.
 * Updates the aria-label and the visible icon (☀️ / 🌙 via data attribute)
 * so the button always describes what will happen on the NEXT click.
 * Task 5.3 adds the click listener; this function handles the visual state.
 *
 * @param {'light'|'dark'} theme — the theme NOW active (not the next one)
 */
function updateToggleButton(theme) {
  // The button is added by nav.njk (task 6.1). Guard against it not existing
  // yet (e.g. when running unit tests or before nav.njk is created).
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  const isDark = theme === THEMES.DARK;

  // aria-label describes the action on click ("Switch to light mode").
  btn.setAttribute(
    'aria-label',
    isDark ? 'Switch to light mode' : 'Switch to dark mode'
  );

  // data-theme-current lets CSS or sibling JS target the button's current state.
  btn.setAttribute('data-theme-current', theme);

  // The SVG icon swap is handled in nav.css via the data-theme-current attribute.
  // We additionally set a text fallback for any plain-text renders.
  btn.setAttribute('title', isDark ? '☀️ Light mode' : '🌙 Dark mode');
}

/* ============================================================
   PUBLIC API
   ============================================================ */

/**
 * toggleTheme
 * Flips the active theme between light and dark, persists the choice to
 * localStorage, and updates the toggle button state.
 * Called by the nav toggle button click listener (task 5.3).
 */
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next    = current === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;

  applyTheme(next);
  localStorage.setItem(STORAGE_KEY, next);
  updateToggleButton(next);
}

/* ============================================================
   INITIALISATION
   Runs once when the deferred script executes (after HTML is parsed).
   At this point the inline <head> script (task 5.2) has already applied
   the theme to prevent FOUC — this call is a belt-and-braces guarantee
   that also handles the case where the inline script is not yet present.
   ============================================================ */

(function init() {
  const theme = getPreferredTheme();
  applyTheme(theme);
  updateToggleButton(theme);

  // Listen for OS-level theme changes during the session (e.g. macOS
  // switching to dark mode automatically at sunset). Only fires if the user
  // has NOT made a manual choice — manual choices are always respected.
  window
    .matchMedia('(prefers-color-scheme: dark)')
    .addEventListener('change', function (event) {
      // Do nothing if the user has a stored manual preference.
      if (localStorage.getItem(STORAGE_KEY)) return;

      const osTheme = event.matches ? THEMES.DARK : THEMES.LIGHT;
      applyTheme(osTheme);
      updateToggleButton(osTheme);
    });
})();

/* ============================================================
   TOGGLE BUTTON WIRING (task 5.3)
   Attaches the click listener to #theme-toggle once the DOM is ready.
   The button is rendered by nav.njk (task 6.1). Using DOMContentLoaded
   means this wiring works regardless of where theme.js is loaded —
   the listener is always attached after the button exists in the DOM.
   ============================================================ */

/**
 * wireToggleButton
 * Finds #theme-toggle and attaches a click listener that calls toggleTheme().
 * Safe to call before nav.njk exists — guards with a null check.
 */
function wireToggleButton() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return; // nav not yet created — will be wired when nav.njk exists

  btn.addEventListener('click', function () {
    toggleTheme();
  });
}

// Wire on DOM ready. theme.js is loaded with `defer` (after HTML is parsed)
// so DOMContentLoaded may have already fired — handle both cases.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', wireToggleButton);
} else {
  wireToggleButton();
}

/* ============================================================
   EXPOSE ON WINDOW
   toggleTheme must be globally accessible so:
     • the nav toggle button can call it (wired above)
     • the inline <head> script (task 5.2) can call applyTheme
       without importing this module
   ============================================================ */

window.toggleTheme = toggleTheme;
window.applyTheme  = applyTheme;  // used by the inline <head> script
