// animations.js
// Scroll-reveal: observe all [data-animate] elements with IntersectionObserver.
// When an element crosses the viewport threshold, add the `is-visible` class,
// which triggers the CSS fade-up transition defined in animations.css.
//
// Key decisions:
//   - threshold: 0.15  — element must be 15% visible before it triggers.
//     Low enough that cards pop in promptly, high enough to avoid triggering
//     elements that are just barely peeking over the fold.
//   - unobserve after trigger — each element only needs to animate once;
//     disconnecting the observer keeps memory tidy on long pages.
//   - prefers-reduced-motion guard — if the user prefers reduced motion,
//     we skip the observer entirely and ensure all [data-animate] elements
//     are immediately visible (animations.css also handles this on the CSS
//     side, but the JS guard is a belt-and-suspenders safety net).

'use strict';

(function initAnimations() {

  // ── Guard: skip observer if user prefers reduced motion.
  // animations.css will show all [data-animate] elements immediately via the
  // @media (prefers-reduced-motion: reduce) block, so no JS action needed.
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReduced.matches) {
    return;
  }

  // ── Guard: skip if IntersectionObserver is not supported (legacy browsers).
  // Elements without is-visible will remain invisible, so we eagerly add the
  // class to every [data-animate] element as a fallback.
  if (!('IntersectionObserver' in window)) {
    document
      .querySelectorAll('[data-animate]')
      .forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  // ── Observer configuration
  // threshold: 0.15 — fire when 15% of the element is in the viewport.
  // rootMargin: '0px' — no extra margin; use the actual viewport edge.
  var observer = new IntersectionObserver(
    function onIntersect(entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        // Add the class that triggers the CSS transition
        entry.target.classList.add('is-visible');

        // Each element only animates once — stop watching it
        observer.unobserve(entry.target);
      });
    },
    {
      threshold:  0.15,
      rootMargin: '0px',
    }
  );

  // ── Observe all elements marked for animation
  document
    .querySelectorAll('[data-animate]')
    .forEach(function (el) { observer.observe(el); });

}());
