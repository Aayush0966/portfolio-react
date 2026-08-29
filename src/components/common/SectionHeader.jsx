import { motion } from 'framer-motion';

/**
 * Cinematic chapter header — a film-slate style scene marker with a
 * display-serif title that draws in as the scene scrolls into view.
 */
const SectionHeader = ({ title, scene, tagline }) => {
  const lineVariants = {
    hidden: { scaleX: 0, opacity: 0 },
    visible: {
      scaleX: 1,
      opacity: 1,
      transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 34, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 },
    },
  };

  return (
    <motion.div
      className="flex flex-col items-center gap-5 mb-14 sm:mb-16 px-4 text-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
    >
      {scene && (
        <motion.span className="scene-marker" variants={titleVariants}>
          {scene}
        </motion.span>
      )}

      <motion.h2
        variants={titleVariants}
        className="font-display font-extrabold leading-none tracking-tight text-[clamp(2.4rem,6vw,4.6rem)]"
      >
        <span className="text-gilded italic">{title}</span>
      </motion.h2>

      {tagline && (
        <motion.p
          variants={titleVariants}
          className="font-grotesk text-sm sm:text-base max-w-xl"
          style={{ color: 'var(--ink-soft)' }}
        >
          {tagline}
        </motion.p>
      )}

      <motion.div className="draw-line w-56 sm:w-80" variants={lineVariants} />
    </motion.div>
  );
};

export default SectionHeader;
