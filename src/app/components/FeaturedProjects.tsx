import { ProjectCard } from './ProjectCard';
import { motion } from 'motion/react';

export function FeaturedProjects() {
  const projects = [
    {
      title: 'Autonomous ESP32 Hardware Watchdog: Automated Network Power-Cycling System',
      category: 'Builder - Inventor',
      description:
        'Developed an industrial-grade, automated hardware watchdog system powered by an ESP32 microcontroller designed to eliminate network downtime. The system continuously monitors network connectivity via automated ping requests and executes a smart, hardware-level power cycle (hard reset) on routers or network switches if a connection failure is detected.',
    },
    {
      title: 'TerraLink',
      category: 'Builder - Inventor',
      description:
        'Built a mobile app to wirelessly monitor and control a DIY terrarium via Bluetooth, handling live sensor data from a connected microcontroller. Implemented runtime permission handling and cross-platform Bluetooth serial communication.',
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
