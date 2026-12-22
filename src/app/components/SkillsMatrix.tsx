import { motion } from 'motion/react';

const SKILL_CATEGORIES = [
  {
    title: 'Web & Full-Stack',
    skills: [
      'React 19',
      'TypeScript',
      'Next.js',
      'Node.js',
      'Express 5',
      'Vite',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL (RLS)',
      'MongoDB',
    ],
  },
  {
    title: 'Security & AppSec',
    skills: [
      'Posture Monitoring',
      'SSRF Defense',
      'AES-256-GCM',
      'Vulnerability Scanning',
      'XSS / SQLi Testing',
      'OSV Advisories',
      'OWASP',
      'Security Auditing',
    ],
  },
  {
    title: 'AI, Agents & MCP',
    skills: [
      'MCP Servers',
      'Ollama (Local LLM)',
      'OpenAI / Anthropic / Gemini',
      'Function Calling',
      'Adversarial Pipelines',
      'Vosk (Offline STT)',
      'edge-tts',
    ],
  },
  {
    title: 'Mobile, Automation & CLI',
    skills: [
      'Flutter / Dart',
      'Capacitor',
      'Playwright',
      'Python',
      'Typer',
      'Rich',
      'PySide6 / Qt',
      'BeautifulSoup4',
      'Bluetooth SPP',
    ],
  },
  {
    title: 'Hardware & Embedded',
    skills: [
      'C / C++',
      'ESP32',
      'Arduino',
      'STM32',
      'I2C / SPI',
      'KiCad',
      'Multisim',
      'Velxio',
      'CircuitVerse',
      'Cisco Packet Tracer',
    ],
  },
  {
    title: 'DevOps & Engineering',
    skills: [
      'Docker',
      'Vercel',
      'Render',
      'GitHub Actions',
      'CI/CD',
      'Linux',
      'HMAC Webhooks',
      'Automated Testing',
    ],
  },
];

export function SkillsMatrix() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h2 className="text-4xl font-black text-foreground tracking-tighter uppercase">
          Technical Arsenal
        </h2>
        <p className="text-muted font-medium">
          Proficient from embedded silicon and security architecture to full-stack AI tooling
        </p>
      </div>

      <div className="border-y border-border divide-y divide-border">
        {SKILL_CATEGORIES.map((category, idx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.04 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-6 sm:py-7 group"
          >
            <div className="md:col-span-4 flex items-baseline gap-4">
              <span className="font-mono text-xs text-muted group-hover:text-foreground transition-colors shrink-0 tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-foreground tracking-tight uppercase leading-snug">
                  {category.title}
                </h3>
                <p className="font-mono text-[11px] text-muted mt-1">
                  {category.skills.length} tools
                </p>
              </div>
            </div>

            <div className="md:col-span-8 flex flex-wrap items-center gap-y-2 text-sm sm:text-[15px] leading-relaxed">
              {category.skills.map((skill, skillIdx) => (
                <span key={skill} className="inline-flex items-center">
                  <span className="text-foreground/85 group-hover:text-foreground font-medium transition-colors">
                    {skill}
                  </span>
                  {skillIdx < category.skills.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="mx-2.5 text-muted/50 select-none"
                    >
                      {'\u00B7'}
                    </span>
                  )}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
