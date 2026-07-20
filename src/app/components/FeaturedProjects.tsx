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
      githubUrl: 'https://github.com/CeeJay-enterprises/projects',
    },
    {
      title: 'TerraLink',
      category: 'Builder - Inventor',
      description:
        'Built a mobile app to wirelessly monitor and control a small farm via Bluetooth, handling live sensor data from a connected microcontroller. Implemented runtime permission handling and cross-platform Bluetooth serial communication.',
      image: '/terralink.png',
      githubUrl: 'https://github.com/CeeJay-enterprises/terralink-monitor',
    },
    {
      title: 'Basilisk',
      category: 'Privacy Tool',
      description:
        'Advanced privacy protection tool for skipping web trackers and anonymizing browsing experience with customizable privacy settings and real-time protection.',
      image: '/avatar.png',
      githubUrl: 'https://github.com/CeeJay-enterprises/basilisk-privacy',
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
