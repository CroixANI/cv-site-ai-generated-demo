// nav.js — OP_TERMINAL navigation controller
// 1. Sidebar/Mobile active-section tracker (IntersectionObserver)
// 2. Mobile menu toggle logic

function buildNavMap() {
  const map = new Map();
  // Target both sidebar and mobile nav links
  document.querySelectorAll('.sidebar-nav-link, .mobile-nav-link').forEach(function (link) {
    const href = link.getAttribute('href');
    if (!href) return;
    const hashIndex = href.indexOf('#');
    if (hashIndex === -1) return;
    const id = href.slice(hashIndex + 1);
    if (!id) return;
    if (!map.has(id)) map.set(id, []);
    map.get(id).push(link);
  });
  return map;
}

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
 * Mobile Menu Toggle logic
 */
function initMobileMenu() {
  const topNav     = document.querySelector('.topnav');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav  = document.getElementById('mobile-nav');

  if (!menuToggle || !topNav || !mobileNav) return;

  function toggleMenu(forceClose = false) {
    const isOpening = forceClose ? false : !topNav.classList.contains('nav-open');
    topNav.classList.toggle('nav-open', isOpening);
    menuToggle.setAttribute('aria-expanded', isOpening ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', isOpening ? 'Close menu' : 'Open menu');

    // Prevent scrolling when menu is open on small screens
    if (window.innerWidth <= 1024) {
      document.body.style.overflow = isOpening ? 'hidden' : '';
    }
  }

  menuToggle.addEventListener('click', function() {
    toggleMenu();
  });

  // Close menu when a link is clicked
  mobileNav.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      toggleMenu(true);
    });
  });

  // Close menu on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && topNav.classList.contains('nav-open')) {
      toggleMenu(true);
      menuToggle.focus();
    }
  });

  // Reset overflow if window is resized above mobile breakpoint
  window.addEventListener('resize', function() {
    if (window.innerWidth > 1024 && topNav.classList.contains('nav-open')) {
      toggleMenu(true);
    }
  });
}

function initSectionObserver() {
  const sections = document.querySelectorAll('section[id]');
  if (!sections.length) return;

  const navMap = buildNavMap();
  if (!navMap.size) return;

  // rootMargin biases toward the top half of the viewport so the section the
  // user is actively reading wins, not the one just entering from the bottom.
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        setActiveSection(entry.target.id, navMap);
      }
    });
  }, {
    root:       null,
    rootMargin: '-10% 0px -50% 0px',
    threshold:  0
  });

  sections.forEach(function (section) {
    observer.observe(section);
  });
}

function initNav() {
  initSectionObserver();
  initMobileMenu();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initNav);
} else {
  initNav();
}
