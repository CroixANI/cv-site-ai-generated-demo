// nav.js — OP_TERMINAL sidebar active-section tracker
// Uses IntersectionObserver to watch all section[id] elements and set the
// .active class on the matching .sidebar-nav-link as the user scrolls.

function buildNavMap() {
  const map = new Map();
  document.querySelectorAll('.sidebar-nav-link').forEach(function (link) {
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

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSectionObserver);
} else {
  initSectionObserver();
}
