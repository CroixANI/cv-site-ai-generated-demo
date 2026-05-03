// theme.js — OP_TERMINAL theme switcher
// Manages the theme switcher (Text-based on Desktop, Icon-based on Tablet/Mobile).
// The inline <head> script in base.njk handles FOUC prevention synchronously.

const STORAGE_KEY = 'op_theme';
const DARK_TOXIC  = 'dark-toxic';
const LIGHT_PAPER = 'light-paper';

function getPreferredTheme() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return (stored === DARK_TOXIC || stored === LIGHT_PAPER) ? stored : DARK_TOXIC;
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

function updateThemeStates(theme) {
  // Update desktop text buttons
  document.querySelectorAll('.theme-btn[data-theme-btn]').forEach(function (btn) {
    btn.setAttribute('aria-pressed', btn.dataset.themeBtn === theme ? 'true' : 'false');
  });

  // Update tablet/mobile icon button aria-label
  const iconBtn = document.getElementById('theme-toggle-icon');
  if (iconBtn) {
    const nextTheme = (theme === DARK_TOXIC) ? 'Light Paper' : 'Dark Toxic';
    iconBtn.setAttribute('aria-label', 'Switch to ' + nextTheme);
  }
}

function setTheme(theme) {
  applyTheme(theme);
  localStorage.setItem(STORAGE_KEY, theme);
  updateThemeStates(theme);
}

function toggleTheme() {
  const current = getPreferredTheme();
  const next = (current === DARK_TOXIC) ? LIGHT_PAPER : DARK_TOXIC;
  setTheme(next);
}

function wireThemeControls() {
  // Wire desktop text buttons
  document.querySelectorAll('.theme-btn[data-theme-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setTheme(btn.dataset.themeBtn);
    });
  });

  // Wire tablet/mobile icon toggle
  const iconBtn = document.getElementById('theme-toggle-icon');
  if (iconBtn) {
    iconBtn.addEventListener('click', toggleTheme);
  }
}

(function init() {
  const theme = getPreferredTheme();
  applyTheme(theme);
  // States will be updated once DOM is ready in wireThemeControls
}());

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    wireThemeControls();
    updateThemeStates(getPreferredTheme());
  });
} else {
  wireThemeControls();
  updateThemeStates(getPreferredTheme());
}

window.applyTheme = applyTheme;
