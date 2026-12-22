import { useState } from 'react';
import { motion } from 'motion/react';
import { Download, ArrowUpRight, Loader2 } from 'lucide-react';
import { scrollToSection } from '../nav';
import { apiUrl } from '@/lib/api';

const QUICK_STATS = [
  { value: '3+ YRS', label: 'Building Systems' },
  { value: '8+', label: 'Shipped Projects' },
  { value: 'APPSEC', label: 'Posture & Scanners' },
  { value: 'AI · IOT', label: 'MCP, Agents & MCU' },
];

export function Hero() {
  const [resumeState, setResumeState] = useState<'idle' | 'checking' | 'unavailable'>('idle');

  const handleResumeDownload = async () => {
    setResumeState('checking');
    try {
      const res = await fetch(apiUrl('/api/resume'), { method: 'HEAD' });
      if (res.ok) {
        setResumeState('idle');
        window.location.href = apiUrl('/api/resume');
      } else {
        setResumeState('unavailable');
      }
    } catch {
      setResumeState('unavailable');
    }
  };

  return (
    <div className="py-16 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-12"
      >
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-none bg-foreground/5 border border-border text-[10px] font-bold text-muted uppercase tracking-widest"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Available for New Projects
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-black text-foreground leading-[0.98] md:leading-[0.92] tracking-tighter">
            Hey, I&apos;m Cee Jay.
          </h1>

          <p className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
            Full-Stack, Security &amp; Embedded Systems Engineer
          </p>

          <p className="text-lg text-muted max-w-2xl leading-relaxed">
            Computer Engineering student and technical builder with 3+ years of experience shipping
            end-to-end systems, from full-stack web apps and read-only application security platforms
            to offline AI agents, custom MCP servers, and embedded firmware. Focused on bridging
            hardware, security, and clean software across React, TypeScript, Express, Python,
            Flutter, Supabase, and microcontrollers.
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-4 items-center">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-foreground text-background rounded-none font-bold transition-all hover:scale-[1.03] active:scale-[0.98] flex items-center gap-2 group"
            >
              Explore Works
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('experience')}
              className="px-8 py-4 bg-card border-2 border-border text-foreground rounded-none font-bold transition-all hover:border-foreground hover:scale-[1.03] active:scale-[0.98] flex items-center gap-2 group"
            >
              Experience
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={handleResumeDownload}
              disabled={resumeState === 'checking'}
              className="px-6 py-4 text-muted font-bold hover:text-foreground transition-colors flex items-center gap-2 disabled:opacity-60"
            >
              {resumeState === 'checking' ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Download className="w-5 h-5" />
              )}
              Resume
            </button>
          </div>

          {resumeState === 'unavailable' && (
            <p className="text-xs font-medium text-muted border-l-2 border-foreground pl-3 py-1">
              Resume PDF isn&apos;t uploaded yet — reach out via{' '}
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="text-foreground underline underline-offset-4 font-bold"
              >
                Contact
              </button>{' '}
              below.
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 border border-border bg-card divide-y sm:divide-y-0 sm:divide-x divide-border">
          {QUICK_STATS.map((stat) => (
            <div key={stat.value} className="p-5 md:p-6 space-y-1">
              <div className="text-2xl font-black text-foreground tracking-tight leading-none">
                {stat.value}
              </div>
              <div className="text-[11px] font-bold text-muted uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
