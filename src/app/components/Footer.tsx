export function Footer() {
  return (
    <footer className="py-12 border-t border-border mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-muted text-xs font-bold uppercase tracking-widest">
          © {new Date().getFullYear()} Cee Jay Niño · Built with React, TypeScript &amp; Tailwind
        </div>

        <div className="text-muted/80 text-[10px] font-black uppercase tracking-[0.2em]">
          <span className="text-foreground">From silicon to security</span> — every layer matters
        </div>
      </div>
    </footer>
  );
}
