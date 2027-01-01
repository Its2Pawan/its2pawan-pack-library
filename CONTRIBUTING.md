# Contributing — upload your editing / thumbnail pack

Anyone can contribute. Image, GIF, video, audio, font, PSD and zip packs are all welcome.

## Easiest way (GitHub website, no git)

1. Open this repo → **Fork** (top right).
2. In your fork open the exact folder, e.g. `library/thumbnail/minecraft/background/`.
3. **Add file → Upload files** → drag your file(s) in → **Commit changes**.
4. Go to **Pull requests → New pull request** → create it. Done.

## Path rules (CI checks this)

```
library/editing/<game>/<category>/<file>
library/thumbnail/<game>/<category>/<file>
```

- Games: `minecraft` `free-fire` `bgmi` `gta` `valorant` `roblox` `fortnite` `cod-mobile` `general`
  (new game? add the full category folder set for it in the same PR)
- Editing categories: `gfx` `gif` `overlays` `transitions` `effects` `sound-effects`
  `backgrounds` `text-animations` `lower-thirds` `intro-outro` `fonts` `presets` `references`
- Thumbnail categories: `background` `icon` `ui` `character-render` `text-effect` `logo`
  `banner` `poster` `overlay` `profile` `template` `references`
- File name: lowercase-with-dashes, e.g. `neon-minecraft-background.png`
- Max 50 MB per file. Allowed: png jpg jpeg webp gif svg mp4 webm mov mp3 wav ogg
  ttf otf woff2 psd ai zip.
- Never: exe/apk/bat/ps1/dll or any executable/script file — CI blocks them.

## Rights

Only upload assets you created or have permission to share. By contributing you agree
the asset can be downloaded and used by library visitors for their videos/thumbnails.
Stolen/paid packs will be removed.

## After merge

A GitHub Action regenerates `src/catalog.json`; the live site reads the catalog from
this repo, so your asset shows up without any extra step.
