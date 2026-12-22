import { motion, AnimatePresence } from 'motion/react';
import { Github, ArrowUpRight, X, ExternalLink, Code } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps extends ProjectItem {
  index: number;
}

export function ProjectCard({
  title,
  category,
  description,
  longDescription,
  index,
  image,
  featured,
  underConstruction,
  githubUrl,
  details,
}: ProjectCardProps) {
  const [showModal, setShowModal] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!showModal) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowModal(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showModal]);

  const badgeLabel = featured ? 'Flagship' : details.homepage ? 'Live' : null;
  const previewStack = details.techStack.slice(0, 4);
  const extraCount = details.techStack.length - previewStack.length;

  return (
    <>
      <motion.article
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.28, delay: Math.min(index * 0.05, 0.25) }}
        role="button"
        tabIndex={0}
        onClick={() => setShowModal(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setShowModal(true);
          }
        }}
        className="group flex flex-col h-full bg-card rounded-none border border-border overflow-hidden hover:border-foreground transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:border-foreground focus-visible:ring-1 focus-visible:ring-foreground"
      >
        <div className="aspect-[16/10] bg-foreground/5 overflow-hidden relative border-b border-border shrink-0">
          {image ? (
            <img
              src={image}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:scale-110 transition-transform duration-700">
              <span className="text-foreground font-black text-6xl uppercase tracking-tighter select-none">
                {title.slice(0, 2)}
              </span>
            </div>
          )}

          <div className="absolute top-4 left-4">
            <span className="px-2.5 py-1 rounded-none bg-card/90 backdrop-blur-md border border-border text-[10px] font-bold text-foreground uppercase tracking-widest leading-none">
              {category}
            </span>
          </div>

          {underConstruction ? (
            <div className="absolute top-4 right-4">
              <span className="inline-flex items-center px-2.5 py-1 rounded-none bg-card/95 backdrop-blur-md border border-amber-500/60 text-[10px] font-mono font-bold text-amber-700 dark:text-amber-400 uppercase tracking-widest leading-none">
                In Development
              </span>
            </div>
          ) : (
            badgeLabel && (
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none bg-foreground text-background text-[10px] font-bold uppercase tracking-widest leading-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  {badgeLabel}
                </span>
              </div>
            )
          )}
        </div>

        <div className="p-6 flex flex-col flex-1 justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xl font-black text-foreground leading-tight tracking-tight">
                {title}
              </h3>

              <div className="flex items-center gap-1.5 shrink-0">
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${title} on GitHub`}
                    title="View on GitHub"
                    onClick={(e) => e.stopPropagation()}
                    className="w-9 h-9 rounded-none border border-border flex items-center justify-center text-muted hover:text-background hover:bg-foreground hover:border-foreground transition-colors duration-200"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}

                {details.homepage && (
                  <a
                    href={details.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${title} live demo`}
                    title="Open Live Demo"
                    onClick={(e) => e.stopPropagation()}
                    className="w-9 h-9 rounded-none border border-border flex items-center justify-center text-muted hover:text-background hover:bg-foreground hover:border-foreground transition-colors duration-200"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}

                <button
                  type="button"
                  aria-label={`Inspect ${title} details`}
                  title="Inspect details"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowModal(true);
                  }}
                  className="w-9 h-9 rounded-none border border-border flex items-center justify-center text-foreground group-hover:bg-foreground group-hover:text-background group-hover:border-foreground transition-colors duration-200"
                >
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </button>
              </div>
            </div>

            <p className="text-muted text-sm leading-relaxed">{description}</p>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/70">
            {previewStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 border border-border rounded-none text-[11px] font-medium text-muted"
              >
                {tech}
              </span>
            ))}
            {extraCount > 0 && (
              <span className="px-2 py-0.5 border border-border rounded-none text-[11px] font-bold text-foreground">
                +{extraCount}
              </span>
            )}
          </div>
        </div>
      </motion.article>

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 backdrop-blur-sm p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.2 }}
              className="bg-card rounded-none border border-foreground max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {image && (
                <div className="relative h-52 sm:h-60 w-full bg-foreground/5 border-b border-border overflow-hidden">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    aria-label="Close modal"
                    className="absolute top-4 right-4 w-10 h-10 rounded-none bg-card/90 backdrop-blur-md border border-border flex items-center justify-center text-foreground hover:bg-foreground hover:text-background hover:border-foreground transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-none bg-foreground/5 border border-border text-[10px] font-bold text-foreground uppercase tracking-widest leading-none">
                        {category}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-none border text-[10px] font-bold uppercase tracking-widest leading-none ${
                          underConstruction
                            ? 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400'
                            : 'border-green-500/40 bg-green-500/10 text-green-600 dark:text-green-400'
                        }`}
                      >
                        {details.status}
                      </span>
                    </div>
                    <h3
                      id={titleId}
                      className="text-2xl sm:text-3xl font-black text-foreground leading-tight tracking-tight"
                    >
                      {title}
                    </h3>
                  </div>

                  {!image && (
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      aria-label="Close modal"
                      className="w-10 h-10 rounded-none border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <p className="text-muted leading-relaxed text-sm sm:text-base">
                  {longDescription}
                </p>

                <div>
                  <h4 className="text-xs font-black text-foreground uppercase tracking-widest mb-3">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {details.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-none bg-foreground/5 border border-border text-xs font-bold text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-black text-foreground uppercase tracking-widest mb-3">
                    Key Engineering &amp; Features
                  </h4>
                  <ul className="space-y-2.5">
                    {details.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-muted text-sm">
                        <Code className="w-4 h-4 mt-0.5 flex-shrink-0 text-foreground" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {githubUrl || details.homepage ? (
                  <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                    {details.homepage && (
                      <a
                        href={details.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-3 rounded-none bg-foreground text-background text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    )}
                    {githubUrl && (
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-3 rounded-none bg-card border border-border text-xs font-bold uppercase tracking-wider text-foreground hover:border-foreground hover:bg-foreground hover:text-background transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        View on GitHub
                      </a>
                    )}
                  </div>
                ) : (
                  underConstruction && (
                    <div className="pt-4 border-t border-border">
                      <span className="inline-block px-3 py-2 border border-amber-500/40 bg-amber-500/10 rounded-none text-xs font-mono text-amber-700 dark:text-amber-400">
                        In active development · Not yet open for public access
                      </span>
                    </div>
                  )
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
