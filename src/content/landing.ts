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
    'Think in different directions. Follow unexpected ideas. Leave things unfinished. Human Harness keeps track of the context so your mind doesn’t have to.',
  primaryCta: 'Download',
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
 * `main` is the central message; `supporting` are the practical benefit, then the outcome.
 * Use '\n' to suggest a line break inside a cloud.
 */
export const philosophy = {
  main: 'A harness for\nyour multitasking\nmind.',
  supporting: [
    'Offload the overhead of\nswitching between tasks.',
    'More room\nto think.',
  ],
  hint: {
    pointer: 'Drag and arrange\nyour thoughts',
    touch: 'Hold and drag to\nmove these thoughts',
  },
  reset: 'Put them back',
  listLabel: 'Thoughts you can move around',
  instructions: 'Movable thought. Use the arrow keys to move it; hold Shift to move further.',
};

/*
 * Page story, in order: hero → problem → product demo → how it works
 * → beyond capture (experimental) → principles → coming soon → download → feedback.
 * Each idea is explained once, in the section that owns it.
 */

/**
 * The three problems. This section establishes the need only: the workflow belongs to “How it works”,
 * the detail of the AI capabilities to “Beyond capture” (same honesty rules as noted there).
 */
export const problem = {
  /** Heading for screen readers; the three themes carry the section visually */
  heading: 'Three problems with keeping track',
  switching: {
    title: 'Context-switching overhead',
    core: 'Multitasking isn’t inherently the problem. The mental overhead of managing several unfinished tasks is.',
    body: 'It’s natural to move between projects, research, learning, personal tasks and ideas. But every time you come back to one, you first have to remember where it stood.',
    cost: 'That overhead can push you into doing one thing at a time, even when working across several suits you better.',
    answer: 'Human Harness keeps track of those contexts for you, so you can move between tasks without carrying the state of each one in your head.',
    whatIf: 'What if we offloaded the context-switching overhead?',
    questionsLabel: 'Questions that meet you on the way back',
    questions: ['Where did I leave off?', 'What was I thinking?', 'What was I waiting for?', 'What should I do next?'],
    scribble: 'Multitasking isn’t the enemy. Losing track of where you left off is.',
  },
  organizing: {
    title: 'Organization and prompt-building overhead',
    core: 'Most tools make you organize your thoughts before you can use them.',
    body: 'You have an idea, a question or a task to get down right now, and first you’re asked to decide where it goes and what shape it takes.',
    later: 'Asking an AI tool for help later means rereading your notes, working out the context again, picking what’s relevant and manually rebuilding the prompt, often leaving out data that could have changed the answer.',
    answer: 'Human Harness separates capturing a thought from organizing and using it. Capture first. Decide what to do with it later.',
    decisionsLabel: 'Decisions that get in the way',
    decisions: [
      'Which folder does this belong in?',
      'What tags should I add?',
      'How should I structure this?',
      'How do I turn these scattered thoughts into a useful prompt for an AI tool?',
    ],
    /** Scribbled under the prompt question */
    afterthought: 'Did I give it enough context? What did I forget to mention?',
    artCaption: 'notebook, chat tab, back of a receipt',
    mcp: {
      status: 'Experimental · MCP',
      title: 'When you want help, just ask',
      body: 'Your AI tool can read a context through MCP, once you’ve explicitly enabled that context for AI access. For example:',
      asks: [
        'Search my last 10 thoughts in this context and help me expand the idea.',
        'Find my last 5 open tasks in this context and help me implement them.',
        'Read these thoughts, understand what I was working on, and propose an implementation plan.',
      ],
    },
    scribble: 'Capture now. Build the prompt when you need it.',
  },
  developing: {
    title: 'Ideas and learning remain undeveloped',
    core: 'Capturing an idea is only the beginning.',
    body: 'Interesting ideas, questions and things you’ve learned get written down and often never revisited. Complex topics stay hard, and scattered thoughts don’t turn into knowledge on their own.',
    answer: 'In Human Harness you can come back to a thought, add thoughts beneath it, explore the questions it raises, research further and build understanding gradually.',
    ai: {
      status: 'Experimental',
      lead: 'A connected AI tool could also help you:',
      items: [
        'expand an idea you captured',
        'simplify a complex topic and explain its jargon',
        'explore related questions and find learning resources',
      ],
    },
    /** The illustration: an unrelated idea is set aside during other work, then returned to */
    threadLabel: 'An idea captured during other work and explored later',
    seed: 'an idea strikes while I’m working on something else',
    thread: ['capture it, and keep my train of thought', 'come back and explore it later', 'could this idea actually work?'],
    scribble: 'An idea doesn’t have to end when you capture it.',
  },
  /** Link from an experimental mention to the section that explains it */
  more: 'More under Beyond capture',
} as const;

export const howItWorks = {
  eyebrow: 'How it works',
  title: 'A different way to work with your thoughts.',
  lead:
    'Human Harness is built for multitasking. It never asks you to finish one thing before starting another, or to build a system before it helps.',
  /** Handwritten aside: the first time “context” matters */
  contextNote: 'A “context” is just a fancy word for the record of your thought stream.',
  steps: [
    {
      id: 'capture',
      verb: 'Capture',
      body: 'Get a thought down quickly. Nothing has to be organized first.',
      note: 'before it floats away',
    },
    {
      id: 'switch',
      verb: 'Switch',
      body: 'Move between several contexts and lines of work whenever you need to.',
      note: 'Save your place. Move to something else',
    },
    {
      id: 'return',
      verb: 'Return',
      body: 'Pick unfinished work back up with your earlier thoughts right there, instead of rebuilding them from memory.',
      note: 'right where you were',
    },
    {
      id: 'explore',
      verb: 'Explore',
      body: 'Add thoughts beneath existing thoughts, so an idea can branch as far as it needs to.',
      note: 'one thought leads to another',
    },
    {
      id: 'develop',
      verb: 'Develop',
      body: 'Follow questions and tasks through their in-between states, and build further work on what you’ve captured.',
      note: 'open → in progress → answered',
    },
  ],
  distinction: {
    line: 'Note-taking helps you store what you know. Human Harness helps you keep track of what you’re thinking about.',
    body: 'It’s designed around your ongoing working context, what you’re in the middle of, more than around standalone notes. Both have their place.',
  },
} as const;

