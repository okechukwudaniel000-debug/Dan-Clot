import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

interface NavigationProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'Collections', id: 'collections' },
  { label: 'Featured', id: 'featured' },
  { label: 'Lookbook', id: 'lookbook' },
  { label: 'Journal', id: 'story' },
  { label: 'Contact', id: 'contact' },
];

export default function Navigation({ onNavigate }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { totalCount, setIsOpen } = useCart();

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 w-full bg-surface/95 border-b border-hairline">
        <div className="max-w-[1400px] mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="font-display text-lg sm:text-xl font-bold tracking-[0.18em] text-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            DANIEL CLOTHINGS
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-[0.16em] text-secondary"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-primary transition-colors duration-200 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-current hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Action & Theme Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-full border border-hairline flex items-center justify-center text-primary hover:border-current transition-colors duration-200 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label={`Open shopping bag with ${totalCount} items`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111113] text-white dark:bg-[#F4F4F6] dark:text-[#09090B] text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-200 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="tabular-nums">Bag ({totalCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-10 h-10 rounded-full border border-hairline flex items-center justify-center text-primary cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/50"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed inset-y-0 right-0 z-50 w-72 bg-surface border-l border-hairline p-6 flex flex-col justify-between shadow-2xl"
              aria-label="Mobile Navigation"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-hairline">
                  <span className="font-display text-sm font-bold tracking-[0.18em] text-primary">
                    MENU
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="w-10 h-10 rounded-full border border-hairline flex items-center justify-center text-primary cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-5">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.id);
                      }}
                      className="font-display text-lg tracking-wider text-primary hover:text-gold transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-hairline text-xs text-muted space-y-1">
                <p className="font-semibold text-primary">Lagos Flagship Atelier</p>
                <p>+234 913 271 5125</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
