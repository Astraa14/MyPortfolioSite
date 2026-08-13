import { ProjectCard } from './ProjectCard';
import { motion } from 'motion/react';

export function FeaturedProjects() {
  const projects = [
    {
      title: 'ESP32 Hardware Watchdog',
      category: 'Simulated Circuit Design',
      description:
        'A circuitry and firmware design simulated in Multisim and Velxio. Features automated network monitoring and hard reset execution. This showcases the engineering concepts and programming rather than a physical product.',
      image: '/esp32.png',
      githubUrl: 'https://github.com/Astraa14/terralink',
      details: {
        techStack: ['Multisim', 'Velxio', 'C++', 'ESP32'],
        features: ['Automated network monitoring', 'Hard reset execution', 'Firmware design'],
        status: 'Simulation complete',
      },
    },
    {
      title: 'TerraLink',
      category: 'Builder - Inventor',
      description:
        'Built a mobile app to wirelessly monitor and control a small farm via Bluetooth, handling live sensor data from a connected microcontroller. Implemented runtime permission handling and cross-platform Bluetooth serial communication.',
      image: '/terralink.png',
      githubUrl: 'https://github.com/Astraa14/terralink',
      details: {
        techStack: ['HTML', 'JavaScript', 'Bluetooth', 'Mobile Web'],
        features: ['Live sensor data monitoring', 'Bluetooth serial communication', 'Runtime permission handling', 'Cross-platform support'],
        status: 'Active development',
        homepage: 'https://terralink-monitor.vercel.app',
      },
    },
    {
      title: 'Basilisk',
      category: 'Security Tool',
      description:
        'Installable CLI vulnerability scanner for AI-made/AI-assisted web apps. HackAgent-style pipeline with LLM roles (Generator, Judge, Target, Datasets) for automated security testing of live applications.',
      image: '/basilisk.png',
      githubUrl: 'https://github.com/Astraa14/basilisk',
      details: {
        techStack: ['Python 3.10+', 'Typer CLI', 'Rich', 'BeautifulSoup4', 'OpenAI API', 'Ollama (local LLM)'],
        features: [
          'HackAgent-style LLM role pipeline (Generator, Judge, Target, Datasets)',
          'Automated vulnerability scanning for live web apps',
          'AI-generated XSS/SQLi payloads with Judge validation',
          'SaaS Dashboard for scan results & stats',
          'Supports Cloud (OpenAI) or local (Ollama) LLMs',
          'Recon module (crawl + passive) for target discovery',
          'Interactive CLI with auth, scan, dashboard commands',
        ],
        status: 'v2.0.0 - Active Development',
        homepage: 'https://basilisk-livid.vercel.app',
      },
    },
  ];

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h2 className="text-4xl font-black text-foreground tracking-tighter uppercase">Recent works</h2>
        <p className="text-muted font-medium">Great things are currently under construction</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={index} index={index} {...project} />
        ))}
      </div>
    </div>
  );
}