/**
 * Beyond capture: the experimental MCP capabilities.
 * Honesty rules: AI is optional; access is per context and always explicit; the AI proposes and the
 * user decides; nothing here is a built-in native AI feature; no timelines, no named AI tools.
 */
export const beyondCapture = {
  eyebrow: 'Beyond capture',
  title: 'Your thoughts can become something more.',
  status: 'Experimental',
  lead:
    'Human Harness is an external working memory for you, not a memory system for an AI. AI is optional. If you want it, MCP lets an AI tool you connect work with the context you choose.',
  note: 'These aren’t built-in AI features, and they may change.',
  privacy: {
    title: 'Your thoughts stay under your control.',
    lead: 'AI access is not automatic.',
    lines: [
      'You explicitly enable individual contexts before an AI tool can read them.',
      'Decide what to share, what to generate and what to keep.',
    ],
    honest: 'What an AI tool reads goes to that tool, so enable what you’re comfortable sharing.',
  },
  knowledge: {
    label: 'Knowledge v0.1',
    title: 'Turn thinking into knowledge',
    intro: 'Your AI tool reads one of your contexts and proposes a structured notebook from what’s in it.',
    steps: [
      'Enable AI access for the context.',
      'Ask your AI tool to turn it into a notebook.',
      'Review the proposal and decide what becomes part of your knowledge.',
    ],
    promise: 'The AI proposes. You decide what to keep, change or discard.',
    other:
      'You can also ask for activity logs, structured summaries or other documents. Your AI tool writes them from the context; they aren’t separate Human Harness features.',
    artCaption: 'you decide',
    quote: 'Knowledge isn’t just what we know. It’s also how we arrive at what we know.',
    caution: 'Hand off when you’re ready. An idea finished for you can hide a better one.',
  },
  learning: {
    label: 'Learning v0.1',
    title: 'Learn through your own knowledge',
    idea: 'Learn from what you already know.',
    intro:
      'Ask questions and have your AI tool answer with what you’ve already captured in mind, so explanations and suggestions fit your material. It’s a conversation, not a summary.',
    asksTitle: 'Things you might ask',
    asks: [
      'Explain this in simpler language.',
      'De-jargonize this technical concept.',
      'What should I learn next, given what I know?',
      'How do these ideas connect?',
      'Help me develop this idea.',
    ],
    note: 'Learning is capturing the core ideas.',
    history: {
      title: 'A way in: follow the history of an idea',
      body: 'What came before, what problem an idea solved, and how it led to the next one.',
    },
  },
};

/** Real screenshots go in `site.demo.screenshots` (src/config/site.ts); until then a placeholder is shown. */
export const demo = {
  eyebrow: 'Product walkthrough',
  title: 'See Human Harness in action.',
  placeholder: 'Product walkthrough coming soon.',
  placeholderBody: 'Screens from the real app will go here.',
};

export const principles = {
  eyebrow: 'What we believe',
  title: 'A few principles we don’t compromise on.',
  items: [
    {
      title: 'Don’t outsource your thinking.',
      body: 'Help is welcome. The conclusions stay yours.',
    },
    {
      title: 'Work in the order your mind works.',
      body: 'Your tools should adapt to how you work—not the other way around.',
    },
    {
      title: 'Your thoughts belong to you.',
      body: 'What you capture is personal. Human Harness is built local-first, so your data stays under your control.',
    },
  ],
} as const;

/** Small thoughts written in the margins of sections. */
export const fragments = {
  sequence: 'No need to follow the chronological order.',
  overcomplicate: '…and we try not to overcomplicate it.',
  outLoud: 'Some people think better out loud.',
};

/** Not available yet. No dates, no promises. */
export const comingSoon = {
  eyebrow: 'Coming soon',
  title: 'Still on the drawing board.',
  lead: 'We’re not promising dates.',
  unavailable: 'Not available yet',
  items: [
    {
      id: 'mobile',
      title: 'Mobile companion',
      body: 'Capture and revisit your thoughts from a phone.',
    },
    {
      id: 'dictation',
      title: 'Dictation engine integrations',
      body: 'Better compatibility and workflows with external dictation tools.',
    },
  ],
} as const;

export const download = {
  eyebrow: 'Download',
  title: 'Get Human Harness for your computer.',
  lead: 'A desktop app for Windows, macOS and Linux.',
  unavailable: 'Not available yet',
  unavailableNote: 'Installers aren’t published yet — check back soon.',
  /** Used once some installers exist; {platforms} is replaced by the ones still missing */
  partialNote: '{platforms} installers aren’t published yet — check back soon.',
  allReleases: 'All releases & release notes',
  /**
   * Jotted under a platform's card while its installer is offered. Remove each one when it stops
   * being true (Windows: once code-signed; macOS and Linux: once properly tested).
   */
  notes: {
    windows: 'Windows may show a security notice because Human Harness hasn’t been code-signed yet.',
    macos: 'Only minimally tested so far.',
    linux: 'Only minimally tested so far.',
  } as Partial<Record<'windows' | 'macos' | 'linux', string>>,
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
