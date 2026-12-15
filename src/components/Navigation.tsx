import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Home, ShoppingBag, Star, Info, Mail, Sun, Moon } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const menuItems = [
    { name: 'Home', icon: Home },
    { name: 'Collections', icon: ShoppingBag },
    { name: 'Reviews', icon: Star },
    { name: 'About', icon: Info },
    { name: 'Contact', icon: Mail },
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-6 left-6 z-50 p-4 rounded-full border border-gold/50 glass text-gold hover:bg-gold hover:text-black transition-all duration-300"
      >
        <Menu className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-50 w-80 bg-surface border-r border-gold/20 p-8 shadow-2xl glass"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 text-gold hover:text-white"
              >
                <X className="w-8 h-8" />
              </button>
              
              <button
                onClick={toggleTheme}
                className="absolute top-6 right-20 text-gold hover:text-white"
              >
                {theme === 'dark' ? <Sun className="w-8 h-8" /> : <Moon className="w-8 h-8" />}
              </button>

              <nav className="mt-16 space-y-8">
                {menuItems.map((item) => (
                  <a
                    key={item.name}
                    href={`#${item.name.toLowerCase()}`}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-4 text-2xl font-display text-theme hover:text-gold transition-colors"
                  >
                    <item.icon className="w-6 h-6" />
                    <span>{item.name}</span>
                  </a>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
