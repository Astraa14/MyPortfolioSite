export function Footer() {
  return (
    <footer className="py-12 border-t border-border mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-muted text-xs font-bold uppercase tracking-widest">
          © {new Date().getFullYear()} Built with React, Tailwind, and caffeine
        </div>

        <div className="text-muted/60 text-[10px] font-black uppercase tracking-[0.2em]">
          <span className="text-foreground">From silicon to screen</span> — every layer matters
        </div>
      </div>
    </footer>
  );
}
