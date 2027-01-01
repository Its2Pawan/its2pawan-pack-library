# AGENT.md — Its2Pawan Pack Library

For AI agents working in this repo.

- Website: Next.js (App Router) in `src/` — `src/app/` pages, `src/components/`
  (curved notch navbar + mobile menu, asset grid), `src/lib/` taxonomy/catalog/site.
  Home `src/app/page.js`; dynamic SEO routes `src/app/[type]/[game]/[category]/`.
- User uploads ONLY in `library/editing/<game>/<category>/` or
  `library/thumbnail/<game>/<category>/`. Never put uploads in `src/`.
- Taxonomy (games + categories): `scripts/taxonomy.json`. Every game/category
  folder has its own `AGENT.md` with its exact upload path and rules.
- Build: `npm run build` (Next.js) prerenders all 246 pages — every
  type/game/category page gets its own title, meta description, canonical,
  OG/Twitter and JSON-LD via generateMetadata; `src/app/sitemap.js` (246 URLs)
  and `src/app/robots.js` generate sitemap.xml/robots.txt.
- Test: `npm run build && npm test` (scripts/smoke-test.mjs checks home,
  navbar/menu, category SEO, sitemap count, robots, catalog).
- Validate uploads: `node scripts/validate-library.mjs <paths...>`.
- Allowed media: png jpg jpeg webp gif svg mp4 webm mov mp3 wav ogg ttf otf
  woff2 psd ai zip, max 50 MB/file. Executables/scripts are blocked.
- Only add assets the contributor made or may share. No stolen/paid packs.
- Site base URL for canonical/sitemap: `SITE_URL` env at build, default
  https://its2pawan-pack-library.vercel.app
