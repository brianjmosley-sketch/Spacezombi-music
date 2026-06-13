# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

SPACEZOMBI is a music artist website for a cyberpunk character/project releasing singles on Spotify, Apple Music, and TikTok. The site is a React + Vite single-page app with a dark cyberpunk / neon-noir aesthetic.

## Commands

```bash
npm run dev      # start dev server (localhost:5173)
npm run build    # production build → dist/
npm run preview  # serve the dist/ build locally
npm run lint     # ESLint across src/
```

## Architecture

Single-page app with smooth-scroll sections. No routing library — all navigation is anchor links.

```
src/
  App.jsx               # root — composes all sections in order
  index.css             # Tailwind directives + global custom classes
  components/
    Nav.jsx             # sticky nav, transparent → opaque on scroll, mobile hamburger
    Hero.jsx            # full-screen background, glitch title, CTA buttons
    About.jsx           # two-column: portrait image + entity profile text
    Music.jsx           # release cards + streaming platform links + optional Spotify embed
    Gallery.jsx         # image grid with click-to-open lightbox
    Contact.jsx         # booking/social links + footer
public/images/          # all character artwork (webp/png/jpg) served as static assets
```

## Styling

- **Tailwind v3** with custom theme extensions in `tailwind.config.js`
- Custom color tokens: `neon-pink` (#ff2d78), `neon-cyan` (#00f0ff), `neon-orange` (#ff6b35), `neon-green` (#39ff14); `space-black` (#050508), `space-dark` (#0d0d14), `space-gray` (#1a1a28)
- Custom font tokens: `font-display` (Orbitron — all headings/nav/labels), `font-body` (Rajdhani — body text). Both loaded via Google Fonts in `index.html`.
- Reusable utility classes defined in `@layer components` in `index.css`: `.neon-text-pink`, `.neon-text-cyan`, `.neon-border-pink`, `.neon-border-cyan`, `.glitch`, `.section-label`, `.section-heading`
- Custom animations in tailwind config: `flicker`, `glow-pulse`, `scanline`, `fade-up`

## Content to Update

All streaming/social URLs are placeholder strings. Update these constants before deploying:

- `src/components/Music.jsx` — `SPOTIFY_ARTIST_URL`, `APPLE_MUSIC_URL`, `TIKTOK_URL`, `SPOTIFY_EMBED_ID`
- `src/components/Contact.jsx` — `socials` array URLs, `BOOKING_EMAIL`

To embed a Spotify player, set `SPOTIFY_EMBED_ID` in `Music.jsx` to a value like `track/4uLU6hMCjMI75M1A2tKUQC` or `album/ALBUM_ID`.

## Images

All character artwork lives in `public/images/`:

| File | Scene |
|---|---|
| `portrait.webp` | Close-up portrait, teal backdrop — good for hero/about |
| `future-noir.png` | Neon alley — used as hero background |
| `moon.png` | Lunar surface with glowing trash cans + cat |
| `beach.png` | Tropical beach at sunset |
| `chicago.png` | Chicago nightscape with elevated train |
| `nba.png` | NBA Finals courtside |
| `lunar-chair.jpg` | Illustrated style — zombie visor visible, sitting on moon |

## Design Conventions

- Section structure: label line (`.section-label` in cyan) → heading (`.section-heading` with one pink-highlighted word) → content
- Buttons: `border` + neon border helper class + neon text color, flip to neon background on hover
- All headings use `font-display` (Orbitron), all body copy uses `font-body` (Rajdhani)
- Dark backgrounds alternate: `bg-space-black` (odd sections) / `bg-space-dark` (even sections — Music, Contact)
- Corner accent brackets (thin cyan lines) used on the About portrait as a design motif; repeat this pattern on future image frames
