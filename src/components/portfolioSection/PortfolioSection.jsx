import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import SectionHeader from '../common/SectionHeader';
import portfolioData from '../../../userData';

const PortfolioSection = () => {
  const sectionRef = useRef(null);
  const railRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [selectedCategory, setSelectedCategory] = useState('All');

  const projects = portfolioData.projects;
  const categories = ['All', ...new Set(projects.map((p) => p.category))];
  const filteredProjects = projects.filter(
    (p) => selectedCategory === 'All' || p.category === selectedCategory
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 34 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const scrollRail = (dir) => {
    railRef.current?.scrollBy({ left: dir * 440, behavior: 'smooth' });
  };

  return (
    <motion.section
      id="portfolio"
      ref={sectionRef}
      className="scene vignette min-h-screen flex flex-col justify-center py-28 relative"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {/* Atmosphere */}
      <div className="scene-sky" style={{ opacity: 0.35 }} />
      <div
        className="orb orb-drift w-[34rem] h-[34rem] -top-48 -right-48"
        style={{ background: 'var(--glow-b)' }}
        aria-hidden="true"
      />
      <div
        className="orb orb-drift-slow w-[30rem] h-[30rem] -bottom-48 -left-40"
        style={{ background: 'var(--glow-a)' }}
        aria-hidden="true"
      />
      <div className="film-grain" aria-hidden="true" />

      <div className="relative z-10">
        <SectionHeader
          scene="Scene 04 — The Feature Reel"
          title="Featured Projects"
          tagline="A festival lineup of things I've directed, shot, and shipped to production."
        />

        {/* Category filters — styled as genre tabs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-3 px-6 mb-12"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className="relative px-6 py-2.5 rounded-full font-grotesk text-sm font-medium tracking-wide border overflow-hidden"
                style={{
                  borderColor: active ? 'transparent' : 'var(--card-border)',
                  color: active ? '#fff' : 'var(--ink-soft)',
                  background: active
                    ? 'linear-gradient(100deg, var(--accent), var(--accent-2))'
                    : 'var(--card)',
                }}
                whileHover={{ scale: 1.07, y: -2 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              >
                {category}
              </motion.button>
            );
          })}
        </motion.div>

        {/* The reel — horizontal scroll of movie-poster cards */}
        <div className="relative">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={selectedCategory}
              ref={railRef}
              className="flex gap-8 overflow-x-auto scrollbar-hide px-[max(1.5rem,calc(50vw_-_38rem))] pb-10 pt-4 snap-x snap-mandatory"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  variants={itemVariants}
                  layout
                  className="w-[340px] sm:w-[400px] flex-shrink-0 snap-center"
                >
                  <ProjectCard project={project} index={index} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Rail controls */}
          <div className="flex items-center justify-center gap-6 mt-2">
            <span className="rail-hint">Drag or scroll the reel</span>
            <div className="flex gap-3">
              {[-1, 1].map((dir) => (
                <motion.button
                  key={dir}
                  onClick={() => scrollRail(dir)}
                  aria-label={dir === -1 ? 'Previous projects' : 'Next projects'}
                  className="glass-card p-3 rounded-full"
                  style={{ color: 'var(--ink)' }}
                  whileHover={{ scale: 1.12, borderColor: 'var(--accent)' }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ChevronRight
                    className={`w-5 h-5 ${dir === -1 ? 'rotate-180' : ''}`}
                  />
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default PortfolioSection;
