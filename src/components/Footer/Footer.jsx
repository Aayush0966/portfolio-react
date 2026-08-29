import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUp, Quote, Clapperboard, Sun, Moon } from 'lucide-react';
import portfolioData from '../../../userData';
import { useTheme } from '../../context/ThemeContext';

const { personalInfo } = portfolioData;

const quotes = [
  { text: 'Code is poetry in motion', author: 'Anonymous' },
  { text: 'Simplicity is the ultimate sophistication', author: 'Leonardo da Vinci' },
  { text: 'Design is not just what it looks like, design is how it works', author: 'Steve Jobs' },
  { text: 'Innovation distinguishes between a leader and a follower', author: 'Steve Jobs' },
];

const Footer = () => {
  const [currentQuote, setCurrentQuote] = useState(0);
  const { theme } = useTheme();

  useEffect(() => {
    const timer = setInterval(
      () => setCurrentQuote((prev) => (prev + 1) % quotes.length),
      5000
    );
    return () => clearInterval(timer);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const socials = [
    { icon: Github, href: personalInfo.socialLinks.github, label: 'GitHub' },
    { icon: Linkedin, href: personalInfo.socialLinks.linkedin, label: 'LinkedIn' },
    { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
  ];

  const credits = [
    { role: 'Written & Directed by', value: personalInfo.fullName },
    { role: 'Starring', value: 'React · Vite · Tailwind · Framer Motion' },
    { role: 'Shot on Location in', value: personalInfo.location },
  ];

  return (
    <footer
      className="relative overflow-hidden pt-20 pb-10 px-5 sm:px-8"
      style={{ background: 'var(--bar)', color: 'var(--bar-ink)' }}
    >
      {/* Film grain over the credits roll */}
      <div className="film-grain" style={{ opacity: 0.07 }} aria-hidden="true" />

      {/* Animated gold divider on top */}
      <motion.div
        className="absolute top-0 left-0 w-full h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, var(--accent), var(--accent-2), transparent)',
          backgroundSize: '200% 100%',
        }}
        animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Scene marker */}
        <div className="flex justify-center mb-10">
          <span className="scene-marker" style={{ color: 'var(--bar-ink)', opacity: 0.6 }}>
            <Clapperboard className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            The End — Credits
          </span>
        </div>

        {/* Rolling quote */}
        <div className="text-center mb-12 min-h-[4.5rem] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuote}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -22 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-2"
            >
              <Quote className="w-5 h-5" style={{ color: 'var(--accent)' }} />
              <p className="font-display italic text-lg sm:text-xl max-w-xl" style={{ color: 'var(--bar-ink)' }}>
                &ldquo;{quotes[currentQuote].text}&rdquo;
              </p>
              <span className="font-grotesk text-xs uppercase tracking-[0.3em]" style={{ color: 'var(--accent)' }}>
                — {quotes[currentQuote].author}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Credits table */}
        <div className="space-y-4 mb-12">
          {credits.map(({ role, value }) => (
            <div
              key={role}
              className="flex flex-col sm:flex-row sm:items-baseline justify-center gap-1 sm:gap-6 text-center"
            >
              <span
                className="font-grotesk text-xs uppercase tracking-[0.35em] sm:w-64 sm:text-right"
                style={{ color: 'var(--bar-ink)', opacity: 0.55 }}
              >
                {role}
              </span>
              <span className="font-display text-lg font-semibold sm:w-64 sm:text-left" style={{ color: 'var(--bar-ink)' }}>
                {value}
              </span>
            </div>
          ))}
        </div>

        {/* Socials + back to top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8 pt-8 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <p className="font-grotesk text-sm" style={{ color: 'var(--bar-ink)', opacity: 0.6 }}>
            © {new Date().getFullYear()} {personalInfo.fullName} · Now showing in {theme === 'light' ? 'Daylight' : 'Moonlight'} {theme === 'light' ? <Sun className="inline w-3.5 h-3.5" /> : <Moon className="inline w-3.5 h-3.5" />}
          </p>

          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2.5 rounded-full border"
                style={{ borderColor: 'rgba(255,255,255,0.12)', color: 'var(--bar-ink)' }}
                whileHover={{ scale: 1.15, rotate: 6, borderColor: 'var(--accent)', color: 'var(--accent)' }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 350, damping: 14 }}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          <motion.button
            onClick={scrollTop}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-grotesk text-xs uppercase tracking-[0.25em] border"
            style={{ borderColor: 'rgba(255,255,255,0.12)', color: 'var(--bar-ink)' }}
            whileHover={{ scale: 1.06, y: -3, borderColor: 'var(--accent)' }}
            whileTap={{ scale: 0.94 }}
          >
            Rewind <ArrowUp className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
