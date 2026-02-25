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
  // Both shortcodes are evaluated at build time — the output is a
  // plain number baked into the generated HTML. No runtime JS needed.
  // ------------------------------------------------------------------

  // {% year %} — outputs the current 4-digit year.
  // Used in the footer: "© {% year %} Aleksandr Nichiporovich"
  eleventyConfig.addShortcode("year", () => `${new Date().getFullYear()}`);

  // {% yearsOfExperience %} — outputs years since December 2006 (career start).
  // Used in the About section bio: "With over {% yearsOfExperience %} years…"
  // experienceStartYear is also stored in src/_data/site.json (task 2.1) for
  // reference, but the calculation lives here to keep it in one place.
  eleventyConfig.addShortcode(
    "yearsOfExperience",
    () => `${new Date().getFullYear() - 2006}`
  );

  // ------------------------------------------------------------------
  // COLLECTIONS
  // All content files use permalink:false (via src/content/content.json)
  // so they never generate standalone pages — they are only accessible
  // as collection items consumed by the index.njk template.
  // ------------------------------------------------------------------

  // experience — work history entries, most recent first.
  // Sorted by frontmatter `order` ascending: order:1 = most recent.
  // Rendered by src/_includes/components/experience.njk (task 11.1).
  eleventyConfig.addCollection("experience", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/content/experience/*.md")
      .sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99))
  );

  // projects — portfolio cards, most recent first.
  // Sorted by frontmatter `order` ascending: order:1 = most recent.
  // Rendered by src/_includes/components/projects.njk (task 12.1).
  eleventyConfig.addCollection("projects", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/content/projects/*.md")
      .sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99))
  );

  // education — academic qualifications.
  // Sorted by frontmatter `order` ascending (only 1 entry in v1: BSUIR).
  // Rendered by src/_includes/components/education.njk (task 13.1).
  eleventyConfig.addCollection("education", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/content/education/*.md")
      .sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99))
  );

  // certifications — professional certificates, most recent first.
  // Sorted by frontmatter `date` (ISO 8601) DESCENDING so the newest
  // cert (React Dev, Aug 2020) appears first in the rendered list.
  // Dates without a value fall to the end via the "0" fallback.
  // Rendered by src/_includes/components/education.njk (task 13.1).
  eleventyConfig.addCollection("certifications", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/content/certifications/*.md")
      .sort((a, b) => {
        const dateA = a.data.date ? new Date(a.data.date).getTime() : 0;
        const dateB = b.data.date ? new Date(b.data.date).getTime() : 0;
        return dateB - dateA; // descending: newest first
      })
  );

  // ------------------------------------------------------------------
  // SINGLETON COLLECTIONS
  // Each of the following globs a single .md file.
  // Access in templates via: (collections.about | first).content
  // or (collections.skills | first).data.skills etc.
  // ------------------------------------------------------------------

  // about — professional bio text (rendered markdown body).
  // Used in src/_includes/components/about.njk (task 9.1).
  // Access body: (collections.about | first).content
  eleventyConfig.addCollection("about", (collectionApi) =>
    collectionApi.getFilteredByGlob("src/content/about.md")
  );

  // skills — weighted tag cloud data in frontmatter.
  // Used in src/_includes/components/skills.njk (task 10.1).
  // Access data: (collections.skills | first).data.skills  → [{name, weight}]
  eleventyConfig.addCollection("skills", (collectionApi) =>
    collectionApi.getFilteredByGlob("src/content/skills.md")
  );

  // contact — social/contact links stored in frontmatter.
  // Used in src/_includes/components/contact.njk (task 14.1).
  // Access data: (collections.contact | first).data  → {email, linkedin, …}
  eleventyConfig.addCollection("contact", (collectionApi) =>
    collectionApi.getFilteredByGlob("src/content/contact.md")
  );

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

    // Path prefix — used by the built-in `url` filter in templates.
    // Set ELEVENTY_PATH_PREFIX in the environment to serve from a subdirectory
    // (e.g. GitHub Pages repo sites: /cv-site-ai-generated-demo/).
    // Leave unset (or set to /) for custom domains and root deployments.
    // Usage in templates: {{ '/css/styles.css' | url }}
    pathPrefix: process.env.ELEVENTY_PATH_PREFIX || "/",
  };
};
