import { motion } from 'motion/react';
import { Github, ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  index: number;
  image?: string;
  githubUrl?: string;
}

export function ProjectCard({ title, category, description, index, image, githubUrl }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group bg-card rounded-[2rem] border border-border overflow-hidden hover:border-foreground transition-all duration-500"
    >
      <div className="aspect-[16/10] bg-foreground/5 overflow-hidden relative">
        {image ? (
          <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:scale-110 transition-transform duration-700">
            <span className="text-foreground font-black text-6xl uppercase tracking-tighter select-none">
              {title.slice(0, 2)}
            </span>
          </div>
        )}
        <div className="absolute top-6 left-6">
          <span className="px-3 py-1 rounded-full bg-card/80 backdrop-blur-md border border-border text-[10px] font-bold text-foreground uppercase tracking-widest leading-none">
            {category}
          </span>
        </div>
      </div>
      
      <div className="p-8 space-y-4">
        <div className="flex items-start justify-between">
          <h3 className="text-2xl font-bold text-foreground leading-tight">
            {title}
          </h3>
          <div className="flex gap-2">
            <a 
              href={githubUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-all duration-300 cursor-pointer"
              onClick={(e) => e.stopPropagation()}
            >
              <Github className="w-5 h-5" />
            </a>
            <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-all duration-300">
              <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
            </div>
          </div>
        </div>
        <p className="text-muted text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}