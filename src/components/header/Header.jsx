import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Clapperboard } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const navItems = [
  { label: 'Opening', id: 'home' },
  { label: 'Story', id: 'about' },
  { label: 'Arsenal', id: 'arsenal' },
  { label: 'Reel', id: 'portfolio' },
  { label: 'Laurels', id: 'certificates' },
  { label: 'Finale', id: 'contact' },
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (id) => {
    setIsMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      className="fixed w-full z-50"
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.7, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="flex items-center justify-between px-5 sm:px-8 py-4 transition-all duration-500"
        style={{
          background: hasScrolled ? 'var(--nav-bg)' : 'transparent',
          backdropFilter: hasScrolled ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: hasScrolled ? 'blur(16px)' : 'none',
          borderBottom: hasScrolled ? '1px solid var(--nav-border)' : '1px solid transparent',
          boxShadow: hasScrolled ? '0 12px 40px -20px var(--shadow-color)' : 'none',
        }}
      >
        {/* Brand */}
        <button
          onClick={() => handleSmoothScroll('home')}
          className="flex items-center gap-3 group"
          aria-label="Back to opening scene"
        >
          <motion.span
            className="p-2 rounded-xl"
            style={{
              background: 'linear-gradient(120deg, var(--accent), var(--accent-2))',
              color: '#fff',
            }}
            whileHover={{ rotate: [0, -12, 12, 0], scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <Clapperboard className="w-5 h-5" />
          </motion.span>
          <span className="font-display text-2xl font-bold tracking-tight">
            <span className="text-gilded italic">Aayush</span>
            <span className="hidden sm:inline font-grotesk text-[0.55rem] uppercase tracking-[0.35em] ml-2 align-middle" style={{ color: 'var(--ink-faint)' }}>
              Studios
            </span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navItems.map(({ label, id }) => (
              <li key={id}>
                <button
                  onClick={() => handleSmoothScroll(id)}
                  className="sweep-underline font-grotesk text-sm tracking-wide transition-colors duration-300"
                  style={{ color: 'var(--ink-soft)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ink-soft)')}
                >
                  {label}
                </button>
              </li>
            ))}

            {/* Theme toggle — Day Shoot / Night Shoot */}
            <li>
              <motion.button
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to Day Shoot (light mode)' : 'Switch to Night Shoot (dark mode)'}
                className="flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-full border font-grotesk text-[0.65rem] uppercase tracking-[0.25em]"
                style={{
                  borderColor: 'var(--card-border)',
                  background: 'var(--card)',
                  color: 'var(--ink-soft)',
                }}
                whileHover={{ scale: 1.06, borderColor: 'var(--accent)' }}
                whileTap={{ scale: 0.94 }}
              >
                {theme === 'dark' ? 'Night Shoot' : 'Day Shoot'}
                <motion.span
                  key={theme}
                  className="p-1.5 rounded-full"
                  style={{
                    background: 'linear-gradient(120deg, var(--accent), var(--accent-2))',
                    color: '#fff',
                  }}
                  initial={{ rotate: -120, scale: 0.5 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 16 }}
                >
                  {theme === 'dark' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                </motion.span>
              </motion.button>
            </li>
          </ul>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 lg:hidden">
          <motion.button
            onClick={toggleTheme}
            aria-label="Toggle day / night mode"
            className="p-2.5 rounded-full border"
            style={{ borderColor: 'var(--card-border)', background: 'var(--card)', color: 'var(--accent)' }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </motion.button>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            className="p-2.5 rounded-full border"
            style={{ borderColor: 'var(--card-border)', background: 'var(--card)', color: 'var(--ink)' }}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden mx-4 mt-2 rounded-2xl overflow-hidden"
            style={{
              background: 'var(--nav-bg)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
              border: '1px solid var(--nav-border)',
              boxShadow: '0 24px 60px -20px var(--shadow-color)',
            }}
          >
            <ul className="py-3">
              {navItems.map(({ label, id }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <button
                    onClick={() => handleSmoothScroll(id)}
                    className="w-full text-left px-6 py-3.5 font-grotesk text-base flex items-center justify-between group"
                    style={{ color: 'var(--ink)' }}
                  >
                    {label}
                    <span className="font-grotesk text-[0.6rem] uppercase tracking-[0.3em]" style={{ color: 'var(--ink-faint)' }}>
                      0{i + 1}
                    </span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Header;
