import { motion } from 'motion/react';
import { Cpu, Globe, Terminal, Shield, Brain, Box } from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    title: 'Web & Full-Stack',
    icon: Globe,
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
    icon: Shield,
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
    icon: Brain,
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
    icon: Terminal,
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
    icon: Cpu,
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
    icon: Box,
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

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_CATEGORIES.map((category, idx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.06 }}
            className="bg-card p-6 rounded-none border border-border hover:border-foreground/50 transition-colors space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-none bg-foreground/5 border border-border flex items-center justify-center">
                <category.icon className="w-5 h-5 text-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground leading-none">{category.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 border border-border rounded-none text-xs font-medium text-muted hover:text-foreground hover:border-foreground transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
