// @ts-check
import { defineConfig } from 'astro/config';

/**
 * GitHub Pages serves project sites from a sub-path (https://<user>.github.io/<repo>/).
 * The deploy workflow passes the correct values from `actions/configure-pages`:
 *   SITE_URL  -> e.g. https://<user>.github.io
 *   BASE_PATH -> e.g. /human-harness-website   (or "/" for a custom domain / user site)
 * Locally both fall back to sensible defaults, so `npm run dev` just works.
 */
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  build: {
    // Inline small stylesheets to avoid extra round-trips on a single-page site.
    inlineStylesheets: 'auto',
  },
});
