import { motion } from 'motion/react';
import { BriefcaseBusiness } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      title: 'Full-stack Developer & Software Engineer Remote',
      category: 'Software & Programming',
      bullets: [
        'Developed and scaled full-stack software applications and data processing scripts for diverse clients, taking ownership of features from local development to production.',
        'Designed and automated analytical data programs to process simulation metrics, accurately calculating complex electronics variables including frequency response, voltage gain, and error percentages.',
      ]
    },
    {
      title: 'Embedded Systems & Electronics',
      category: 'Hardware & Embedded Systems',
      bullets: [
        'Prototyped, analyzed, and troubleshooted custom hardware circuits and embedded systems, managing projects from structural design to physical component debugging.',
        'Engineered robust firmware using C/C++ for microcontrollers including Arduino Uno R3 and ESP32 platforms to drive hardware systems, sensory arrays, and motor controllers.'
      ]
    }
  ];

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h2 className="text-4xl font-black text-foreground tracking-tighter uppercase">Work Experience</h2>
        <p className="text-muted font-medium">Professional journey and achievements</p>
      </div>

      <div className="space-y-8">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card p-8 rounded-[2.5rem] border border-border"
          >
            <div className="flex flex-col md:flex-row gap-6 md:gap-8">
              <div className="md:w-1/3 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-foreground/5 flex items-center justify-center">
                    <BriefcaseBusiness className="w-5 h-5 text-foreground" />
                  </div>
                  <h3 className="font-bold text-lg text-foreground">{exp.category}</h3>
                </div>
                <p className="text-sm font-bold text-muted md:ml-0">{exp.title}</p>
              </div>
              <div className="md:w-2/3 space-y-4">
                <ul className="list-disc list-outside ml-4 space-y-2 text-muted leading-relaxed">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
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
