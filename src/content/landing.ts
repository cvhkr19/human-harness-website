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

/**
 * Experimental: Knowledge v1 and Learning v1, both enabled through MCP.
 * Honesty rules for this section: AI access is per context and always explicit; the AI proposes,
 * the user decides; nothing here is a built-in native AI feature; no timelines, no named AI tools.
 */
export const experimental = {
  eyebrow: 'Experimental',
  title: 'Put your thinking to work with AI — on your terms.',
  status: 'Experimental',
  lead:
    'These capabilities are experimental. They work through MCP, which lets an AI tool you connect read the contexts you’ve chosen to enable. They aren’t built-in AI features, and they may change.',
  knowledge: {
    label: 'Knowledge v1',
    title: 'Turn thinking into knowledge',
    intro:
      'Human Harness captures your thoughts inside contexts. Through MCP, a connected AI tool can read a context you’ve enabled and propose a structured notebook from what’s in it.',
    /** Handwritten aside under the intro */
    contextNote: 'A “context” is just a fancy word for the record of your thought stream.',
    steps: [
      'Capture thoughts, questions, discoveries, decisions and unfinished ideas as you work.',
      'Explicitly enable AI access for the relevant context.',
      'Ask your AI tool to turn that context into a notebook.',
      'Review the proposal and decide what becomes part of your knowledge.',
    ],
    promise: 'The AI proposes. You decide what to keep, change or discard.',
    artCaption: 'you decide',
    quote: {
      text: 'Knowledge isn’t just what we know. It’s also how we arrive at what we know.',
      follow: 'Not just what you learned, but what led you there.',
    },
    caution: 'Hand off when you’re ready. An idea finished for you can hide a better one.',
  },
  learning: {
    label: 'Learning v1',
    title: 'Learn through your own knowledge',
    idea: 'Learn from what you already know.',
    intro:
      'Learning is a different workflow. You ask your AI tool questions and have it use what you’ve already captured in Human Harness, so its explanations and recommendations fit you and your material. It’s a conversation, not just a summary.',
    asksTitle: 'Things you might ask',
    asks: [
      'Explain this in simpler language.',
      'De-jargonize this technical concept.',
      'Ask me questions based on what I’ve already captured.',
      'What should I learn next, given what I know?',
      'How do the concepts in this context connect?',
      'Help me build this using what’s in this context.',
    ],
    note: 'Learning is capturing the core ideas.',
    history: {
      title: 'A way in: follow the history of an idea',
      body:
        'One way to understand a subject is to follow the historical development of its ideas: what came before, what problem an idea solved, and how it led to the next idea.',
    },
  },
  beyond: {
    title: 'Beyond notebooks',
    body:
      'MCP isn’t limited to notebooks. Ask your connected AI tool to read a context you’ve enabled and make something useful from it. Your tool does the writing from that context’s data; these aren’t each a dedicated Human Harness feature.',
    examples: ['Notebooks', 'Activity logs', 'Structured summaries', 'Learning material', 'Explanations', 'Other documents'],
  },
  privacy: {
    title: 'Your thoughts stay under your control.',
    lines: [
      'AI access is not automatic.',
      'You explicitly enable individual contexts before an AI tool can read them.',
      'Decide what to share, what to generate and what to keep.',
    ],
    honest:
      'An AI tool can read only the contexts you’ve enabled — and what it reads goes to that tool, so enable what you’re comfortable sharing.',
  },
};

/** Small thoughts scattered between sections: margin notes, standalone lines and asides. */
export const fragments = {
  sequence: 'No need to follow the chronological order.',
  overcomplicate: '…and we try not to overcomplicate it.',
  outLoud: 'Some people think better out loud.',
};

/** Not available yet. No dates, no promises. */
export const comingSoon = {
  eyebrow: 'Coming soon',
  title: 'Still on the drawing board.',
  lead: 'Ideas we’re working toward. None of these are available yet, and we’re not promising dates.',
  status: 'Coming soon',
  unavailable: 'Not available yet',
  items: [
    {
      id: 'mobile',
      title: 'Mobile companion',
      body: 'Capture and revisit your thoughts from a phone.',
    },
    {
      id: 'dictation',
      title: 'Dictation tool integrations',
      body: 'Better compatibility and workflows with external dictation tools.',
    },
  ],
} as const;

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
    'What feature would you want next?',
    'Where did you get stuck or confused?',
    'What did you enjoy or find useful?',
  ],
  placeholderTitle: 'The feedback form will live here.',
  placeholderBody: 'It isn’t connected yet — check back soon.',
  openForm: 'Open the feedback form',
  /** The framed area that opens the feedback dialog */
  entry: {
    title: 'Open the feedback form',
    body: 'Four questions. Answer as many as you like.',
    cta: 'Start writing',
  },
  dialog: {
    label: 'Feedback & early access',
    title: 'Help shape Human Harness.',
    description: 'What to build next, what isn’t working, and what you like.',
    optionalNote: 'Every question is optional.',
    close: 'Close feedback form',
    /** `name` becomes the column name in the Splitforms dashboard */
    questions: [
      {
        type: 'features',
        name: 'features_wanted',
        label: 'What features would you like to see next?',
        hint: 'Choose any that interest you.',
        /** `value` is what is stored; `label` is what people read */
        options: [
          { value: 'Mobile companion', label: 'Mobile companion' },
          { value: 'Sync across devices', label: 'Sync across devices with securely managed storage' },
          { value: 'Built-in voice capture', label: 'Built-in voice capture — record thoughts directly' },
          { value: 'Dictation tool compatibility', label: 'Dictation tool compatibility and integrations — use tools such as Wispr Flow' },
          { value: 'More keyboard shortcuts', label: 'More keyboard shortcuts' },
          { value: 'Greater customizability', label: 'Greater customizability — thought types, AI models and other preferences' },
        ],
        other: { value: 'Other', label: 'Other', name: 'features_other', placeholder: 'Which feature?' },
      },
      {
        type: 'text',
        name: 'issues',
        label: 'Are you facing any issues?',
        placeholder: 'Tell us what isn’t working, what feels confusing, or where you got stuck...',
      },
      {
        type: 'text',
        name: 'liked',
        label: 'What did you like?',
        placeholder: 'What did you enjoy or find useful? We’d love to hear about your experience.',
        consent: { name: 'quote_permission', value: 'Yes', label: 'I’m comfortable with my response being quoted publicly.' },
      },
      {
        type: 'text',
        name: 'feature_suggestions',
        label: 'Feature suggestions',
        placeholder: 'Have an idea that could make Human Harness better?',
      },
    ],
    email: {
      label: 'Email address (optional)',
      hint: 'Only used to follow up if you’d like a response.',
    },
    submit: 'Share feedback',
    sending: 'Sending…',
    successTitle: 'Thank you for sharing your thoughts.',
    successBody: 'Every response helps shape Human Harness.',
    errors: {
      empty: 'Answer at least one question before sending.',
      network: 'Couldn’t send your feedback. Check your connection and try again — your answers are still here.',
      generic: 'Something went wrong sending your feedback. Please try again — your answers are still here.',
    },
    /** Email subject of the Splitforms notification */
    subject: 'Human Harness feedback',
  },
} as const;
