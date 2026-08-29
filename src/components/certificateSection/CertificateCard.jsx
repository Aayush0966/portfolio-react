
import { motion } from 'framer-motion';
import { BadgeCheck, ArrowUpRight, Award } from 'lucide-react';

const CertificateCard = ({ certificate, index = 0 }) => {
  const laurel = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      className="group relative glass-card rounded-3xl overflow-hidden"
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    >
      {/* Laurel number watermark */}
      <span
        aria-hidden="true"
        className="absolute -top-6 -right-2 font-display font-extrabold text-[7rem] leading-none select-none opacity-[0.05]"
        style={{ color: 'var(--ink)' }}
      >
        {laurel}
      </span>

      {/* Header */}
      <div className="p-7 sm:p-8 border-b flex items-center justify-between gap-4 relative z-10" style={{ borderColor: 'var(--card-border)' }}>
        <div className="flex items-center gap-5">
          <motion.div
            className="w-16 h-16 rounded-2xl overflow-hidden flex items-center justify-center p-2"
            style={{ background: 'var(--card)', border: '1px solid var(--card-border)' }}
            whileHover={{ rotate: 8, scale: 1.08 }}
            transition={{ type: 'spring', stiffness: 300, damping: 14 }}
          >
            <img
              src={certificate.platformLogo}
              alt={certificate.platform}
              className="w-full h-full object-contain"
            />
          </motion.div>
          <div>
            <h4 className="font-grotesk text-lg font-semibold" style={{ color: 'var(--ink)' }}>
              {certificate.platform}
            </h4>
            <div className="flex items-center gap-2.5 mt-1.5 flex-wrap">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-grotesk font-medium"
                style={{
                  background: 'linear-gradient(100deg, var(--accent), var(--accent-2))',
                  color: '#fff',
                }}
              >
                <BadgeCheck className="w-3.5 h-3.5" />
                Verified
              </span>
              <span className="text-xs font-grotesk" style={{ color: 'var(--ink-faint)' }}>
                Professional Certificate
              </span>
            </div>
          </div>
        </div>

        <motion.span
          className="hidden sm:flex p-3 rounded-full"
          style={{ background: 'var(--card)', color: 'var(--accent)' }}
          animate={{ rotate: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Award className="w-6 h-6" />
        </motion.span>
      </div>

      {/* Body */}
      <div className="p-7 sm:p-8 relative z-10">
        <h3 className="font-display text-2xl font-bold mb-5 leading-snug" style={{ color: 'var(--ink)' }}>
          {certificate.title}
        </h3>

        {certificate.skills && (
          <div className="mb-6">
            <p
              className="font-grotesk text-xs uppercase tracking-[0.3em] mb-3"
              style={{ color: 'var(--ink-faint)' }}
            >
              Skills Verified
            </p>
            <div className="flex flex-wrap gap-2">
              {certificate.skills.map((skill) => (
                <motion.span
                  key={skill}
                  className="px-3.5 py-1.5 rounded-full text-xs font-grotesk border"
                  style={{
                    background: 'var(--card)',
                    borderColor: 'var(--card-border)',
                    color: 'var(--ink-soft)',
                  }}
                  whileHover={{ scale: 1.07, borderColor: 'var(--accent)' }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        )}

        {certificate.url && (
          <motion.a
            href={certificate.url}
            target="_blank"
            rel="noopener noreferrer"
            className="sweep-underline inline-flex items-center gap-2 font-grotesk font-semibold text-sm"
            style={{ color: 'var(--accent)' }}
            whileHover={{ x: 4 }}
          >
            View Credential
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>
        )}
      </div>
    </motion.div>
  );
};

export default CertificateCard;
