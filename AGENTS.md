
# Project notes

freecode reads this file before every change. Add anything it should always remember about this project.

- Single-page site for Pizza Slice (takeout, Rue Beit Al Hekma, Mansoura, Kairouan). React + Vite+ (vp), Bun. Source in src/.
- Real data from Google Maps; menu, prices and hours are clearly labelled samples in the UI.
- Phone owner preview: `node scripts/build-single.mjs` (run `build:single`) writes artifacts/pizza-slice.html — one offline file, fonts embedded, classic script (Safari file:// blocks modules), map iframe swapped for a drawn card via html.standalone. Keep it working.
- Brand mark: src/assets/logo-mark.svg (gold pizza-slice, drawn as SVG), inlined via src/LogoMark.tsx so gradients/masks survive; same art is public/favicon.svg + public/apple-touch-icon.png. Keep all three in sync.
- Dev server is pinned to port 3000 with strictPort (vite.config.ts) because the preview proxy only reads 3000.
- Owner does NOT want the site published. Do not publish without a new explicit request.
