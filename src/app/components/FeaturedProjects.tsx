import { useState } from 'react';
import { ProjectCard } from './ProjectCard';
import {
  PROJECT_CATEGORIES,
  projects,
  type ProjectFilterCategory,
} from '../data/projects';

export function FeaturedProjects() {
  const [activeCategory, setActiveCategory] = useState<ProjectFilterCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.filterCategory === activeCategory);

  const countFor = (category: ProjectFilterCategory) =>
    category === 'All'
      ? projects.length
      : projects.filter((project) => project.filterCategory === category).length;

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <h2 className="text-4xl font-black text-foreground tracking-tighter uppercase">
            Selected Works
          </h2>
          <p className="text-muted font-medium max-w-xl">
            Shipped security platforms, AI/MCP tooling, mobile IoT, and simulated hardware systems
          </p>
        </div>

        <div
          className="flex flex-wrap lg:flex-nowrap shrink-0 gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-2 whitespace-nowrap rounded-none border text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 ${
                  isActive
                    ? 'bg-foreground text-background border-foreground'
                    : 'bg-card text-muted border-border hover:text-foreground hover:border-foreground'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] font-mono ${
                    isActive ? 'text-background/75' : 'text-muted'
                  }`}
                >
                  {countFor(category)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, index) => (
          <ProjectCard key={project.id} index={index} {...project} />
        ))}
      </div>
    </div>
  );
}
