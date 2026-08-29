
import { motion } from 'framer-motion';
import { Github, Eye, Film } from 'lucide-react';

const iconMap = {
  react: 'icons/react.png',
  tailwindcss: 'icons/tailwindcss.png',
  nodejs: 'icons/nodejs.png',
  mongodb: 'icons/mongodb.png',
  express: 'icons/express.png',
  jwt: 'icons/jwt.png',
  vite: 'icons/vite.png',
  cloudinary: 'icons/cloudinary.png',
  daisyui: 'icons/daisyUI.png',
  nextjs: 'icons/nextjs.jpg',
  nextauth: 'icons/next-auth.png',
  firebase: 'icons/firebase.png',
  prisma: 'icons/prisma.png',
  postgresql: 'icons/postgresql.png',
};

const getTechIcon = (tech) =>
  iconMap[tech.toLowerCase().replace(/\s/g, '').replace('.', '')] || null;

const ProjectCard = ({ project, index = 0 }) => {
  const episode = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      className="group relative h-[620px] rounded-3xl overflow-hidden glass-card flex flex-col"
      whileHover={{ y: -10 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    >
      {/* Poster frame */}
      <div className="relative h-56 overflow-hidden sheen">
        <motion.img
          src={project.image}
          alt={`${project.title} preview`}
          className="w-full h-full object-cover object-center"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Poster fade into card body */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, var(--bg) 4%, transparent 55%)',
            opacity: 0.85,
          }}
        />

        {/* Episode badge */}
        <div
          className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full font-grotesk text-xs tracking-[0.2em] uppercase"
          style={{
            background: 'var(--card-strong)',
            border: '1px solid var(--card-border)',
            color: 'var(--ink-soft)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <Film className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
          EP.{episode}
        </div>

        {/* Genre badge */}
        <span
          className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-grotesk font-semibold"
          style={{
            background: 'linear-gradient(100deg, var(--accent), var(--accent-2))',
            color: '#fff',
            boxShadow: '0 10px 24px -10px var(--shadow-color)',
          }}
        >
          {project.category}
        </span>
      </div>

      {/* Credits body */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-7 relative z-10">
        <div>
          <motion.h3
            className="font-display text-2xl sm:text-[1.7rem] font-bold leading-tight mb-3"
            style={{ color: 'var(--ink)' }}
            whileHover={{ x: 4 }}
          >
            <span className="text-gilded">{project.title}</span>
          </motion.h3>

          <p
            className="text-sm leading-relaxed mb-5 line-clamp-3"
            style={{ color: 'var(--ink-soft)' }}
          >
            {project.description}
          </p>

          {/* Tech stack — "starring" row */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.technologies.map((tech) => {
              const icon = getTechIcon(tech);
              return (
                <motion.span
                  key={tech}
                  className="flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-full border font-grotesk"
                  style={{
                    background: 'var(--card)',
                    borderColor: 'var(--card-border)',
                    color: 'var(--ink-soft)',
                  }}
                  whileHover={{ scale: 1.08, borderColor: 'var(--accent)' }}
                >
                  {icon && <img src={icon} alt="" className="w-3.5 h-3.5" />}
                  {tech}
                </motion.span>
              );
            })}
          </div>

          {/* Feature credits */}
          {project.features && (
            <ul className="space-y-1.5 mb-5">
              {project.features.slice(0, 3).map((feature) => (
                <motion.li
                  key={feature}
                  className="flex items-start gap-2.5 text-xs leading-relaxed"
                  style={{ color: 'var(--ink-soft)' }}
                  whileHover={{ x: 5, color: 'var(--ink)' }}
                >
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{
                      background: 'linear-gradient(100deg, var(--accent), var(--accent-2))',
                    }}
                  />
                  {feature}
                </motion.li>
              ))}
            </ul>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-auto pt-4 border-t" style={{ borderColor: 'var(--card-border)' }}>
          <motion.a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-grotesk font-semibold text-sm"
            style={{
              background: 'linear-gradient(100deg, var(--accent), var(--accent-2))',
              color: '#fff',
              boxShadow: '0 14px 30px -14px var(--shadow-color)',
            }}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.96 }}
          >
            <Eye size={16} />
            Live Demo
          </motion.a>
          <motion.a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-grotesk font-semibold text-sm border"
            style={{
              borderColor: 'var(--card-border)',
              color: 'var(--ink)',
              background: 'var(--card)',
            }}
            whileHover={{ scale: 1.03, y: -2, borderColor: 'var(--accent)' }}
            whileTap={{ scale: 0.96 }}
          >
            <Github size={16} />
            View Code
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
