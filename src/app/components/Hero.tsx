import { motion } from 'motion/react';
import { Download, ArrowUpRight } from 'lucide-react';
import { scrollToSection } from '../nav';
import { apiUrl } from '@/lib/api';

export function Hero() {
  const handleResumeDownload = async () => {
    const res = await fetch(apiUrl('/api/resume'), { method: 'HEAD' });
    if (res.ok) {
      window.location.href = apiUrl('/api/resume');
    } else {
      alert("Resume isn't available yet — check back soon!");
    }
  };

  return (
    <div className="py-20 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-12"
      >
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/5 border border-border text-[10px] font-bold text-muted uppercase tracking-widest"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Available for New projects
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-black text-foreground leading-[0.9] tracking-tighter">
            Hey, I'm Cee Jay.
          </h1>

          <p className="text-2xl md:text-3xl font-bold text-foreground">
            Software and Web Developer
          </p>

          <p className="text-lg text-muted max-w-2xl leading-relaxed">
            Computer Engineering student & Technical Builder with 3 years of experience providing custom hardware and software solutions. Expert in full-stack development, prototype design of embedded systems, and hardware debugging, with experience of taking complete responsibility for a project from configuring microcontrollers and wireless modules to creating user-friendly interfaces. Expert in building the connection between hardware circuits and software, and optimizing the performance of the whole system.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => scrollToSection('experience')}
            className="px-8 py-4 bg-foreground text-background rounded-none font-bold transition-all hover:scale-105 active:scale-95 flex items-center gap-2 group"
          >
            Experience
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('projects')}
            className="px-8 py-4 bg-card border-2 border-border text-foreground rounded-none font-bold transition-all hover:border-foreground hover:scale-105 active:scale-95 flex items-center gap-2 group"
          >
            Explore Works
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>

          <button
            type="button"
            onClick={handleResumeDownload}
            className="px-6 py-4 text-muted font-bold hover:text-foreground transition-colors flex items-center gap-2"
          >
            <Download className="w-5 h-5" />
            Resume
          </button>
        </div>
      </motion.div>
    </div>
  );
}
