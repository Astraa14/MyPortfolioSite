import { motion } from 'motion/react';

const EXPERIENCES = [
  {
    category: 'Security & Full-Stack Engineering',
    title: 'Independent Builder & AppSec Tooling',
    bullets: [
      'Architected Bulwark, a 3-layer read-only security posture and Safe-to-Ship platform (React 19, Express 5, Supabase RLS) with DNS-pinned SSRF protection, AES-256-GCM encryption with key rotation, OSV advisory scanning, BYOK AI Copilot, and 185+ automated tests.',
      'Engineered Basilisk v2, an offline-first Python CLI vulnerability scanner featuring an ephemeral passcode-authenticated local web UI, static heuristic fallback, and optional adversarial Generator/Judge LLM pipeline.',
    ],
  },
  {
    category: 'AI Tooling, MCP & Automation',
    title: 'Software & Automation Engineer',
    bullets: [
      'Built custom Model Context Protocol (MCP) servers and Playwright browser bridges (CircuitVerse MCP, NetAcad Progress Automator) supporting cross-origin LTI iframes, nested Shadow DOMs, Quine-McCluskey Boolean synthesis, and automated verification.',
      'Developed ZEE AI, a local offline-speech voice assistant and Windows system-tray daemon (Ollama tool-calling, Vosk STT, edge-tts, PySide6) with SSE streaming and an explicit approval gate for destructive PC controls.',
    ],
  },
  {
    category: 'Embedded Systems, IoT & Mobile',
    title: 'Hardware & Embedded Systems Builder',
    bullets: [
      'Built TerraLink, a cross-platform Flutter & Supabase smart agricultural monitoring app streaming live soil chemistry (moisture, NPK, pH, EC) over Bluetooth SPP with 0–100 health scoring and automated irrigation rules.',
      'Developed TBS Gym App, a cross-platform React 19, TypeScript, and Capacitor 8 mobile/PWA member application for The Body Studio Fitness Gym with workout tracking, community feed, and QR check-in workflows.',
      'Prototyped and simulated custom circuits and C/C++ firmware for Arduino and ESP32 platforms in KiCad, Multisim, and Velxio, along with analytical scripts for electronics metrics (frequency response, voltage gain, error analysis).',
    ],
  },
];

export function Experience() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h2 className="text-4xl font-black text-foreground tracking-tighter uppercase">
          Work Experience
        </h2>
        <p className="text-muted font-medium">
          Engineering domains, shipped architectures, and technical impact
        </p>
      </div>

      <div className="space-y-6">
        {EXPERIENCES.map((exp, idx) => (
          <motion.div
            key={exp.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.06 }}
            className="bg-card p-8 rounded-none border border-border hover:border-foreground/50 transition-colors"
          >
            <div className="flex flex-col md:flex-row gap-6 md:gap-8">
              <div className="md:w-1/3 space-y-2">
                <h3 className="font-bold text-lg text-foreground leading-snug">{exp.category}</h3>
                <p className="text-sm font-bold text-muted">{exp.title}</p>
              </div>
              <div className="md:w-2/3">
                <ul className="list-disc list-outside ml-4 space-y-2.5 text-muted text-sm sm:text-base leading-relaxed">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
