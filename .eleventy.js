// .eleventy.js
// Eleventy configuration for the Aleksandr Nichiporovich CV static site.
//
// Responsibilities of this file (in task order):
//   0.3  — Directory config: input src/, output _site/, templates and engines
//   0.5  — Passthrough copy for assets, CSS, and JS
//   0.6  — Shortcodes: {% year %} and {% yearsOfExperience %}
//   3.x  — Collection definitions for experience, projects, education,
//           certifications, about, skills, contact

module.exports = function (eleventyConfig) {

  // ------------------------------------------------------------------
  // PASSTHROUGH COPY
  // Files in these directories are copied to _site/ unchanged.
  // CSS and JS are served as plain static files — no bundler needed.
  // ------------------------------------------------------------------

  // Profile photo and any future image assets
  eleventyConfig.addPassthroughCopy("src/assets");

  // Plain CSS files — no preprocessing, served directly from /css/
  eleventyConfig.addPassthroughCopy("src/css");

  // Vanilla JS ES module files — served directly from /js/
  eleventyConfig.addPassthroughCopy("src/js");

  // ------------------------------------------------------------------
  // SHORTCODES
  // (Registered in task 0.6 — placeholders left here for structure)
  // ------------------------------------------------------------------

  // ------------------------------------------------------------------
  // COLLECTIONS
  // (Registered in tasks 3.1–3.4)
  // ------------------------------------------------------------------

  // ------------------------------------------------------------------
  // ELEVENTY DIRECTORY AND ENGINE CONFIGURATION
  // ------------------------------------------------------------------
  return {
    // All source files live under src/
    // This prevents Eleventy from picking up root-level .md files
    // such as SPEC.md, REQUIREMENTS.md, and original-cv.md.
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",  // relative to input
      data: "_data",          // relative to input
    },

    // Process .md files through Nunjucks first, then the markdown parser.
    // This allows {% shortcodes %} and {{ variables }} inside markdown content.
    markdownTemplateEngine: "njk",

    // Process .html files through Nunjucks (allows template tags in HTML).
    htmlTemplateEngine: "njk",

    // Template formats Eleventy will process.
    // "njk" = Nunjucks layout/component files
    // "md"  = Markdown content files
    // "html"= Plain HTML files (processed through Nunjucks engine above)
    templateFormats: ["njk", "md", "html"],
  };
};
