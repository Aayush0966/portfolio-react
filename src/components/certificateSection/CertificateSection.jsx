
import { motion } from 'framer-motion';
import { certificates } from './certificateData.js';
import CertificateCard from './CertificateCard';
import SectionHeader from '../common/SectionHeader';
import AvatarSVG from '/src/assets/certificateAvatar.svg';
import portfolioData from '../../../userData';

const { personalInfo } = portfolioData;

const CertificatesSection = () => {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2, delayChildren: 0.2 } },
  };

  const rise = {
    hidden: { opacity: 0, y: 44, scale: 0.96, filter: 'blur(6px)' },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const laurelVariants = {
    hidden: { opacity: 0, scale: 0.6, rotate: -20 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { type: 'spring', stiffness: 200, damping: 16, delay: 0.4 },
    },
  };

  return (
    <motion.section
      id="certificates"
      className="scene vignette min-h-screen flex flex-col justify-center py-28 px-5 sm:px-8 lg:px-14"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={containerVariants}
    >
      {/* Atmosphere */}
      <div className="scene-sky" style={{ opacity: 0.4 }} />
      <div
        className="orb orb-drift w-[34rem] h-[34rem] -top-48 -left-48"
        style={{ background: 'var(--glow-a)' }}
        aria-hidden="true"
      />
      <div
        className="orb orb-drift-slow w-[30rem] h-[30rem] -bottom-44 -right-44"
        style={{ background: 'var(--glow-b)' }}
        aria-hidden="true"
      />
      <div className="film-grain" aria-hidden="true" />

      <div className="max-w-screen-xl mx-auto w-full relative z-10">
        <SectionHeader
          scene="Scene 05 — The Laurels"
          title="Certificates"
          tagline="Official selections — credentials stamped by the festival jury."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Certificate cards */}
          <motion.div variants={containerVariants} className="space-y-8">
            {certificates.map((cert, i) => (
              <motion.div key={cert.id} variants={rise}>
                <CertificateCard certificate={cert} index={i} />
              </motion.div>
            ))}
          </motion.div>

          {/* Laurel artwork */}
          <motion.div
            variants={laurelVariants}
            className="relative flex flex-col items-center justify-center"
          >
            {/* Rotating halo ring */}
            <div
              className="sun-ring absolute w-[19rem] h-[19rem] sm:w-[24rem] sm:h-[24rem] rounded-full opacity-70"
              style={{ filter: 'blur(2px)' }}
              aria-hidden="true"
            />
            <div
              className="absolute w-[19rem] h-[19rem] sm:w-[24rem] sm:h-[24rem] rounded-full"
              style={{ background: 'var(--bg)', opacity: 0.3 }}
              aria-hidden="true"
            />

            <motion.div
              className="relative z-10 w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 glass-card rounded-full overflow-hidden flex items-center justify-center"
              whileHover={{ scale: 1.06, rotate: 3 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
            >
              <img
                src={AvatarSVG}
                alt={`${personalInfo.name} certificate illustration`}
                className="w-full h-full p-6"
              />
            </motion.div>

            <motion.p
              variants={rise}
              className="mt-10 font-display italic text-xl text-center max-w-xs"
              style={{ color: 'var(--ink-soft)' }}
            >
              &ldquo;Verified. Stamped. Projected onto the big screen.&rdquo;
            </motion.p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default CertificatesSection;
