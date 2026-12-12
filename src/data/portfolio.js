export const PROFILE = {
  name: 'Shayan Khan',
  role: 'Applied AI Engineer · Designer Websites',
  year: 'Portfolio — 2026',
  tagline: 'Code · AI · Design',
  location: 'Based in New Delhi, India',
  email: 'shayanyousufzaiwork@gmail.com',
  avatarUrl: './images/shayan.jpg',
  socials: [
    { label: 'GitHub', url: 'https://github.com/shayanyousepzai' },
    { label: 'Dribbble', url: 'https://dribbble.com/shayanyousufzaiwork' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/shayan-khan-74b156399/' },
    { label: 'X', url: 'https://x.com/shxyxnv' },
    { label: 'shayanyousufzaiwork@gmail.com', url: 'mailto:shayanyousufzaiwork@gmail.com' },
  ],
};

export const HERO_COPY = {
  title: 'About Shayan',
  paragraphs: [
    "I'm Shayan Khan — an Applied AI Engineer and Computer Science student in New Delhi, India. I build practical AI systems and craft minimalist, motion-driven designer websites where engineering meets visual taste.",
  ],
};

export const STORY_POINTS = [
  'point-cs',
  'point-ai',
  'point-design',
  'point-connect',
];

export const RESUME_ENTRIES = [
  {
    point: 'point-cs',
    period: '2025 – 2029',
    place: 'New Delhi, India',
    role: 'B.S. in Computer Science · Jamia Hamdard University',
    points: [
      'Building strong foundations in algorithms, systems, and machine learning',
      'Bridging academic CS with real-world AI products and web craft',
    ],
  },
  {
    point: 'point-ai',
    period: 'Applied AI',
    place: 'Systems & Agents',
    role: 'Applied AI Engineer',
    points: [
      'Architecting voice assistants, local LLM pipelines, and deterministic guardrails',
      'Stack: Python, FastAPI, Kotlin, Gemini API, Ollama, SQLite',
    ],
  },
  {
    point: 'point-design',
    period: 'Web & Craft',
    place: 'Interactive Frontends',
    role: 'Designer Websites',
    points: [
      'Designing minimalist, high-taste web experiences with React, Three.js & Framer Motion',
      'Focused on typography, fluid scroll choreography, and custom shaders',
    ],
  },
  {
    point: 'point-connect',
    period: 'Connect',
    place: 'Open to Collaborations',
    role: 'Find Me Online',
    links: PROFILE.socials,
  },
];

export const WORK_SECTIONS = [
  {
    id: 'ai',
    no: '01',
    title: 'Applied AI',
    tagline: 'Agents · Local LLMs · Guardrails',
    items: [
      {
        slug: 'hayz',
        name: 'Hayz',
        meta: 'Kotlin · SwiftUI · FastAPI · Gemini',
        tags: ['Voice Assistant', 'Android', 'iPhone', 'Free'],
        link: 'https://github.com/shayanyousepzai/Hayz',
        links: [
          { label: 'Download now', url: 'https://hayzai.pages.dev/#download', primary: true },
          { label: 'Live site', url: 'https://hayzai.pages.dev' },
          { label: 'GitHub', url: 'https://github.com/shayanyousepzai/Hayz' },
        ],
        shortDesc:
          'A free voice assistant for Android and iPhone. Say \u201cHey Z\u201d and Hayz sets the alarm, reads a photo, or gets the message ready, and your phone always asks before anything happens.',
        featuresTitle: 'Top features',
        features: [
          'Hands-free \u201cHey Z\u201d wake phrase, detected on the phone itself.',
          'Ask out loud, decide with a tap: alarms, timers, reminders, notes, calendar events and directions.',
          'Ask about a photo: point the camera at a label, sign or bill and ask what it says.',
          'Messages ready to send: Hayz drafts the SMS or WhatsApp text, you read it and tap Send.',
          'Speaks your language: English, Hindi, Urdu, Hinglish and Arabic, slang included.',
          'Works offline first: a built-in command list on the phone handles common requests before anything is sent.',
          'Private by design: notes, reminders, chats and memories are saved only on the phone.',
          'Sign in with Google or email; free, with 50 AI messages per person per day.',
        ],
        details: [
          'Native Kotlin Android app and SwiftUI iPhone app, with a FastAPI backend and a Cloudflare Worker online server.',
          'Gemini tool execution with structured tool validation, device pairing and rate limiting.',
          'Firebase Authentication for accounts; the app and server never see a password.',
          'A Cloudflare Pages download page with an Android APK and an iPhone install file, rebuilt from GitHub on every change.',
        ],
        screenshots: [
          { src: './images/projects/hayz-1.jpg', alt: 'Hayz download page: Say Hey Z, Hayz is listening' },
          { src: './images/projects/hayz-2.jpg', alt: 'Hayz suggesting a reminder with a Set reminder button' },
          { src: './images/projects/hayz-3.jpg', alt: 'Hayz languages, hands-free mode and install steps' },
        ],
      },
      {
        slug: 'stock-guard',
        name: 'Stock Guard',
        meta: 'Python · Ollama · llama3.2',
        tags: ['Local-First AI', 'Zero Cloud'],
        link: 'https://github.com/shayanyousepzai/Stock-guard',
        shortDesc:
          'Offline-first pharmacy inventory and recall auditor where a small local model parses notices and deterministic code makes every decision.',
        details: [
          'Runs 100% locally via Ollama (llama3.2) so sensitive stock data never leaves the PC.',
          'Strict code guardrails verify every batch number, expiry bucket, and supplier return.',
          'Includes automated evaluation benchmarks and zero external Python dependencies.',
        ],
        screenshots: [
          { src: './images/projects/stockguard-1.jpg', alt: 'Stock Guard results report' },
          { src: './images/projects/stockguard-2.jpg', alt: 'Stock Guard reorder list in dark mode' },
        ],
      },
    ],
    footer: 'Python · Kotlin · FastAPI · Gemini · Ollama',
  },
  {
    id: 'websites',
    no: '02',
    title: 'Designer Websites',
    tagline: 'Minimalism · Motion · Brand',
    items: [
      {
        slug: 'dribbble-craft',
        name: 'Dribbble Explorations',
        meta: 'UI · Visual Systems',
        tags: ['Design Showcase'],
        link: 'https://dribbble.com/shayanyousufzaiwork',
        shortDesc:
          'Selected interface concepts, typography-led landing pages, and interactive web aesthetics on Dribbble.',
        details: [
          'Ongoing visual experiments exploring editorial grids, glassmorphism, and micro-interactions.',
        ],
      },
    ],
    footer: 'React · TypeScript · Framer Motion · Figma',
  },
  {
    id: 'software',
    no: '03',
    title: 'Software & Systems',
    tagline: 'C++ · Qt · Desktop Apps',
    items: [
      {
        slug: 'restaurant-pos',
        name: 'Restaurant Management System',
        meta: 'C++11 · Qt Widgets',
        tags: ['Desktop App', 'University Project'],
        link: 'https://github.com/shayanyousepzai/Restaurant-management-system',
        links: [{ label: 'GitHub', url: 'https://github.com/shayanyousepzai/Restaurant-management-system' }],
        shortDesc:
          'A restaurant point-of-sale desktop app with menu selection, cart management, 5% GST and a receipt dialog, built for an Object Oriented Programming with C++ course.',
        featuresTitle: 'Top features',
        features: [
          'Five-item menu with one-click add to cart and + / \u2212 quantity controls.',
          'Automatic subtotal, 5% GST (rounded to the nearest rupee) and grand total.',
          'Receipt confirmation: Complete Order clears the cart, Cancel keeps it.',
          'Validation for empty carts and removable cart rows.',
        ],
        details: [
          'Built with C++11 and Qt 5.15.2 (MinGW) for Windows 10/11.',
        ],
        screenshots: [
          { src: './images/projects/restaurant-1.jpg', alt: 'Restaurant app main window' },
          { src: './images/projects/restaurant-2.jpg', alt: 'Sample cart with two burgers and one pizza' },
          { src: './images/projects/restaurant-3.jpg', alt: 'Receipt dialog' },
        ],
      },
    ],
    footer: 'C++ · Qt · OOP',
  },
  {
    id: 'interactive',
    no: '04',
    title: '3D & Creative Code',
    tagline: 'Three.js · GLSL · Shaders',
    items: [
      {
        slug: 'about-shayan',
        name: 'About Shayan (3D Portfolio)',
        meta: 'R3F · GLSL · Postprocessing',
        tags: ['Interactive 3D'],
        link: 'https://github.com/shayanyousepzai',
        shortDesc:
          'Scroll-choreographed 3D portfolio featuring a stylized procedural avatar, wind-flutter vertex shaders, eye-tracking, and dynamic DoF.',
        details: [
          'Custom GLSL horizon sky shader and onBeforeCompile vertex wind displacement on hair and clothing.',
          'Scroll-synced camera rig pausing at career milestones before gliding into a horizontal project gallery.',
          'Dynamic Bloom and Depth-of-Field post-processing with cursor parallax.',
        ],
      },
    ],
    footer: 'Three.js · React Three Fiber · GLSL · Leva',
  },
];

export const SKILL_GROUPS = [
  { title: 'Applied AI', items: ['Local LLMs (Ollama)', 'Gemini API', 'Agents & tool use', 'Deterministic guardrails', 'Evaluation benchmarks'] },
  { title: 'Engineering', items: ['Python', 'FastAPI', 'Kotlin / Android', 'SQLite', 'JavaScript'] },
  { title: 'Web & Design', items: ['React', 'Framer Motion', 'Figma', 'Typography', 'Motion design'] },
  { title: '3D & Creative Code', items: ['Three.js', 'React Three Fiber', 'GLSL shaders', 'Postprocessing'] },
];

export const CONTACT_COPY = {
  title: "Let's build something",
  body: 'Open to collaborations, freelance designer-website work, and applied AI projects. The fastest way to reach me is email.',
};
