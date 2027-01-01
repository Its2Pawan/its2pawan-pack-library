# 🎬 Assets Library

**Editing Pack & Thumbnail Pack library** — free, community-contributed, sorted by game and category.
Browse and download on the live site, upload your own pack with a pull request.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Its2Pawan/its2pawan-pack-library)

## Structure

```
its2pawan-pack-library/
├── src/                     Next.js website (App Router, deployed on Vercel)
│   ├── app/                 Home + [type]/[game]/[category] SEO pages (246),
│   │                        sitemap.js, robots.js, catalog.json route
│   ├── components/          Curved notch navbar + mobile menu, asset grid
│   └── lib/                 taxonomy.json, catalog scanner, site config
├── library/                 ← ALL user uploads live here
│   ├── editing/
│   │   └── <game>/          minecraft, free-fire, bgmi, gta, valorant,
│   │       ├── gfx/         roblox, fortnite, cod-mobile, general
│   │       ├── gif/
│   │       ├── overlays/  transitions/  effects/  sound-effects/
│   │       ├── backgrounds/  text-animations/  lower-thirds/
│   │       └── intro-outro/  fonts/  presets/  references/
│   └── thumbnail/
│       └── <game>/
│           ├── background/  icon/  ui/  character-render/
│           ├── text-effect/  logo/  banner/  poster/
│           └── overlay/  profile/  template/  references/
├── AGENT.md                 Rules for AI agents (every game/category has one too)
├── scripts/
│   ├── taxonomy.json        Games + categories (single source of truth)
│   ├── build-catalog.mjs    Regenerates src/catalog.json from library/
│   └── smoke-test.mjs       npm test: routes, SEO meta, sitemap, catalog checks
│   └── validate-library.mjs PR check: right path, allowed type, no executables
└── .github/                 PR template, issue templates, validation + catalog workflows
```

## About the assets

Assets here are collected from public sources and community contributions to help creators.
Our intention is only to help the creator community — not to harm anyone or take anyone's work.
If you are a rights holder and want an asset removed, open an issue and it will be taken down.

## Rules

- Newest assets show first on the website.
- Pull requests that only add assets under `library/` and pass validation are **auto-merged**.
- Blocked extensions are never allowed (APK, EXE, DLL, BAT, PS1, ISO, key files and similar executables/installers) — the PR check rejects them automatically.
- Allowed: image, GIF, video, audio, font, PSD, AI, zip — max 50 MB per file.
- Only upload work you made or may share.

## Upload your pack (PR)

1. Fork this repo (or use **Add file → Upload files** on GitHub — no git needed).
2. Put the file at `library/editing/<game>/<category>/your-file` or
   `library/thumbnail/<game>/<category>/your-file`.
3. Allowed: image (png/jpg/jpeg/webp/gif/svg), video (mp4/webm/mov), audio (mp3/wav/ogg),
   font (ttf/otf/woff2), PSD/AI source, zip pack. Max **50 MB** per file.
4. Open a pull request. CI validates the path/type; after merge the catalog
   regenerates and the asset appears on the site automatically.

Full guide: [CONTRIBUTING.md](CONTRIBUTING.md). Only upload work you made or have
the right to share — no stolen packs, no executables.

## Run locally

```bash
npm install
npm run dev     # local site
npm run build   # prerenders all 246 SEO pages + sitemap
npm test        # smoke test against the built site
```

## Owner

Pawan Kumar (Its2Pawan) — Vibe Coder · GitHub: [Its2Pawan](https://github.com/Its2Pawan) · [ALLAY-XD-20](https://github.com/ALLAY-XD-20)
