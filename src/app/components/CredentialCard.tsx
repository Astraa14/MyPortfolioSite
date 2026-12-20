import { useEffect, useId, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ExternalLink, ShieldCheck, X } from 'lucide-react';
import type { CredentialItem } from '../data/credentials';

interface CredentialCardProps extends CredentialItem {
  index: number;
}

export function CredentialCard({
  title,
  issuer,
  filterCategory,
  kindBadge,
  issuedDate,
  credentialId,
  scope,
  summary,
  image,
  verifyUrl,
  topics,
  index,
}: CredentialCardProps) {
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

  const previewTopics = topics.slice(0, 3);
  const extraCount = topics.length - previewTopics.length;

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, delay: Math.min(index * 0.05, 0.2) }}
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
        <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-card border-b border-border shrink-0">
          <span className="px-2 py-0.5 rounded-none bg-foreground/5 border border-border text-[10px] font-bold text-foreground uppercase tracking-widest leading-none">
            {kindBadge}
          </span>

          {verifyUrl ? (
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-none bg-foreground text-background text-[10px] font-bold uppercase tracking-widest leading-none">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              Verified
            </span>
          ) : (
            <span className="text-[10px] font-mono text-muted uppercase tracking-wider">
              {filterCategory}
            </span>
          )}
        </div>

        <div className="aspect-[16/10] bg-white overflow-hidden relative border-b border-border shrink-0 p-3">
          <img
            src={image}
            alt={`${title} certificate`}
            className="w-full h-full object-contain transform group-hover:scale-[1.03] transition-transform duration-500"
          />
        </div>

        <div className="p-6 flex flex-col flex-1 justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <p className="text-[11px] font-bold text-muted uppercase tracking-wider truncate">
                  {issuer}
                </p>
                <h3 className="text-lg font-black text-foreground leading-tight tracking-tight">
                  {title}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {verifyUrl && (
                  <a
                    href={verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify ${title}`}
                    title="Verify Credential"
                    onClick={(e) => e.stopPropagation()}
                    className="w-9 h-9 rounded-none border border-border flex items-center justify-center text-muted hover:text-background hover:bg-foreground hover:border-foreground transition-colors duration-200"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}

                <button
                  type="button"
                  aria-label={`Preview ${title} certificate`}
                  title="Preview Certificate"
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

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-muted">
              <span>{issuedDate}</span>
              <span>·</span>
              <span className="truncate max-w-[200px]" title={credentialId}>
                ID: {credentialId}
              </span>
            </div>

            <p className="text-muted text-sm leading-relaxed">{summary}</p>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/70">
            {previewTopics.map((topic) => (
              <span
                key={topic}
                className="px-2 py-0.5 border border-border rounded-none text-[11px] font-medium text-muted"
              >
                {topic}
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
              className="bg-card rounded-none border border-foreground max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative bg-white border-b border-border p-4 sm:p-6">
                <img
                  src={image}
                  alt={`${title} certificate`}
                  className="w-full max-h-[420px] object-contain mx-auto"
                />
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-none bg-card/90 backdrop-blur-sm border border-border flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition-colors absolute top-4 right-4"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 bg-foreground text-background rounded-none text-[10px] font-bold uppercase tracking-widest leading-none">
                      {filterCategory}
                    </span>
                    <span className="px-2.5 py-1 border border-border rounded-none text-[10px] font-bold uppercase tracking-widest leading-none text-muted">
                      {kindBadge}
                    </span>
                    {scope && (
                      <span className="px-2.5 py-1 border border-border rounded-none text-[10px] font-mono text-muted leading-none">
                        {scope}
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-bold text-muted uppercase tracking-wider">
                    {issuer}
                  </p>
                  <h2 id={titleId} className="text-2xl sm:text-3xl font-black text-foreground">
                    {title}
                  </h2>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-muted pt-1">
                    <span>Issued: {issuedDate}</span>
                    <span>·</span>
                    <span>Credential ID: {credentialId}</span>
                  </div>
                </div>

                <p className="text-muted text-sm sm:text-base leading-relaxed">{summary}</p>

                <div className="space-y-3 pt-4 border-t border-border">
                  <h3 className="text-xs font-bold text-muted uppercase tracking-wider">
                    Validated Competencies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((topic) => (
                      <span
                        key={topic}
                        className="px-3 py-1 border border-border rounded-none text-xs font-medium text-muted"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-border">
                  {verifyUrl ? (
                    <a
                      href={verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 bg-foreground text-background rounded-none font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center gap-2"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      Verify Credential
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="px-4 py-2.5 border border-border rounded-none text-xs font-mono text-muted">
                      Issued Membership Document · ID {credentialId}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
