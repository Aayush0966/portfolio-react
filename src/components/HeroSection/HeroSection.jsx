import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from 'framer-motion';
import {
  Download,
  ArrowDownRight,
  Github,
  Linkedin,
  Mail,
  Clapperboard,
  Sun,
  Moon,
  MapPin,
  Sparkles,
} from 'lucide-react';
import avatar from '/src/assets/avatar.png';
import portfolioData from '../../../userData';
import { useTheme } from '../../context/ThemeContext';

const { personalInfo, stats } = portfolioData;

/* ------------------------------------------------------------------ */
/*  Typewriter hook                                                    */
/* ------------------------------------------------------------------ */
function useTypewriter(phrases, typeSpeed = 85, holdMs = 2100) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const phrase = phrases[index];
    let timer;

    if (text.length < phrase.length) {
      timer = setTimeout(() => setText(phrase.slice(0, text.length + 1)), typeSpeed);
    } else {
      timer = setTimeout(() => {
        setText('');
        setIndex((i) => (i + 1) % phrases.length);
      }, holdMs);
    }
    return () => clearTimeout(timer);
  }, [text, index, phrases, typeSpeed, holdMs]);

  return text;
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */
export default function HeroSection() {
  const { theme } = useTheme();
  const sectionRef = useRef(null);
  const typed = useTypewriter(personalInfo.roles);

  /* Mouse-driven parallax ------------------------------------------- */
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 60, damping: 18 });
  const smy = useSpring(my, { stiffness: 60, damping: 18 });

  const sunX = useTransform(smx, [0, 1], ['-6%', '6%']);
  const sunY = useTransform(smy, [0, 1], ['-4%', '6%']);
  const raysX = useTransform(smx, [0, 1], ['3%', '-3%']);
  const avatarX = useTransform(smx, [0, 1], [14, -14]);
  const avatarY = useTransform(smy, [0, 1], [10, -10]);
  const copyX = useTransform(smx, [0, 1], [-8, 8]);

  /* Scroll-driven exit (scene drifts up & dims as you leave) -------- */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const skyOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.25]);

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  /* Cinematic entrance variants -------------------------------------- */
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 1.1 } },
  };
  const rise = {
    hidden: { opacity: 0, y: 42, filter: 'blur(6px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const statsList = [
    { value: stats.projects, label: 'Projects Shipped' },
    { value: stats.commits, label: 'Commits Pushed' },
    { value: stats.coffeeCups, label: 'Cups of Coffee' },
  ];

  const socials = [
    { Icon: Github, url: personalInfo.socialLinks.github, label: 'GitHub' },
    { Icon: Linkedin, url: personalInfo.socialLinks.linkedin, label: 'LinkedIn' },
    { Icon: Mail, url: `mailto:${personalInfo.email}`, label: 'Email' },
  ];

  return (
    <motion.section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="scene vignette min-h-screen flex flex-col justify-center relative pt-28 pb-16 px-5 sm:px-8 lg:px-14"
      initial="hidden"
      animate="visible"
      variants={container}
    >
      {/* ---- Atmosphere: sky, sun, rays, grain ---- */}
      <motion.div className="scene-sky" style={{ opacity: skyOpacity }} />

      {/* The "sun" — a big warm orb that follows the cursor gently */}
      <motion.div
        aria-hidden="true"
        className="orb w-[42rem] h-[42rem] -top-64 left-1/2 -ml-[21rem] orb-drift-slow"
        style={{
          x: sunX,
          y: sunY,
          background:
            theme === 'light'
              ? 'radial-gradient(circle, rgba(255,199,110,0.75) 0%, rgba(255,170,70,0.25) 45%, transparent 70%)'
              : 'radial-gradient(circle, rgba(96,165,250,0.35) 0%, rgba(59,130,246,0.12) 45%, transparent 70%)',
        }}
      />
      <motion.div
        aria-hidden="true"
        className="orb w-[30rem] h-[30rem] -bottom-40 -left-40 orb-drift"
        style={{ background: 'var(--glow-b)' }}
      />
      <motion.div
        aria-hidden="true"
        className="orb w-[26rem] h-[26rem] -bottom-32 -right-24 orb-drift-slow"
        style={{ background: 'var(--glow-a)' }}
      />

      {/* Light rays fanning down like a projector / sunrise */}
      <motion.div aria-hidden="true" className="absolute inset-0" style={{ x: raysX }}>
        {[-2, -1, 0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="ray"
            style={{ transform: `translateX(-50%) rotate(${i * 13}deg)` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.55, 0.35] }}
            transition={{ delay: 1.2 + i * 0.15, duration: 2.2, ease: 'easeOut' }}
          />
        ))}
      </motion.div>

      <div className="film-grain" aria-hidden="true" />

      {/* ---- Content ---- */}
      <motion.div
        className="max-w-screen-2xl mx-auto w-full relative z-10 flex flex-col lg:flex-row items-center justify-between gap-14 lg:gap-10"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {/* Copy column */}
        <motion.div className="w-full lg:w-3/5 text-center lg:text-left" style={{ x: copyX }}>
          {/* Scene marker */}
          <motion.div variants={rise} className="flex justify-center lg:justify-start mb-7">
            <span className="scene-marker">
              <Clapperboard className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              Scene 01 — The Opening Shot
            </span>
          </motion.div>

          {/* Greeting + name */}
          <motion.p
            variants={rise}
            className="font-grotesk text-lg sm:text-xl mb-4 flex items-center justify-center lg:justify-start gap-3"
            style={{ color: 'var(--ink-soft)' }}
          >
            <motion.span
              animate={{ rotate: [0, 18, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-block origin-bottom-right"
            >
              👋
            </motion.span>
            Hello, welcome to my little cinema of code
          </motion.p>

          <motion.h1
            variants={rise}
            className="font-display font-extrabold leading-[0.95] tracking-tight text-[clamp(2.9rem,8vw,6.5rem)]"
            style={{ color: 'var(--ink)' }}
          >
            I&apos;m{' '}
            <span className="text-gilded italic">
              {personalInfo.fullName}
            </span>
          </motion.h1>

          {/* Typewriter line */}
          <motion.p
            variants={rise}
            className="font-grotesk mt-6 text-[clamp(1.35rem,3.2vw,2.4rem)] h-[1.5em]"
            style={{ color: 'var(--ink-soft)' }}
          >
            a{' '}
            <span className="font-semibold" style={{ color: 'var(--accent)' }}>
              {typed}
            </span>
            <span className="caret" style={{ color: 'var(--accent-2)' }}>
              |
            </span>
          </motion.p>

          {/* Location chip */}
          <motion.div variants={rise} className="mt-6 flex justify-center lg:justify-start">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-grotesk glass-card"
              style={{ color: 'var(--ink-soft)' }}
            >
              <MapPin className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              {personalInfo.location}
              <span className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--ink-faint)' }}>
                · Now showing {theme === 'light' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                {theme === 'light' ? 'Day Shoot' : 'Night Shoot'}
              </span>
            </span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={rise}
            className="mt-10 flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start"
          >
            <motion.a
              href="https://drive.google.com/file/d/1Uvsb13j2-iW6-kpbPNLg4Zepn8KksDwz/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full font-grotesk font-semibold text-base sm:text-lg overflow-hidden"
              style={{
                background: 'linear-gradient(100deg, var(--accent), var(--accent-2))',
                color: '#fff',
                boxShadow: '0 18px 40px -14px var(--shadow-color)',
              }}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 380, damping: 16 }}
            >
              <span className="relative z-10">View Résumé</span>
              <motion.span
                className="relative z-10"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Download className="w-5 h-5" />
              </motion.span>
            </motion.a>

            <motion.a
              href="#portfolio"
              className="sweep-underline group inline-flex items-center gap-2 px-2 py-2 font-grotesk text-base sm:text-lg"
              style={{ color: 'var(--ink)' }}
              whileHover={{ x: 4 }}
            >
              Skip to the feature reel
              <motion.span
                className="inline-block"
                whileHover={{ rotate: 45 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <ArrowDownRight className="w-5 h-5" style={{ color: 'var(--accent)' }} />
              </motion.span>
            </motion.a>
          </motion.div>

          {/* Socials */}
          <motion.div
            variants={rise}
            className="mt-10 flex gap-4 justify-center lg:justify-start"
          >
            {socials.map(({ Icon, url, label }, i) => (
              <motion.a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="glass-card p-3 rounded-full"
                style={{ color: 'var(--ink-soft)' }}
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 1.9 + i * 0.12, type: 'spring', stiffness: 300, damping: 14 }}
                whileHover={{ scale: 1.18, rotate: 6, color: 'var(--accent)' }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Avatar column */}
        <motion.div className="w-full lg:w-2/5 flex flex-col items-center gap-10" style={{ x: avatarX, y: avatarY }}>
          <motion.div
            variants={rise}
            className="relative flex items-center justify-center"
          >
            {/* Rotating sunrise ring */}
            <div className="sun-ring absolute -inset-3 rounded-full opacity-80" style={{ filter: 'blur(1px)' }} aria-hidden="true" />
            <div
              className="absolute -inset-3 rounded-full"
              style={{ background: 'var(--bg)', opacity: 0.28, backdropFilter: 'blur(2px)' }}
              aria-hidden="true"
            />
            {/* Floating sparkle accents */}
            <motion.span
              className="absolute -top-4 -right-2"
              animate={{ y: [0, -10, 0], rotate: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Sparkles className="w-6 h-6" style={{ color: 'var(--accent)' }} />
            </motion.span>

            <motion.div
              className="relative z-10 w-60 h-60 sm:w-72 sm:h-72 lg:w-[22rem] lg:h-[22rem] rounded-full overflow-hidden glass-card"
              whileHover={{ scale: 1.04, rotate: -2 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            >
              <img
                src={avatar}
                alt={`${personalInfo.fullName} avatar`}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Stats strip */}
          <motion.div variants={rise} className="grid grid-cols-3 gap-4 w-full max-w-md">
            {statsList.map((s) => (
              <motion.div
                key={s.label}
                className="glass-card rounded-2xl px-3 py-5 text-center"
                whileHover={{ y: -6, scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              >
                <p className="font-display text-2xl sm:text-3xl font-bold" style={{ color: 'var(--ink)' }}>
                  {s.value}
                </p>
                <p className="font-grotesk text-[0.65rem] sm:text-xs uppercase tracking-[0.18em] mt-1" style={{ color: 'var(--ink-faint)' }}>
                  {s.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 1 }}
        style={{ color: 'var(--ink-faint)' }}
      >
        <span className="font-grotesk text-[0.6rem] uppercase tracking-[0.4em]">Roll the next scene</span>
        <span className="w-6 h-10 rounded-full border flex justify-center pt-2" style={{ borderColor: 'var(--ink-faint)' }}>
          <span className="wheel-dot w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
        </span>
      </motion.a>
    </motion.section>
  );
}
