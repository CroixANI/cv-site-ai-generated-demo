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
  // SECURITY: FOUC SCRIPT HASH FOR CONTENT SECURITY POLICY
  //
  // The inline <script> in base.njk that sets data-theme before first
  // paint must be whitelisted in the CSP without using 'unsafe-inline'.
  // We do this by computing its SHA-256 hash at build time and injecting
  // it into the CSP meta tag via a global template variable.
  //
  // FOUC_SCRIPT is the single source of truth — base.njk renders the
  // script from this variable and references the hash in the CSP, so
  // both stay in sync automatically whenever the script changes.
  // ------------------------------------------------------------------
  const crypto = require('crypto');

  const FOUC_SCRIPT = `(function () {
  try {
    var stored = localStorage.getItem('op_theme');
    var preferred = (stored === 'dark-toxic' || stored === 'light-paper')
      ? stored
      : 'dark-toxic';
    document.documentElement.setAttribute('data-theme', preferred);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark-toxic');
  }
}());`;

  // The font preload link uses an inline onload attribute to swap rel from
  // "preload" to "stylesheet" once the CSS is downloaded. CSP normally blocks
  // inline event handlers, but 'unsafe-hashes' allows whitelisting a specific
  // handler by its SHA-256 hash without enabling 'unsafe-inline' globally.
  const FONT_ONLOAD_HANDLER = `this.onload=null;this.rel='stylesheet'`;

  const foucScriptHash = 'sha256-' + crypto
    .createHash('sha256')
    .update(FOUC_SCRIPT)
    .digest('base64');

  const fontOnloadHash = 'sha256-' + crypto
    .createHash('sha256')
    .update(FONT_ONLOAD_HANDLER)
    .digest('base64');

  eleventyConfig.addGlobalData('foucScript', FOUC_SCRIPT);
  eleventyConfig.addGlobalData('foucScriptHash', foucScriptHash);
  eleventyConfig.addGlobalData('fontOnloadHash', fontOnloadHash);

  // ------------------------------------------------------------------
  // POST-BUILD: CSS BUNDLE + COMMENT STRIP  (task 21.1 — performance)
  //
  // Problem: styles.css uses @import for 14 separate CSS files.
  //   - Each @import = one additional HTTP request.
  //   - 14 extra requests + parse-then-fetch delay hurts FCP score.
  //   - All CSS files contain extensive documentation comments that
  //     account for ~70% of the raw file size.
  //
  // Solution (eleventy.after hook — runs after every build):
  //   1. Read _site/css/styles.css (the entry point with @import lines).
  //   2. Recursively resolve every @import url("...") by reading and
  //      inlining the referenced file's content. Flat chain only so no
  //      risk of circular imports — safe for a direct search/replace.
  //   3. Strip all /* ... */ block comments from the bundled result.
  //   4. Collapse consecutive blank lines to at most one blank line.
  //   5. Write the single bundled output back to styles.css.
  //   6. Log before/after sizes to confirm savings.
  //
  // Result: one HTTP request, zero @import overhead, ~70% smaller CSS.
  // Source files remain commented for developer readability.
  // ------------------------------------------------------------------
  eleventyConfig.on('eleventy.after', async () => {
    const fs   = require('fs');
    const path = require('path');

    const outDir = '_site/css';
    const entry  = path.join(outDir, 'styles.css');

    // Guard: skip if entry doesn't exist (e.g. during isolated tests).
    if (!fs.existsSync(entry)) return;

    // --- Step 1: Resolve @import url("...") references recursively ---
    // Replaces each @import with the full content of the referenced file.
    // Handles both quoted and unquoted url() forms.
    // Falls back to leaving unresolvable imports in place (safe degradation).
    function resolveImports(cssContent, baseDir) {
      return cssContent.replace(
        /@import\s+url\(["']?([^"')]+)["']?\)\s*;?/g,
        function (match, importPath) {
          const fullPath = path.resolve(baseDir, importPath);
          try {
            const content = fs.readFileSync(fullPath, 'utf8');
            // Recurse in case an imported file has its own @imports.
            return resolveImports(content, path.dirname(fullPath));
          } catch (e) {
            // File not found — leave the @import statement as-is.
            return match;
          }
        }
      );
    }

    // --- Step 2: Strip block comments and collapse blank lines ---
    // /* ... */ comments are stripped (documentation, not live CSS).
    // Collapsing blank lines keeps the file somewhat readable during
    // development without bloating it with comment whitespace.
    function stripComments(css) {
      return css
        .replace(/\/\*[\s\S]*?\*\//g, '')   // remove /* ... */ comments
        .replace(/\n{3,}/g, '\n\n')          // collapse 3+ blank lines → 2
        .replace(/^\s*\n/gm, '')             // remove lines that are only whitespace
        .trim();
    }

    // --- Run the pipeline ---
    const entryContent = fs.readFileSync(entry, 'utf8');

    // Count total source CSS size before bundling (all files in _site/css).
    let totalSourceBytes = 0;
    function countDir(dir) {
      fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
        if (e.isDirectory()) {
          countDir(path.join(dir, e.name));
        } else if (e.name.endsWith('.css')) {
          totalSourceBytes += fs.statSync(path.join(dir, e.name)).size;
        }
      });
    }
    countDir(outDir);

    const bundled = resolveImports(entryContent, outDir);
    const final   = stripComments(bundled);

    fs.writeFileSync(entry, final, 'utf8');

    const finalBytes    = Buffer.byteLength(final, 'utf8');
    const savedPct      = Math.round((1 - finalBytes / totalSourceBytes) * 100);
    // Count @import statements in the ORIGINAL entry to show how many
    // requests were eliminated (each @import = 1 extra HTTP request).
    const importCount   = (entryContent.match(/@import/g) || []).length;
    console.log(
      `[CSS bundle] ${totalSourceBytes.toLocaleString()}B across ${importCount + 1} files → ` +
      `${finalBytes.toLocaleString()}B single file ` +
      `(${savedPct}% smaller, ${importCount} fewer HTTP requests)`
    );
  });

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

  // CNAME file for GitHub Pages custom domain (task 22.1).
  // The file does not exist in the repo by default — it must be created
  // by the developer when a custom domain is configured, following the
  // steps in CUSTOM_DOMAIN_GUIDE.md. Eleventy will copy it to _site/CNAME
  // automatically once the file exists in src/.
  eleventyConfig.addPassthroughCopy("src/CNAME");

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
  // Sorted by date (parsed from filename YYYY-MM-DD) descending.
  // Rendered by src/_includes/components/projects.njk (task 12.1).
  eleventyConfig.addCollection("projects", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/content/projects/*.md")
      .sort((a, b) => b.date - a.date)
  );

  // pets — personal side projects, most recent first.
  // Sorted by date (parsed from filename YYYY-MM-DD) descending.
  // Rendered by src/pets.njk.
  eleventyConfig.addCollection("pets", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/content/pets/*.md")
      .sort((a, b) => b.date - a.date)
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
