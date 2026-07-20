import { motion } from 'motion/react';
import { Cpu, Globe, Terminal, Shield, Brain, Docker } from 'lucide-react';

export function SkillsMatrix() {
  const hardwareSkills = ['C/C++', 'ESP32', 'STM32', 'I2C/SPI', 'PCB Design', 'Firmware', 'KiCad', 'Multisim', 'Velxio'];
  const webSkills = ['React', 'Next.js', 'Node.js', 'Python', 'JavaScript', 'Tailwind CSS', 'TypeScript', 'MongoDB'];
  const securitySkills = ['Vulnerability Scanning', 'XSS/SQLi Testing', 'Security Auditing', 'Penetration Testing', 'OWASP'];
  const aiMlSkills = ['OpenAI API', 'Ollama (Local LLM)', 'LLM Integration', 'Prompt Engineering', 'HackAgent Pipeline'];
  const devOpsSkills = ['Docker', 'Vercel', 'GitHub Actions', 'CI/CD', 'Linux'];
  const cliTools = ['Typer', 'Rich', 'BeautifulSoup4', 'Click', 'Argparse'];

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h2 className="text-4xl font-black text-foreground tracking-tighter uppercase">Technical Arsenal</h2>
        <p className="text-muted font-medium">Proficient across the entire stack</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: 'Hardware & Firmware', icon: Cpu, skills: hardwareSkills },
          { title: 'Web & Software', icon: Globe, skills: webSkills },
          { title: 'Security & Vuln Testing', icon: Shield, skills: securitySkills },
          { title: 'AI/ML & LLM Integration', icon: Brain, skills: aiMlSkills },
          { title: 'CLI & Terminal Tools', icon: Terminal, skills: cliTools },
          { title: 'DevOps & Deployment', icon: Docker, skills: devOpsSkills },
        ].map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08 }}
            className="bg-card p-6 rounded-[2rem] border border-border space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-foreground/5 flex items-center justify-center">
                <category.icon className="w-5 h-5 text-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground leading-none">{category.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 bg-foreground/5 border border-border rounded-lg text-xs font-medium text-muted hover:text-foreground hover:border-foreground transition-all cursor-default"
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
