import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState } from 'react';
import { menuItems, scrollToSection } from '../nav';
import { useThemeContext } from '../ThemeProvider';
import { useActiveSection } from '../hooks/useActiveSection';

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useThemeContext();
  const activeSection = useActiveSection(menuItems.map((item) => item.id));

  const navigate = (id: string) => {
    scrollToSection(id);
    setOpen(false);
  };

  return (
    <header className="lg:hidden fixed top-0 left-0 right-0 z-50 border-b border-border bg-card/95 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 h-16">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-3"
        >
          <div className="w-9 h-9 rounded-full bg-foreground/10 overflow-hidden shrink-0">
            <img
              src="/avatar.png"
              alt="Cee Jay Niño"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="font-bold text-foreground text-sm">Cee Jay Niño</span>
        </button>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="w-10 h-10 flex items-center justify-center rounded-none text-foreground hover:bg-foreground/5 transition-colors"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-label="Close menu overlay"
              className="fixed inset-0 top-16 bg-background/80 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 top-full border-b border-border bg-card shadow-lg"
            >
              <div className="p-4 space-y-1">
                {menuItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex items-center gap-4 w-full px-4 py-3 rounded-none border-l-2 transition-all ${
                        isActive
                          ? 'text-foreground bg-foreground/5 border-foreground font-bold'
                          : 'text-muted border-transparent hover:text-foreground hover:bg-foreground/5 font-medium'
                      }`}
                    >
                      <span className="text-sm">{item.label}</span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex items-center gap-4 w-full px-4 py-3 rounded-none text-muted hover:text-foreground hover:bg-foreground/5 transition-all"
                >
                  {theme === 'light' ? (
                    <Moon className="w-5 h-5" />
                  ) : (
                    <Sun className="w-5 h-5" />
                  )}
                  <span className="font-medium text-sm">
                    {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="w-full mt-2 py-4 bg-foreground text-background rounded-none font-bold text-sm"
                >
                  Hire Me
                </button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
