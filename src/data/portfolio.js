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
        meta: 'Kotlin · FastAPI · Gemini',
        tags: ['Voice Assistant', 'Android'],
        link: 'https://github.com/shayanyousepzai/Hayz',
        shortDesc:
          'A voice-first Android AI assistant with a translucent glass UI, local privacy guardrails, and Gemini tool execution.',
        details: [
          'FastAPI backend with device pairing, rate limiting, and structured tool validation.',
          'Native Kotlin Android app featuring speech-to-text, spoken confirmations, and phone actions.',
          'Local privacy filters and a custom cat mascot identity.',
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
        slug: 'hisham-physio',
        name: 'Hisham Physio Services',
        meta: 'Web Design · Frontend',
        tags: ['Client Work'],
        link: 'https://github.com/shayanyousepzai/hishamphysioservices',
        shortDesc:
          'A clean, trustworthy digital presence and booking-ready website crafted for a physiotherapy clinic.',
        details: [
          'Focused on calm visual hierarchy, clear service discovery, and mobile-first responsiveness.',
        ],
      },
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
    id: 'interactive',
    no: '03',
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
