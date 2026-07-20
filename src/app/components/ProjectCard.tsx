import { motion } from 'motion/react';
import { Github, ArrowUpRight, X, ExternalLink, Code, Home } from 'lucide-react';
import { useState } from 'react';

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  index: number;
  image?: string;
  githubUrl?: string;
  details?: {
    techStack?: string[];
    features?: string[];
    status?: string;
    homepage?: string;
  };
}

export function ProjectCard({ title, category, description, index, image, githubUrl, details }: ProjectCardProps) {
  const [showModal, setShowModal] = useState(false);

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
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowModal(true);
              }}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-all duration-300 cursor-pointer"
            >
              <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
            </button>
          </div>
        </div>
        <p className="text-muted text-sm leading-relaxed">
          {description}
        </p>
      </div>

      {showModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
          onClick={() => setShowModal(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-card rounded-[2rem] border border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8 space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <span className="px-3 py-1 rounded-full bg-foreground/5 border border-border text-[10px] font-bold text-foreground uppercase tracking-widest leading-none">
                    {category}
                  </span>
                  <h3 className="mt-2 text-3xl font-black text-foreground leading-tight">
                    {title}
                  </h3>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-all duration-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-muted leading-relaxed text-base">
                {description}
              </p>

              {details?.techStack && details.techStack.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-3">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {details.techStack.map((tech, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-foreground/5 border border-border text-sm font-medium text-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {details?.features && details.features.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-3">Features</h4>
                  <ul className="space-y-2">
                    {details.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted">
                        <Code className="w-4 h-4 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground/5 border border-border text-sm font-medium text-foreground hover:bg-foreground hover:text-background transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View on GitHub
                  </a>
                )}
                {details?.homepage && (
                  <a
                    href={details.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground/5 border border-border text-sm font-medium text-foreground hover:bg-foreground hover:text-background transition-all"
                  >
                    <Home className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
                {details?.status && (
                  <span className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-sm font-medium text-green-500">
                    {details.status}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}