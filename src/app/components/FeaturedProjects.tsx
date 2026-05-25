import { ProjectCard } from './ProjectCard';
import { motion } from 'motion/react';

export function FeaturedProjects() {
  const projects = [
    {
      title: 'Project Alpha',
      category: 'In Development',
      description:
        'An exciting new project currently in the works. Stay tuned for updates as I build something amazing.',
    },
    {
      title: 'Project Beta',
      category: 'Ideation Phase',
      description:
        'A new concept being brainstormed and planned. Details will be revealed once development begins.',
    },
    {
      title: 'Project Gamma',
      category: 'Future Horizon',
      description:
        "A placeholder for future endeavors. I'm always looking for the next challenge.",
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
