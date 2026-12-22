export type ProjectFilterCategory = 'All' | 'Security' | 'AI & Automation' | 'Mobile & Hardware';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterCategory: Exclude<ProjectFilterCategory, 'All'>;
  description: string;
  longDescription: string;
  image: string;
  featured?: boolean;
  underConstruction?: boolean;
  githubUrl?: string;
  details: {
    techStack: string[];
    features: string[];
    status: string;
    homepage?: string;
  };
}

export const PROJECT_CATEGORIES: ProjectFilterCategory[] = [
  'All',
  'Security',
  'AI & Automation',
  'Mobile & Hardware',
];

export const projects: ProjectItem[] = [
  {
    id: 'bulwark',
    title: 'Bulwark',
    category: 'Security Platform',
    filterCategory: 'Security',
    featured: true,
    image: '/bulwark.svg',
    githubUrl: 'https://github.com/Astraa14/bulwark',
    description:
      'External security posture & Safe-to-Ship monitor inspecting live websites, GitHub repos, and Supabase, Firebase, Convex, and PocketBase backends with 100% read-only access.',
    longDescription:
      'Full-stack security monitoring platform built for indie developers and AI-assisted apps. Verifies risks across three layers—Live Website, GitHub Repository, and Data/Auth Backends—separating true Ship-Blockers from post-launch hardening and generating stack-aware fix prompts for AI editors.',
    details: {
      techStack: [
        'React 19',
        'Vite 8',
        'Express 5',
        'Supabase RLS',
        'AES-256-GCM',
        'OSV API',
        'BYOK AI Copilot',
      ],
      features: [
        '3-layer read-only scanning across Live Websites, GitHub repos, and Supabase/Firebase/Convex/PocketBase backends',
        'DNS-pinned SSRF defense blocking private/metadata IPs with strict redirect re-validation',
        'AES-256-GCM encryption at rest with seamless key rotation and owner-scoped Postgres RLS',
        'OSV lockfile vulnerability advisories, 10-commit secret history scans, and CT shadow-subdomain recon',
        'BYOK AI Copilot (OpenAI, Anthropic, Gemini) + Slack, Discord & Resend email alerting',
        '185+ automated unit, SSRF, and tenant-isolation tests',
      ],
      status: 'Live · v1.0',
      homepage: 'https://bulwarksecure.vercel.app',
    },
  },
  {
    id: 'basilisk',
    title: 'Basilisk v2',
    category: 'CLI Security Tool',
    filterCategory: 'Security',
    image: '/basilisk.png',
    githubUrl: 'https://github.com/Astraa14/basilisk',
    description:
      'Standalone, offline-first local CLI vulnerability scanner for AI-built web apps with an ephemeral passcode-authenticated live web UI and optional LLM adversarial pipeline.',
    longDescription:
      'Installable Python 3.10+ security scanner that runs entirely on your machine with zero cloud accounts or data uploads. Combines passive/active recon with a HackAgent-style Generator and Judge pipeline that works with static heuristics, local Ollama models, or OpenAI-compatible APIs.',
    details: {
      techStack: [
        'Python 3.10+',
        'Typer',
        'Rich',
        'BeautifulSoup4',
        'Ollama',
        'OpenAI API',
        'Playwright',
      ],
      features: [
        '100% local & offline-first execution—no account, external server, or automatic uploads',
        'Ephemeral passcode-authenticated local web dashboard streaming live scan findings and logs',
        'Adversarial Generator + Judge pipeline supporting static heuristic mode, local Ollama, or Cloud LLMs',
        'Automated crawler, passive header/TLS recon, login SQLi probing, and HTTP/2 & HTTP/3 support',
        'Rich terminal output plus exportable JSON and standalone HTML security reports',
      ],
      status: 'v2.0 · Standalone CLI',
    },
  },
  {
    id: 'terralink',
    title: 'TerraLink',
    category: 'Flutter · IoT',
    filterCategory: 'Mobile & Hardware',
    image: '/terralink.png',
    githubUrl: 'https://github.com/Astraa14/terralink',
    description:
      'Cross-platform Flutter smart soil monitoring app streaming live moisture, NPK, pH, EC, temperature, and humidity over Bluetooth SPP with automated irrigation rules.',
    longDescription:
      'Pairs an Arduino/ESP soil sensor module (HC-05/HC-06 Bluetooth) with a dark-glass Flutter dashboard to turn raw CSV field telemetry into a 0–100 soil health score, multi-range trend analytics, and automated equipment commands. Includes full web demo mode and Supabase auth.',
    details: {
      techStack: [
        'Flutter',
        'Dart',
        'Supabase Auth',
        'Bluetooth SPP',
        'fl_chart',
        'Arduino / ESP',
        'Vercel',
      ],
      features: [
        'Live soil chemistry telemetry (moisture, NPK, pH, EC) and ambient temperature/humidity monitoring',
        'Real-time 0–100 soil health scoring with per-factor reference bands and breakdowns',
        'Configurable automation rules sending live Bluetooth equipment commands (MIST, FAN, NIGHT)',
        'Historical analytics trend charts (1H / 6H / 24H / 7D) via fl_chart',
        'Supabase authentication (Google, email, guest) plus simulated field Demo Mode for web',
      ],
      status: 'Live · Cross-Platform',
      homepage: 'https://terralink-monitor.vercel.app',
    },
  },
  {
    id: 'tbs-gym-app',
    title: 'TBS Gym App',
    category: 'React · Capacitor',
    filterCategory: 'Mobile & Hardware',
    underConstruction: true,
    image: '/tbs-gym.svg',
    description:
      'Cross-platform web, Android, and iOS member app for The Body Studio Fitness Gym featuring workout tracking, community feed, member QR check-in, and role-based login.',
    longDescription:
      'Mobile-first fitness gym application built for The Body Studio using React 19, TypeScript, Tailwind CSS v4, and Capacitor 8 for native Android and iOS packaging. Features an obsidian-dark interface with safe-area mobile navigation, workout and activity focus tracking, member profile and QR pass workflows, community engagement, and admin/member login gates.',
    details: {
      techStack: [
        'React 19',
        'TypeScript',
        'Capacitor 8',
        'Tailwind CSS v4',
        'Vite 8',
        'Android / iOS',
        'PWA',
      ],
      features: [
        'Cross-platform PWA + native Android and iOS packaging via Capacitor 8 (SplashScreen, StatusBar, safe-area layout)',
        'Dedicated member views for Home dashboard, Workout tracking, Community feed, Profile, and QR Scanner',
        'Role-aware login gate supporting admin authentication and member QR pass workflows',
        'Mobile-first obsidian UI optimized for one-handed gym use and touch responsiveness',
      ],
      status: 'Under Construction · Private Build',
    },
  },
  {
    id: 'zee-ai',
    title: 'ZEE AI',
    category: 'Local AI Agent',
    filterCategory: 'AI & Automation',
    image: '/zee.svg',
    githubUrl: 'https://github.com/Astraa14/zee_ai',
    description:
      'Offline-speech local AI voice assistant and PC automation daemon powered by Ollama tool-calling, Vosk STT, edge-tts streaming, and a PySide6 tray + HTTPS Web UI.',
    longDescription:
      'Privacy-first desktop assistant combining fully offline wake-word speech recognition (Vosk) with a local Ollama LLM brain capable of function calling and Windows PC control. Ships with a Stark-style LAN HTTPS web interface, PySide6/QtWebEngine system-tray daemon, SSE event streaming, and an explicit approval gate before any destructive action.',
    details: {
      techStack: [
        'Python',
        'Ollama',
        'Vosk STT',
        'edge-tts',
        'Flask',
        'PySide6 / Qt',
        'SSE',
        'PyInstaller',
      ],
      features: [
        'Offline speech recognition (Vosk) and browser Web Speech API with streaming edge-tts replies',
        'Local Ollama LLM with function calling for PC controls (volume, brightness, media, screenshots, apps)',
        'Mandatory approval gate and Bearer token authentication for LAN & destructive operations',
        'Background daemon with real-time SSE events, PySide6 system-tray GUI, and Windows installer packaging',
      ],
      status: 'Production Hardened',
    },
  },
  {
    id: 'netacad-automator',
    title: 'NetAcad Progress Automator',
    category: 'Browser Automation',
    filterCategory: 'AI & Automation',
    image: '/netacad.svg',
    githubUrl: 'https://github.com/Astraa14/netacad-progress-automator',
    description:
      'Local TypeScript + Express 5 + Playwright dashboard tracking Cisco NetAcad progress across cross-origin LTI iframes and Shadow DOMs with Markdown/Anki study export.',
    longDescription:
      'Automates repetitive non-graded reading UI widgets across Cisco Networking Academy courses while strictly pausing on logins, CAPTCHAs, and graded assessments. Extracts lesson headings, IP addressing tables, and flipcards directly into Markdown study guides or Anki/Quizlet CSV decks.',
    details: {
      techStack: [
        'TypeScript',
        'Express 5',
        'Playwright',
        'Chrome CDP',
        'Shadow DOM',
        'Node.js',
      ],
      features: [
        'Cross-origin LTI iframe & nested Shadow DOM traversal with 2-pass non-graded widget sweep',
        'Reading vs. overall course progress analytics with V2 verified completion checklist',
        'Strict safety boundaries: manual login only, automatic pause on CAPTCHAs and graded quizzes/exams',
        'One-click study guide (.md) and Anki/Quizlet flashcard (.csv) exporter with IP table extraction',
      ],
      status: 'v1.0 · Local Dashboard',
    },
  },
  {
    id: 'circuitverse-mcp',
    title: 'CircuitVerse MCP Server',
    category: 'MCP · EDA Bridge',
    filterCategory: 'AI & Automation',
    image: '/circuitverse-mcp.svg',
    description:
      'Context-efficient Model Context Protocol (MCP) server that synthesizes, auto-lays out, routes, simulates, and verifies digital logic circuits live in CircuitVerse.',
    longDescription:
      'Bridges AI coding agents directly to CircuitVerse Simulator via Playwright and an injected window.globalScope runtime bridge. Condenses complex circuit design into 6 high-leverage tools featuring Quine-McCluskey Boolean minimization, orthogonal wire routing, compact netlist DSL, and exhaustive truth-table verification.',
    details: {
      techStack: [
        'TypeScript',
        'MCP SDK',
        'Playwright',
        'Zod',
        'Quine-McCluskey',
        'Verilog',
        'Node.js',
      ],
      features: [
        '6 cohesive low-context tools (cv_build, cv_synthesize, cv_simulate, cv_inspect, cv_catalog, cv_project)',
        'Quine-McCluskey Boolean minimization from expressions, truth tables, or Verilog with auto-verification',
        'Automatic left-to-right grid layout, orthogonal wire routing, and compact net DSL',
        'In-browser combinational & sequential clock simulation with FNV-1a symbolic netlist diffing',
      ],
      status: 'Active · Local MCP',
    },
  },
  {
    id: 'esp32-watchdog',
    title: 'ESP32 Hardware Watchdog',
    category: 'Simulated Circuit Design',
    filterCategory: 'Mobile & Hardware',
    image: '/esp32.png',
    description:
      'Circuitry and C++ firmware design simulated in Multisim and Velxio featuring automated network ping monitoring and relay-driven hard power-cycling (conceptual design, not a physical product).',
    longDescription:
      'Hardware-level watchdog architecture designed and validated in circuit and firmware simulators (Multisim and Velxio). Combines an ESP32 microcontroller, transistor-driven 12V relay stage with flyback protection, manual reset input, and automated ping-watchdog firmware to recover unresponsive network gear.',
    details: {
      techStack: ['ESP32', 'C++ Firmware', 'Multisim', 'Velxio', 'Relay Circuitry'],
      features: [
        'Simulated 12V relay power-cycling circuit with 2N2222A driver stage and 1N4007 flyback protection',
        'Automated ESP32 network connectivity monitoring and timed hard-reset firmware logic',
        'Validated circuitry & firmware behavior in Multisim and Velxio simulators',
      ],
      status: 'Simulation Complete',
    },
  },
];
