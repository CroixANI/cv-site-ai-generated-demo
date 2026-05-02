// theme.js — OP_TERMINAL theme switcher
// Manages the two-button theme switcher (DARK_TOXIC / LIGHT_PAPER).
// The inline <head> script in base.njk handles FOUC prevention synchronously;
// this file wires button clicks and keeps aria-pressed in sync.

const STORAGE_KEY = 'op_theme';
const DARK_TOXIC  = 'dark-toxic';
const LIGHT_PAPER = 'light-paper';

function getPreferredTheme() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return (stored === DARK_TOXIC || stored === LIGHT_PAPER) ? stored : DARK_TOXIC;
}

// Sets data-theme on <html> — exposed on window so the inline head script can
// call it synchronously (same function signature, zero dependency).
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

function updateThemeButtons(theme) {
  document.querySelectorAll('.theme-btn[data-theme-btn]').forEach(function (btn) {
    btn.setAttribute('aria-pressed', btn.dataset.themeBtn === theme ? 'true' : 'false');
  });
}

function setTheme(theme) {
  applyTheme(theme);
  localStorage.setItem(STORAGE_KEY, theme);
  updateThemeButtons(theme);
}

function wireThemeButtons() {
  document.querySelectorAll('.theme-btn[data-theme-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setTheme(btn.dataset.themeBtn);
    });
  });
}

(function init() {
  const theme = getPreferredTheme();
  applyTheme(theme);
  updateThemeButtons(theme);
}());

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', wireThemeButtons);
} else {
  wireThemeButtons();
}

window.applyTheme = applyTheme; // used by the inline <head> FOUC script
