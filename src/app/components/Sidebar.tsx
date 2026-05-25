import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { menuItems, scrollToSection } from '../nav';
import { useThemeContext } from '../ThemeProvider';

export function Sidebar() {
  const { theme, toggleTheme } = useThemeContext();

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="hidden lg:flex flex-col w-72 h-screen fixed left-0 top-0 border-r border-border bg-card p-8 z-50 overflow-y-auto"
    >
      <div className="flex items-center gap-4 mb-16">
        <div className="w-12 h-12 rounded-full bg-foreground/10 overflow-hidden">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=CeeJay"
            alt="Cee Jay Niño"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h2 className="font-bold text-foreground text-sm leading-none">Cee Jay Niño</h2>
          <p className="text-muted text-xs mt-1">Computer Engineer</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToSection(item.id)}
            className="flex items-center gap-4 w-full px-4 py-3 rounded-xl text-muted hover:text-foreground hover:bg-foreground/5 mt-1 transition-all group"
          >
            <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-8 flex flex-col gap-4">
        <button
          type="button"
          onClick={() => scrollToSection('contact')}
          className="w-full py-4 bg-foreground text-background rounded-2xl font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          Hire Me
          <motion.span
            animate={{ x: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            ↗
          </motion.span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          className="flex items-center gap-4 w-full px-4 py-3 rounded-xl text-muted hover:text-foreground hover:bg-foreground/5 transition-all group"
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          ) : (
            <Sun className="w-5 h-5 group-hover:rotate-45 transition-transform" />
          )}
          <span className="font-medium text-sm">{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
        </button>
      </div>
    </motion.aside>
  );
}
