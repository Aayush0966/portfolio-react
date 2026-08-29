import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Mail,
  MapPin,
  CheckCircle,
  XCircle,
  Github,
  Linkedin,
  Clapperboard,
} from 'lucide-react';
import emailjs from 'emailjs-com';
import SectionHeader from '../common/SectionHeader';
import portfolioData from '../../../userData';

const { personalInfo } = portfolioData;

const ContactMe = () => {
  const formRef = useRef();
  const [alert, setAlert] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_USER_ID
      )
      .then(
        () => {
          formRef.current.reset();
          setAlert({ type: 'success', message: 'Message sent successfully!' });
        },
        () => {
          setAlert({ type: 'error', message: 'Failed to send message, please try again.' });
        }
      );

    setTimeout(() => setAlert(null), 3000);
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
  };

  const rise = {
    hidden: { opacity: 0, y: 38, filter: 'blur(5px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const alertVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const channels = [
    { icon: Mail, label: 'Fan Mail', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: MapPin, label: 'Filming Location', value: personalInfo.location, href: null },
    { icon: Github, label: 'Cutting Room', value: 'github.com/Aayush0966', href: personalInfo.socialLinks.github },
    { icon: Linkedin, label: 'Press Kit', value: 'LinkedIn Profile', href: personalInfo.socialLinks.linkedin },
  ];

  const inputStyle = {
    background: 'var(--input-bg)',
    borderColor: 'var(--card-border)',
    color: 'var(--ink)',
  };

  return (
    <motion.section
      id="contact"
      className="scene vignette min-h-screen flex flex-col justify-center py-28 px-5 sm:px-8 lg:px-14"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={containerVariants}
    >
      {/* Atmosphere */}
      <div className="scene-sky" style={{ opacity: 0.45 }} />
      <div
        className="orb orb-drift w-[34rem] h-[34rem] -top-48 -right-48"
        style={{ background: 'var(--glow-a)' }}
        aria-hidden="true"
      />
      <div
        className="orb orb-drift-slow w-[30rem] h-[30rem] -bottom-44 -left-44"
        style={{ background: 'var(--glow-b)' }}
        aria-hidden="true"
      />
      <div className="film-grain" aria-hidden="true" />

      <div className="max-w-screen-xl mx-auto w-full relative z-10">
        <SectionHeader
          scene="Scene 06 — The Final Scene"
          title="Let's Create Together"
          tagline="The credits haven't rolled yet — your project could be the next scene."
        />

        <div className="grid lg:grid-cols-5 gap-10 items-stretch">
          {/* Contact channels */}
          <motion.div variants={rise} className="lg:col-span-2 flex flex-col gap-4">
            <div className="glass-card rounded-3xl p-8 flex-1 flex flex-col justify-between gap-8">
              <div>
                <span className="scene-marker mb-6">Casting Calls</span>
                <h3 className="font-display text-3xl font-bold leading-tight" style={{ color: 'var(--ink)' }}>
                  Have a script?
                  <br />
                  <span className="text-gilded italic">Let&apos;s shoot it.</span>
                </h3>
              </div>

              <ul className="space-y-3">
                {channels.map(({ icon: Icon, label, value, href }) => {
                  const Row = (
                    <motion.div
                      className="flex items-center gap-4 rounded-2xl px-5 py-4 border transition-colors duration-300"
                      style={{ borderColor: 'var(--card-border)', background: 'var(--card)' }}
                      whileHover={{ x: 8, borderColor: 'var(--accent)' }}
                    >
                      <span
                        className="p-2.5 rounded-xl flex-shrink-0"
                        style={{
                          background: 'linear-gradient(120deg, var(--accent), var(--accent-2))',
                          color: '#fff',
                        }}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-grotesk text-[0.65rem] uppercase tracking-[0.25em]" style={{ color: 'var(--ink-faint)' }}>
                          {label}
                        </span>
                        <span className="block font-grotesk text-sm font-medium truncate" style={{ color: 'var(--ink)' }}>
                          {value}
                        </span>
                      </span>
                    </motion.div>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                          {Row}
                        </a>
                      ) : (
                        Row
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            ref={formRef}
            onSubmit={sendEmail}
            variants={rise}
            className="lg:col-span-3 glass-card rounded-3xl p-8 md:p-10 flex flex-col gap-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <Clapperboard className="w-5 h-5" style={{ color: 'var(--accent)' }} />
              <p className="font-grotesk text-xs uppercase tracking-[0.35em]" style={{ color: 'var(--ink-faint)' }}>
                Scene Brief — Take 1
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <input
                type="text"
                name="from_name"
                placeholder="Your Name"
                required
                className="w-full px-5 py-4 rounded-2xl border font-grotesk outline-none transition-all duration-300 focus:scale-[1.01]"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = 'var(--accent)')}
                onBlur={(e) => (e.target.style.borderColor = 'var(--card-border)')}
              />
              <input
                type="email"
                name="from_email"
                placeholder="Your Email"
                required
                className="w-full px-5 py-4 rounded-2xl border font-grotesk outline-none transition-all duration-300 focus:scale-[1.01]"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = 'var(--accent)')}
                onBlur={(e) => (e.target.style.borderColor = 'var(--card-border)')}
              />
            </div>

            <textarea
              name="message"
              rows={7}
              placeholder="Pitch me your scene — what are we building?"
              required
              className="w-full px-5 py-4 rounded-2xl border font-grotesk outline-none transition-all duration-300 resize-none focus:scale-[1.005]"
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = 'var(--accent)')}
              onBlur={(e) => (e.target.style.borderColor = 'var(--card-border)')}
            />

            <motion.button
              type="submit"
              className="w-full py-4 rounded-2xl font-grotesk font-semibold text-base flex items-center justify-center gap-3"
              style={{
                background: 'linear-gradient(100deg, var(--accent), var(--accent-2))',
                color: '#fff',
                boxShadow: '0 18px 40px -16px var(--shadow-color)',
              }}
              whileHover={{ scale: 1.015, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Roll Camera — Send Message
              <Send className="w-4 h-4" />
            </motion.button>
          </motion.form>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {alert && (
          <motion.div
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3.5 rounded-2xl font-grotesk text-sm font-medium"
            style={{
              background: alert.type === 'success' ? 'linear-gradient(100deg, #059669, #0d9488)' : 'linear-gradient(100deg, #dc2626, #b91c1c)',
              color: '#fff',
              boxShadow: '0 20px 50px -16px rgba(0,0,0,0.5)',
            }}
            variants={alertVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {alert.type === 'success' ? (
              <CheckCircle className="w-5 h-5" />
            ) : (
              <XCircle className="w-5 h-5" />
            )}
            {alert.message}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default ContactMe;
