import { motion } from 'motion/react';
import { Cpu, Globe } from 'lucide-react';

export function SkillsMatrix() {
  const hardwareSkills = ['C/C++', 'ESP32', 'STM32', 'I2C/SPI', 'PCB Design', 'Firmware', 'KiCad', 'Multisim', 'Velxio'];
  const webSkills = ['React', 'Next.js', 'Node.js', 'Python', 'JavaScript', 'Tailwind CSS', 'TypeScript', 'MongoDB'];

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h2 className="text-4xl font-black text-foreground tracking-tighter uppercase">Technical Arsenal</h2>
        <p className="text-muted font-medium">Proficient across the entire stack</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {[
          { title: 'Hardware & Firmware', icon: Cpu, skills: hardwareSkills },
          { title: 'Web and Software Development', icon: Globe, skills: webSkills }
        ].map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-card p-8 rounded-[2.5rem] border border-border space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-foreground/5 flex items-center justify-center">
                <category.icon className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground leading-none">{category.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-foreground/5 border border-border rounded-xl text-xs font-bold text-muted hover:text-foreground hover:border-foreground transition-all cursor-default"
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
