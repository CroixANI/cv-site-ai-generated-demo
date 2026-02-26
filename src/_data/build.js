// build.js
// Eleventy JavaScript data file — evaluated at build time.
// Exposes {{ build.date }} in all templates as a YYYY-MM-DD string
// (ISO 8601 date-only format, valid for sitemap <lastmod> fields).
//
// Usage in templates:
//   {{ build.date }}   → e.g. "2026-02-26"

module.exports = {
  // toISOString() returns "2026-02-26T..." — split on T and take [0]
  date: new Date().toISOString().split('T')[0],
};
