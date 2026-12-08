/**
 * ─────────────────────────────────────────────────────────────
 *  Human Harness website — configurable values
 * ─────────────────────────────────────────────────────────────
 *  Everything you're likely to change lives here: links, download
 *  URLs, the feedback form and contact details.
 *
 *  Leave a URL as an empty string ('') while it isn't ready.
 *  The page detects empty values and shows an honest
 *  "not available yet" state instead of a broken link.
 */

export type PlatformId = 'windows' | 'macos' | 'linux';

export interface DemoShot {
  /** Path inside `public/`, e.g. 'screenshots/capture.png' */
  file: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface PlatformDownload {
  id: PlatformId;
  label: string;
  /** Optional hint shown under the platform name, e.g. "Installer (.exe)". Leave '' until the real format is known. */
  format: string;
  /**
   * Direct download: a file path inside `public/` (e.g. 'downloads/app.zip'), or a full URL
   * such as a GitHub Release asset, e.g.
   * https://github.com/<owner>/<repo>/releases/download/v0.1.0/HumanHarness-Setup-0.1.0.exe
   * or the "always latest" form:
   * https://github.com/<owner>/<repo>/releases/latest/download/<asset-file-name>
   */
  url: string;
}

export const site = {
  name: 'Human Harness',
  title: "Human Harness — Think freely. Don't lose your train of thought.",
  description:
    'Human Harness is an external working memory for a multitasking mind. Capture thoughts, move between different lines of work, and pick up where you left off.',

  /**
   * Allow search engines to index the site.
   * false = adds <meta name="robots" content="noindex, nofollow"> (soft launch / not yet public).
   * Switch to true when you're ready for the site to show up in search results.
   */
  indexable: false,

  /** Current app version, shown as a small marker beside the logo in the header. Leave '' to hide it. */
  version: 'v0.1',

  /** Contact placeholder — e.g. 'hello@example.com'. Leave '' until ready. */
  contactEmail: '',

  /** LinkedIn profile used for the footer "Contact" link while no contact email is set. */
  linkedinUrl: 'https://www.linkedin.com/in/cvhkr19/',

  /** GitHub link for the footer: a profile or a repository, e.g. 'https://github.com/<owner>/<repo>'. */
  githubUrl: 'https://github.com/cvhkr19',

  downloads: {
    /** Current version label shown next to the buttons, e.g. 'v0.1.0'. Leave '' until released. */
    version: '',
    /** GitHub Releases page, e.g. 'https://github.com/<owner>/<repo>/releases'. */
    releasesPageUrl: '',
    platforms: [
      { id: 'windows', label: 'Windows', format: '64-bit (x64)', url: 'downloads/human-harness-windows-x64.zip' },
      { id: 'macos', label: 'macOS', format: 'Apple Silicon only', url: 'downloads/human-harness-macos-aarch64-apple-darwin.zip' },
      { id: 'linux', label: 'Linux', format: 'AppImage, .deb or .rpm', url: 'downloads/human-harness-linux-x86_64.zip' },
    ] satisfies PlatformDownload[],
  },

  feedback: {
    /**
     * Public link to the feedback form (opens in a new tab),
     * e.g. 'https://tally.so/r/<form-id>'.
     */
    formUrl: '',
    /**
     * Embeddable form URL. For Tally use the embed form of the link, e.g.
     * 'https://tally.so/embed/<form-id>?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1'
     * When empty, a placeholder is shown in its place.
     */
    embedUrl: '',
    /** Height of the embedded form in px. */
    embedHeight: 520,
    /**
     * Splitforms (https://splitforms.com) receives the in-page feedback form.
     * The access key is the form's public ID and is meant to sit in client-side code
     * (never put the account's MCP / API token here). When empty, the placeholder is shown.
     */
    splitforms: {
      endpoint: 'https://splitforms.com/api/submit',
      accessKey: '577f9b209d3f4e659d8729e9c297f7c9',
    },
  },

  /**
   * "See Human Harness in action": the walkthrough video, else screenshots, else a placeholder.
   * To replace the video: put a web-sized MP4 (H.264, index at the front) and a poster image in
   * `public/demo/` and update `video`. Set `file` to '' to go back to screenshots or the placeholder.
   * To add real screenshots: put the image files in `public/screenshots/` and list them here, e.g.
   *   { file: 'screenshots/capture.png', alt: 'What the picture shows', caption: 'Capture', width: 1600, height: 1000 }
   * `width` and `height` are the pixel size (they stop the page jumping while it loads).
   */
  demo: {
    video: {
      file: 'demo/human-harness-demo.mp4',
      poster: 'demo/human-harness-demo-poster.jpg',
      width: 1914,
      height: 1194,
      /** Read by screen readers; the video has no sound */
      description:
        'Silent walkthrough of Human Harness: capturing a thought, reading and resuming work, viewing contexts side by side, building a prompt, reviewing AI-proposed notes and searching notebooks.',
    },
    screenshots: [] as DemoShot[],
  },

  /**
   * Public star counter in the header (see src/components/StarCounter.astro).
   * Abacus needs no key or account: anyone who knows these names can read or add to the counter.
   */
  starCounter: {
    baseUrl: 'https://abacus.jasoncameron.dev',
    namespace: 'human-harness',
    key: 'website-stars',
  },

  /**
   * Reserved for later: total installer downloads from GitHub Releases.
   * Not implemented yet — see README → "Adding download statistics".
   */
  downloadStats: {
    enabled: false,
    owner: '',
    repo: '',
  },
} as const;

/** True when a configurable URL / value has been filled in. */
export const isSet = (value: string | undefined | null): value is string =>
  typeof value === 'string' && value.trim().length > 0;
