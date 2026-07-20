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
      <nav className="flex-1 space-y-2 pt-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToSection(item.id)}
            className="flex items-center gap-4 w-full px-4 py-3 rounded-none text-muted hover:text-foreground hover:bg-foreground/5 mt-1 transition-all group"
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
          className="w-full py-4 bg-foreground text-background rounded-none font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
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
          className="flex items-center gap-4 w-full px-4 py-3 rounded-none text-muted hover:text-foreground hover:bg-foreground/5 transition-all group"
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
