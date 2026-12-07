# Human Harness — website

The marketing site for **Human Harness**, an external working memory for a multitasking mind.

It's a static, single-page site built with [Astro](https://astro.build). There's no backend, no database and no tracking, and it ships no client-side JavaScript. It deploys to GitHub Pages through GitHub Actions.

This repository is separate from the Human Harness desktop app.

## Run locally

Requires **Node.js 22.23.4 or newer** (Astro 7's minimum).

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs static files to ./dist
npm run preview    # serve ./dist locally
```

## Where to change things

| What | File |
| --- | --- |
| Download URLs, version, releases page | `src/config/site.ts` → `downloads` |
| Feedback form (Tally) link / embed | `src/config/site.ts` → `feedback` |
| Contact email, GitHub link | `src/config/site.ts` |
| Page copy (all sections) | `src/content/landing.ts` |
| Product walkthrough screenshots (placeholder until listed) | `src/config/site.ts` → `demo.screenshots`, images in `public/screenshots/` |
| Colours, fonts, spacing | `src/styles/global.css` (`:root` variables) |
| Page sections | `src/components/*.astro` |
| Hand-drawn building blocks | `src/components/sketch/` |

Leave any URL as an empty string (`''`) until it's real. The page notices empty values and shows an honest state instead of a broken link:

- **Downloads:** each platform shows "Not available yet" with a short note.
- **Feedback:** a placeholder box appears where the form will go.
- **Footer:** Contact and GitHub show "(soon)".

### Adding release downloads

When installers are published on GitHub Releases, fill in `site.downloads.platforms[].url`. Either form works:

```
https://github.com/<owner>/<repo>/releases/download/v0.1.0/<asset-file-name>
https://github.com/<owner>/<repo>/releases/latest/download/<asset-file-name>
```

The `latest/download` form always points to the newest release, as long as asset file names stay the same between versions.

### Connecting the Tally form

In `src/config/site.ts`:

- `feedback.formUrl`: the share link, e.g. `https://tally.so/r/<form-id>`. It adds an "Open the feedback form" button and is used by the footer link.
- `feedback.embedUrl`: the embed link, e.g. `https://tally.so/embed/<form-id>?alignLeft=1&hideTitle=1&transparentBackground=1`. It replaces the placeholder with an iframe. Change `embedHeight` to fit the form.

## Design notes

- **Concept:** chaos around the edges, clarity at the centre. Thought bubbles, notes and arrows surround a calm, readable message.
- **Palette:** monochrome ink on warm off-white paper, with a dotted texture and a faint grain.
- **Type:**
  - Atkinson Hyperlegible for body text, chosen for readability.
  - Patrick Hand for headings.
  - Caveat for handwritten annotations.
  - All fonts are self-hosted through `@fontsource`, so the site makes no third-party font requests.
- **Illustrations:**
  - Everything is inline SVG.
  - Cloud and paper outlines are generated with seeded randomness at build time (`src/lib/sketch.ts`), so every build looks the same.
  - A shared SVG displacement filter (`#rough`, defined in `src/layouts/Base.astro`) gives lines their hand-drawn wobble.
  - All visible text is real HTML.
- **Responsive behaviour:**
  - At 1260px and wider, the hero thoughts are scattered around the edges.
  - Below that, they reflow into a loose cluster above and below the message.
  - On phones, only a few are shown.

## Deploying to GitHub Pages

The workflow lives in `.github/workflows/deploy.yml` and runs on every push to `main` (or manually from the Actions tab).

1. Push this project to its own GitHub repository.
2. In the repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push to `main`. The workflow then:
   - builds the site with `npm ci && npm run build`
   - uploads `dist/`
   - deploys it to Pages.

**Base paths:** project sites are served from a sub-path such as `https://<user>.github.io/<repo>/`. The workflow reads the right `SITE_URL` and `BASE_PATH` from `actions/configure-pages` and passes them to `astro.config.mjs`. With a custom domain, or a `<user>.github.io` repository, the base path becomes `/` automatically.

To test a sub-path build locally:

```sh
BASE_PATH=/human-harness-website npm run build && npm run preview
```

(PowerShell: `$env:BASE_PATH='/human-harness-website'; npm run build; npm run preview`)

Asset links use Astro's `import.meta.env.BASE_URL`, or the `withBase()` helper in `src/lib/sketch.ts`. In-page links (`#download`, `#feedback`) don't need it.

## Adding download statistics (later)

The plan is to show total installer downloads from GitHub Releases. Nothing is implemented yet, but there's room for it:

- `src/config/site.ts` → `downloadStats` holds `enabled`, `owner` and `repo`.
- `src/components/Download.astro` has a marked slot where a `<DownloadStats />` component can go.

Suggested approach: when the site builds, sum `assets[].download_count` from `https://api.github.com/repos/<owner>/<repo>/releases`. That needs no client JavaScript and no token for public repositories, though unauthenticated requests are rate-limited. Add a scheduled run to the workflow (`on: schedule`) to keep the number fresh. If you need a token for higher rate limits, use the workflow's built-in `GITHUB_TOKEN` and never commit one.
