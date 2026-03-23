# SYNERGY NEXUS — Next.js site

This app migrates the static HTML (`synergy_nexus_final4.html` and pages 4, 5, 7) into **Next.js 15** (App Router) with:

- **Shared chrome** from the home design: `SiteHeader` (top bar + desktop nav + mobile drawer) and `SiteFooter` — see `src/components/layout/`.
- **Page bodies** as static HTML fragments in `src/content/` (rendered server-side for SEO), split from the originals (embedded base64 logos were replaced with `/assets/logo.svg`).
- **Global styles** from the home page in `src/styles/globals.css`, plus route-scoped CSS for Community, Case Studies, and Opportunities.
- **SEO**: per-route `metadata`, `robots.ts`, `sitemap.ts`, Open Graph/Twitter defaults, Organization JSON-LD.

## Setup

```bash
cd synergy-web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Routes:** `/` (home), `/about`, `/team`, `/community`, `/case-studies`, `/opportunities`.

Original HTML still in the parent folder but **not** wired yet: contact, register, past events, event page, 404 — add under `src/app/…` + `src/content/…` when you migrate them.

### If `npm install` looks stuck

Raw Mbps does not matter if **DNS, IPv6, VPN, proxy, or antivirus** is slowing or intercepting HTTPS to `registry.npmjs.org`. This repo includes **`.npmrc`** with a **60s fetch timeout** so one bad connection does not sit silent for 5 minutes (npm’s old default).

1. **See where it stops** (last lines before hang):

   ```bash
   cd synergy-web
   rm -rf node_modules
   NODE_OPTIONS=--dns-result-order=ipv4first npm install --loglevel verbose 2>&1 | tee npm-debug.log
   ```

   `ipv4first` fixes many “stuck on first package” issues when IPv6 routes are broken.

2. **Reset cache and retry**:

   ```bash
   npm cache clean --force
   NODE_OPTIONS=--dns-result-order=ipv4first npm install
   ```

3. **VPN / corporate network**: try off-VPN, or set a proxy npm understands: `npm config set proxy …` / `https-proxy …`.

4. **Antivirus**: exclude the project folder (or `node_modules`) from real-time scanning during install.

5. **Use pnpm** (often more reliable on flaky networks):

   ```bash
   corepack enable
   corepack prepare pnpm@latest --activate
   cd synergy-web
   pnpm install
   pnpm dev
   ```

## Environment

Set the public site URL for canonical URLs and JSON-LD:

```bash
NEXT_PUBLIC_SITE_URL=https://www.synergynexus.com
```

## Logo

Add `public/assets/logo.png` (or change `logoSrc` in `src/config/site.ts`). A text fallback SVG ships as `public/assets/logo.svg`.
