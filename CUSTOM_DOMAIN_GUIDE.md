# Custom Domain Guide

Connect a personal domain (e.g. `nichiporovich.dev`) to the CV site hosted on GitHub Pages.

> **Time required:** ~30 minutes of active work + up to 60 minutes for DNS propagation.
> **Cost:** Domain registration only (~$10–15/year). GitHub Pages hosting remains free.

---

## Step 1 — Purchase a Domain

Choose a registrar and register your preferred domain.

**Recommended registrars:**

| Registrar | Notes |
|---|---|
| [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/) | At-cost pricing (no markup), free DNSSEC, free privacy protection |
| [Namecheap](https://www.namecheap.com) | Competitive pricing, good UI |
| [Porkbun](https://porkbun.com) | Often cheapest for `.dev` and `.com` |

**Suggested domains** (check availability at your chosen registrar):

- `nichiporovich.dev`
- `nichiporovich.com`
- `nichiporovich.io`

> **Tip:** `.dev` domains enforce HTTPS — browsers refuse plain HTTP connections to `.dev`
> domains. GitHub Pages serves HTTPS by default, so this is fine.

---

## Step 2 — Configure DNS at Your Registrar

Log in to your registrar's DNS management panel and add the following records.

### A Records (apex / root domain)

Add **4 A records** pointing your root domain (`@`) to GitHub Pages' IP addresses:

| Type | Host | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

> These IPs are GitHub Pages' anycast addresses. Using all four provides redundancy.
> They are stable but you can verify the current list at:
> https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

### CNAME Record (www subdomain)

Add **1 CNAME record** to redirect `www.your-domain.com` to the GitHub Pages domain:

| Type | Host | Value |
|---|---|---|
| CNAME | `www` | `CroixANI.github.io.` |

> Note the trailing dot after `.io` — this is standard DNS notation for a fully-qualified
> domain name (FQDN). Some registrar UIs add it automatically; some require it explicitly.

### TTL

Set TTL to **300 seconds** (5 minutes) while setting up — you can raise it to 3600 after
everything is verified to speed up future lookups.

---

## Step 3 — Add the CNAME File to the Repository

GitHub Pages requires a `CNAME` file in the root of the published site to map the custom domain.

**3a.** Create the file `src/CNAME` (no extension) with a single line containing your domain:

```
nichiporovich.dev
```

> - Do **not** include `https://` or a trailing slash — just the bare domain.
> - Use the apex domain (`nichiporovich.dev`), not `www.nichiporovich.dev`.
> - The file must be named exactly `CNAME` (all uppercase).

**3b.** Eleventy is already configured to copy this file to `_site/CNAME` on every build
(see `.eleventy.js` → `addPassthroughCopy("src/CNAME")`). No further config is needed.

**3c.** Commit and push:

```bash
git add src/CNAME
git commit -m "22.1 Add CNAME for custom domain nichiporovich.dev"
git push origin main
```

> The GitHub Actions workflow will trigger automatically and deploy the updated `_site/`
> with the new `CNAME` file included.

---

## Step 4 — Configure GitHub Pages in the Repository Settings

1. Go to your repository on GitHub: `https://github.com/CroixANI/cv-site-ai-generated-demo`
2. Click **Settings** → **Pages** (left sidebar, under *Code and automation*)
3. Under **Custom domain**, type your domain: `nichiporovich.dev`
4. Click **Save**

GitHub will:
- Verify the DNS records (may take a few seconds to a few minutes)
- Automatically create or update the `CNAME` file in your Pages branch if needed
- Begin issuing a free Let's Encrypt TLS certificate

**5. Check "Enforce HTTPS"** — this option appears after DNS is verified and the certificate
is issued (usually within 10–60 minutes after DNS propagates). Click it to enable it.

> Once HTTPS is enforced, GitHub Pages will redirect all `http://` requests to `https://`
> automatically.

---

## Step 5 — Verify

Once DNS has propagated (check with `dig nichiporovich.dev` or https://dnschecker.org):

1. **Visit `https://nichiporovich.dev`** — the CV site should load with a valid padlock icon
   and a Let's Encrypt certificate in the browser.

2. **Visit `https://www.nichiporovich.dev`** — should redirect to the apex domain
   (GitHub Pages handles this automatically when both A and CNAME records are present).

3. **Visit `http://nichiporovich.dev`** — should redirect to `https://` (once "Enforce HTTPS"
   is enabled in GitHub Pages settings).

**Troubleshooting:**

| Symptom | Likely cause | Fix |
|---|---|---|
| "Your connection is not private" | TLS cert not yet issued | Wait 10–60 min for GitHub to provision the cert |
| "Domain not configured" on GitHub | CNAME file missing from `_site/` | Verify `src/CNAME` exists and re-deploy |
| DNS doesn't resolve | Records not propagated yet | Wait up to 60 min; check at dnschecker.org |
| `www` doesn't redirect | Missing CNAME record for `www` | Add the CNAME record in Step 2 |

---

## Step 6 — Update `siteUrl` in the Project

After the custom domain is live, update two places so all canonical URLs, Open Graph tags,
Twitter Cards, JSON-LD structured data, and the sitemap use the new domain:

**6a.** Edit `src/_data/site.json` — change `siteUrl`:

```json
{
  "siteUrl": "https://nichiporovich.dev"
}
```

**6b.** Rebuild and deploy:

```bash
npm run build
git add src/_data/site.json
git commit -m "22.1 Update siteUrl to custom domain nichiporovich.dev"
git push origin main
```

The GitHub Actions workflow will deploy the updated build automatically.

**6c.** Verify the canonical URL in the built HTML:

```bash
grep 'canonical' _site/index.html
# Expected: <link rel="canonical" href="https://nichiporovich.dev">
```

---

## Quick Reference Checklist

```
[ ] 1. Domain purchased at registrar
[ ] 2. DNS records added:
        4× A record @ → 185.199.108.153 / .109 / .110 / .111
        1× CNAME www → CroixANI.github.io.
[ ] 3. src/CNAME file created (bare domain, one line, no trailing slash)
[ ] 4. src/CNAME committed and pushed → GitHub Actions deploys
[ ] 5. GitHub Pages Settings → Custom domain set → Save
[ ] 6. "Enforce HTTPS" enabled (after cert is issued)
[ ] 7. https://nichiporovich.dev loads correctly
[ ] 8. https://www.nichiporovich.dev redirects correctly
[ ] 9. siteUrl updated in src/_data/site.json → rebuilt and deployed
```
