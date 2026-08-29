import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import 'devicon/devicon.min.css';
import SectionHeader from '../common/SectionHeader';

/* ------------------------------------------------------------------ */
/*  Skill data — preserved from the beloved Arsenal, extended          */
/* ------------------------------------------------------------------ */
const skills = [
  { name: 'JavaScript', icon: 'devicon-javascript-plain colored', tint: '#F7DF1E' },
  { name: 'TypeScript', icon: 'devicon-typescript-plain colored', tint: '#3178C6' },
  { name: 'Python', icon: 'devicon-python-plain colored', tint: '#3776AB' },
  { name: 'HTML5', icon: 'devicon-html5-plain colored', tint: '#E44D26' },
  { name: 'ReactJS', icon: 'devicon-react-original colored', tint: '#61DAFB' },
  { name: 'NodeJS', icon: 'devicon-nodejs-plain colored', tint: '#339933' },
  { name: 'Next.js', icon: 'devicon-nextjs-plain colored', tint: '#8a8a8a' },
  { name: 'Prisma', icon: 'devicon-prisma-plain colored', tint: '#5a67d8' },
  { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored', tint: '#336791' },
  { name: 'Express', icon: 'devicon-express-original colored', tint: '#8a8a8a' },
  { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain colored', tint: '#06B6D4' },
  { name: 'MongoDB', icon: 'devicon-mongodb-plain colored', tint: '#47A248' },
];

const tools = [
  { name: 'Git', icon: 'devicon-git-plain colored', tint: '#F05032' },
  { name: 'GitHub', icon: 'devicon-github-original colored', tint: '#8a8a8a' },
  { name: 'VS Code', icon: 'devicon-vscode-plain colored', tint: '#007ACC' },
  { name: 'Postman', icon: 'devicon-postman-plain colored', tint: '#FF6C37' },
  { name: 'Docker', icon: 'devicon-docker-plain colored', tint: '#2496ED' },
  { name: 'Figma', icon: 'devicon-figma-plain colored', tint: '#F24E1E' },
];

/* ------------------------------------------------------------------ */
/*  A single arsenal chip — colored aura + spring pop                  */
/* ------------------------------------------------------------------ */
const ArsenalChip = ({ item, variants }) => (
  <motion.div
    variants={variants}
    className="group relative flex items-center gap-3 px-5 sm:px-7 py-3 sm:py-4 rounded-2xl border cursor-default"
    style={{
      background: 'var(--card)',
      borderColor: 'var(--chip-border)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      boxShadow: '0 14px 34px -18px var(--shadow-color)',
    }}
    whileHover={{
      scale: 1.1,
      y: -6,
      borderColor: item.tint,
      boxShadow: `0 18px 40px -12px ${item.tint}66`,
      transition: { type: 'spring', stiffness: 340, damping: 15 },
    }}
    whileTap={{ scale: 0.94 }}
  >
    {/* Tinted aura that blooms on hover */}
    <span
      aria-hidden="true"
      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      style={{ background: `radial-gradient(circle at 30% 20%, ${item.tint}2e, transparent 70%)` }}
    />
    <motion.i
      className={`${item.icon} text-2xl sm:text-3xl relative z-10`}
      whileHover={{ rotate: [0, -12, 12, 0], scale: 1.15 }}
      transition={{ duration: 0.5 }}
    />
    <span
      className="font-grotesk font-medium text-base sm:text-lg relative z-10"
      style={{ color: 'var(--chip-text)' }}
    >
      {item.name}
    </span>
  </motion.div>
);

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
const SkillsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 26, scale: 0.92 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', stiffness: 220, damping: 18 },
    },
  };

  const labelVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  return (
    <motion.section
      id="arsenal"
      ref={sectionRef}
      className="scene vignette min-h-screen flex flex-col justify-center items-center py-28 px-4 sm:px-8"
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {/* Atmosphere — the same breathing glows the Arsenal is loved for */}
      <div className="scene-sky" style={{ opacity: 0.4 }} />
      <div
        className="orb orb-drift w-[36rem] h-[36rem] -top-52 -left-52"
        style={{ background: 'var(--glow-a)' }}
        aria-hidden="true"
      />
      <div
        className="orb orb-drift-slow w-[36rem] h-[36rem] -bottom-52 -right-52"
        style={{ background: 'var(--glow-b)' }}
        aria-hidden="true"
      />
      <div className="film-grain" aria-hidden="true" />

      <SectionHeader
        scene="Scene 03 — The Arsenal"
        title="The Arsenal"
        tagline="Every craftsperson has a workshop. These are the instruments on the bench."
      />

      {/* Technologies */}
      <motion.p
        variants={labelVariants}
        className="font-grotesk text-xs uppercase tracking-[0.4em] mb-6"
        style={{ color: 'var(--ink-faint)' }}
      >
        — Weapons of Choice —
      </motion.p>
      <motion.div
        variants={containerVariants}
        className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-6xl mb-16 sm:mb-20"
      >
        {skills.map((skill) => (
          <ArsenalChip key={skill.name} item={skill} variants={itemVariants} />
        ))}
      </motion.div>

      {/* Tools */}
      <motion.p
        variants={labelVariants}
        className="font-grotesk text-xs uppercase tracking-[0.4em] mb-6"
        style={{ color: 'var(--ink-faint)' }}
      >
        — Behind the Camera —
      </motion.p>
      <motion.div
        variants={containerVariants}
        className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-5xl"
      >
        {tools.map((tool) => (
          <ArsenalChip key={tool.name} item={tool} variants={itemVariants} />
        ))}
      </motion.div>
    </motion.section>
  );
};

export default SkillsSection;
