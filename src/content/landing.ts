/**
 * Landing page copy.
 *
 * Text lives here so it can be edited without touching layout code.
 * Keep claims honest: only describe what Human Harness does today,
 * and mark anything still being built as work in progress.
 */

export const hero = {
  /** Rendered one line per entry; the last line gets the marker highlight. */
  headline: ['Think freely.', 'Don’t lose your', 'train of thought.'],
  lead:
    'Human Harness is an external working memory for a multitasking mind. Capture thoughts, move between different lines of work, and pick up where you left off without having to remember everything.',
  primaryCta: 'Download Human Harness',
  /** Used instead of primaryCta while no download URL is configured. */
  primaryCtaUnavailable: 'Download — coming soon',
  secondaryCta: 'Share feedback',
  pillars: ['Local-first', 'Your data, your control', 'Capture first, organize later'],
};

/** Thought bubbles scattered around the hero. Purely decorative-ish, but kept as real text. */
export const heroThoughts = {
  parallel: 'So many things in parallel…',
  whereWasI: 'Where was I with that idea?',
  switching: 'Switching contexts is tiring…',
  inMyHead: 'Trying to keep everything in my head…',
  forget: 'I often forget ideas I knew were good…',
  boring: 'A single task gets boring… I like working on several things — it’s keeping track that’s hard.',
  capture: 'I don’t want to organize everything. I just want to capture it and keep going.',
  growing: 'My notes keep growing, but I rarely go back to them…',
};

/**
 * The draggable thought cluster in the hero.
 * `main` is the philosophy; `supporting` are smaller thoughts branching from it.
 * Use '\n' to suggest a line break inside a cloud.
 */
export const philosophy = {
  main: 'Don’t outsource\nyour thinking.',
  supporting: [
    'Let unfinished\nideas grow.',
    'Connect thoughts.\nBuild understanding.',
    'Capture now.\nOrganize when\nyou’re ready.',
  ],
  hint: {
    pointer: 'Drag and arrange\nyour thoughts',
    touch: 'Hold and drag to\nmove these thoughts',
  },
  reset: 'Put them back',
  listLabel: 'Thoughts you can move around',
  instructions: 'Movable thought. Use the arrow keys to move it; hold Shift to move further.',
};

export const problem = {
  eyebrow: 'Sound familiar?',
  title: 'Most of the effort goes into remembering where you were.',
  lead:
    'Working across several things at once is natural. Holding all of it in your head is what wears you out.',
  scenes: [
    {
      id: 'parallel',
      title: 'Three things on the go',
      note: 'the report, the bug, the trip… and something else I forgot',
    },
    {
      id: 'idea',
      title: 'An idea at the wrong moment',
      note: 'great idea — while doing the dishes',
    },
    {
      id: 'waiting',
      title: 'Waiting on someone',
      note: 'blocked → start something else → forget the first thing',
    },
    {
      id: 'lost',
      title: 'Back from a break',
      note: 'wait… where did I leave off?',
    },
    {
      id: 'scattered',
      title: 'Thoughts everywhere',
      note: 'notebook, voice memo, chat tab, back of a receipt',
    },
  ],
} as const;

export const howItWorks = {
  eyebrow: 'How it works',
  title: 'Three small moves. That’s the whole idea.',
  lead:
    'Human Harness doesn’t ask you to plan your day or build a system first. It holds your place, so you don’t have to.',
  steps: [
    {
      id: 'capture',
      verb: 'Capture',
      body: 'Quickly save a thought before it disappears.',
      note: 'before it floats away',
    },
    {
      id: 'switch',
      verb: 'Switch',
      body: 'Save where you left off and move to another context.',
      note: 'Save your place. Move to something else',
    },
    {
      id: 'resume',
      verb: 'Resume',
      body: 'Return to your previous train of thought without reconstructing everything from memory.',
      note: 'right where you were',
    },
  ],
} as const;

export const knowledge = {
  eyebrow: 'Where it’s heading',
  title: 'From scattered thoughts to knowledge you can reuse.',
  body: [
    'Captured thoughts shouldn’t just pile up. Over time, the ones that matter can grow into something structured — a place to collect what you’ve learned and come back to it.',
    'We’re building this as Notebooks. It isn’t finished yet, and its shape may still change. If this is something you’d use, tell us how.',
  ],
  status: 'Work in progress',
  cta: 'Tell us what you’d want from Notebooks',
};

export const principles = {
  eyebrow: 'What we believe',
  title: 'A few principles we don’t compromise on.',
  items: [
    {
      title: 'Your thoughts belong to you.',
      body: 'What you capture is personal. It should stay that way.',
    },
    {
      title: 'Local-first. User-owned data.',
      body: 'Human Harness is built local-first, so your data stays under your control.',
    },
    {
      title: 'Capture first. Organize later.',
      body: 'Getting a thought out of your head should take seconds. Tidying up can wait — or never happen.',
    },
    {
      title: 'Work in the order your mind works.',
      body: 'Jump between ideas, leave things unfinished, and pick up where you left off. Your tools should adapt to how you work—not the other way around.',
    },
  ],
} as const;

export const download = {
  eyebrow: 'Download',
  title: 'Get Human Harness for your computer.',
  lead: 'A desktop app for Windows, macOS and Linux.',
  unavailable: 'Not available yet',
  unavailableNote: 'Installers aren’t published yet — check back soon.',
  allReleases: 'All releases & release notes',
};

export const feedback = {
  eyebrow: 'Feedback & early access',
  title: 'Help shape Human Harness.',
  lead:
    'This is early. If you juggle several things at once and lose your place, we’d love to hear how you work — and what gets in the way.',
  prompts: [
    'What do you usually have on the go at once?',
    'Where do you lose your train of thought?',
    'What would make you trust a tool with your thoughts?',
  ],
  placeholderTitle: 'The feedback form will live here.',
  placeholderBody: 'It isn’t connected yet — check back soon.',
  openForm: 'Open the feedback form',
};
