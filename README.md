# Pizza Slice — Kairouan

A one-page site for **Pizza Slice**, a takeout pizza counter on Rue Beït Al Hekma,
Mansoura, Kairouan, Tunisia.

The design is built around the shop's actual situation: no tables, no waiting
room, orders taken by phone or WhatsApp. So the page is a menu, a live order
ticket you can compose before you leave, and the address.

## What is real and what is a sample

- **Real**, taken from the shop's Google Maps listing: name, address, map pin,
  phone number (`+216 56 640 791`), category and the 5.0 rating from 11 reviews.
- **Sample**, written to show the design: the menu, all prices, the opening
  hours and the "12 minutes" turnaround. Replace them in `src/data.ts` before
  the shop uses this for real.

Prices are in Tunisian dinar and written with three decimals (`9.500 DT`),
which is how millimes are normally shown locally.

## Run it

```sh
bun install
bun run dev        # http://localhost:3000
```

```sh
bun run build      # type-check and build to dist/
bun run lint
```

## The single-file version

For showing the site on a phone with no server, no link and no signal:

```sh
bun run build:single
```

That writes `artifacts/pizza-slice.html` — one ~900 KB file with the CSS, JS,
fonts, icon and logo inside it. It opens straight from a phone's file browser.
A few details exist only to make that work:

- the bundle is inlined as a classic `<script>`, because Safari will not run
  module scripts opened from a `file://` URL;
- Google Maps is replaced by a drawn map card, since the embed loads over the
  network;
- the build aborts if any markup leaks into visible text.

## Deploying to GitHub Pages

1. Create a new empty repository on GitHub, e.g. `pizza-slice`.
2. In this folder:

   ```sh
   git init -b main
   git add .
   git commit -m "Pizza Slice site"
   git remote add origin git@github.com:<your-username>/pizza-slice.git
   git push -u origin main
   ```

3. In the repository: **Settings → Pages → Build and deployment → Source:
   GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds and
   publishes on every push to `main`.
4. The site appears at `https://<your-username>.github.io/pizza-slice/`.

The workflow passes `BASE_PATH=/<repo-name>/` because GitHub Pages serves
project sites from a subfolder. If you later add a custom domain, delete that
line in the workflow so assets load from the root.

## Structure

| Path | What it is |
| --- | --- |
| `src/App.tsx` | Page sections: hero, menu, order, kitchen, visit, footer |
| `src/OrderBuilder.tsx` | The order ticket and its WhatsApp message |
| `src/PizzaArt.tsx` | The drawn pizza in the hero (SVG, no photo) |
| `src/LogoMark.tsx` | The gold pizza-slice mark |
| `src/data.ts` | Shop details, menu, sizes, extras, hours, prices |
| `src/styles.css` | All styling |
| `scripts/build-single.mjs` | Builds the offline single-file copy |
| `scripts/fetch-fonts.mjs` | Downloads and inlines the fonts for it |

## Credits

Typefaces are Anton and IBM Plex Sans / IBM Plex Sans Arabic, licensed under the
SIL Open Font License. Logo, pizza illustration and map sketch are original SVG
drawn for this project.

This is an unofficial concept site. It is not affiliated with the business.
