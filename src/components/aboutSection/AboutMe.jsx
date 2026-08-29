
import { motion } from 'framer-motion';
import {
  Code,
  Terminal,
  Rocket,
  Briefcase,
  Book,
  Gamepad2,
  Music,
  Globe,
  Code2,
  Quote,
} from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import portfolioData from '../../../userData';

const { personalInfo, hobbies } = portfolioData;

const hobbyIcons = {
  Programming: Code2,
  Reading: Book,
  Gaming: Gamepad2,
  Traveling: Globe,
  Music: Music,
};

const storyBeats = [
  {
    icon: Code,
    title: 'The Craft',
    text: 'React, Next.js, Node.js, JavaScript, Tailwind CSS, and Prisma ORM — always exploring more.',
  },
  {
    icon: Terminal,
    title: 'Stack Focus',
    text: 'Next.js — building full-stack apps with a creative twist.',
  },
  {
    icon: Rocket,
    title: 'The Mission',
    text: 'Master full-stack development and create apps that stand out, functionally and visually.',
  },
  {
    icon: Briefcase,
    title: 'Current Reel',
    text: 'Deep in the Next.js framework, crafting dynamic and scalable applications.',
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const rise = {
  hidden: { opacity: 0, y: 40, filter: 'blur(5px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const AboutMe = () => {
  return (
    <motion.section
      id="about"
      className="scene vignette min-h-screen flex flex-col justify-center py-28 px-5 sm:px-8 lg:px-14"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={container}
    >
      {/* Atmosphere */}
      <div className="scene-sky" style={{ opacity: 0.55 }} />
      <div
        className="orb orb-drift w-[32rem] h-[32rem] -top-40 -right-40"
        style={{ background: 'var(--glow-a)' }}
        aria-hidden="true"
      />
      <div
        className="orb orb-drift-slow w-[28rem] h-[28rem] -bottom-40 -left-40"
        style={{ background: 'var(--glow-b)' }}
        aria-hidden="true"
      />
      <div className="film-grain" aria-hidden="true" />

      <div className="max-w-screen-xl mx-auto w-full relative z-10">
        <SectionHeader
          scene="Scene 02 — The Story"
          title="About Me"
          tagline="Every great film has a protagonist. This one happens to write code."
        />

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Narrative card — spans 3 */}
          <motion.div
            variants={rise}
            className="lg:col-span-3 glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden"
          >
            {/* Giant quote mark backdrop */}
            <Quote
              className="absolute -top-4 -left-2 w-32 h-32 opacity-[0.06] rotate-180"
              style={{ color: 'var(--ink)' }}
              aria-hidden="true"
            />

            <motion.p
              variants={rise}
              className="font-display text-xl md:text-2xl leading-relaxed relative z-10"
              style={{ color: 'var(--ink)' }}
            >
              {personalInfo.bio}
            </motion.p>

            <div className="grid sm:grid-cols-2 gap-6 mt-10 relative z-10">
              {storyBeats.map(({ icon: Icon, title, text }) => (
                <motion.div
                  key={title}
                  variants={rise}
                  className="group rounded-2xl p-5 border transition-colors duration-300"
                  style={{ borderColor: 'var(--card-border)', background: 'var(--card)' }}
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="p-2 rounded-xl"
                      style={{
                        background: 'linear-gradient(120deg, var(--accent), var(--accent-2))',
                        color: '#fff',
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3 className="font-grotesk font-semibold tracking-wide" style={{ color: 'var(--ink)' }}>
                      {title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                    {text}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              variants={rise}
              className="mt-10 flex items-center gap-4 rounded-2xl px-6 py-5 border-l-4"
              style={{
                borderColor: 'var(--accent)',
                background: 'var(--card)',
              }}
            >
              <span className="font-display italic text-lg" style={{ color: 'var(--ink-soft)' }}>
                &ldquo;Crafting digital solutions that inspire, delight, and push the boundaries.&rdquo;
              </span>
            </motion.div>
          </motion.div>

          {/* Intermission card — hobbies as a "cast & crew" list */}
          <motion.div variants={rise} className="lg:col-span-2 glass-card rounded-3xl p-8 md:p-10">
            <p className="scene-marker justify-center mb-6 w-full">Intermission</p>
            <h3
              className="font-display text-3xl font-bold text-center mb-2"
              style={{ color: 'var(--ink)' }}
            >
              Off-Screen Life
            </h3>
            <p className="font-grotesk text-sm text-center mb-8" style={{ color: 'var(--ink-faint)' }}>
              What plays when the camera stops rolling
            </p>

            <ul className="space-y-3">
              {hobbies.map((hobby, i) => {
                const Icon = hobbyIcons[hobby] || Code2;
                return (
                  <motion.li
                    key={hobby}
                    variants={rise}
                    className="group flex items-center gap-4 rounded-2xl px-5 py-4 border transition-all duration-300"
                    style={{ borderColor: 'var(--card-border)', background: 'var(--card)' }}
                    whileHover={{ x: 8, borderColor: 'var(--accent)' }}
                  >
                    <span
                      className="p-2 rounded-full transition-transform duration-300 group-hover:rotate-12"
                      style={{ background: 'var(--card)', color: 'var(--accent)' }}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-grotesk font-medium" style={{ color: 'var(--ink)' }}>
                      {hobby}
                    </span>
                    <span
                      className="ml-auto font-grotesk text-xs uppercase tracking-[0.25em]"
                      style={{ color: 'var(--ink-faint)' }}
                    >
                      0{i + 1}
                    </span>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutMe;
