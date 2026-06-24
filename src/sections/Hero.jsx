import { motion } from 'framer-motion';
import { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import MagneticButton from '../components/MagneticButton';
import ResumeModal from '../components/ResumeModal';
import sharedStyles from '../styles/Shared.module.css';
import styles from './Hero.module.css';

export default function Hero() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
  };

  const item = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <section id="hero" className={styles.heroSection}>
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      
      <div className={`${sharedStyles.sectionContainer} w-full relative z-10`}>
        <motion.div 
          className={styles.bentoGrid}
          variants={container}
          initial="hidden"
          animate="visible"
        >
          
          {/* Card 1: Main Intro */}
          <motion.div variants={item} className={`${styles.bentoCard} ${styles.mainCard}`}>
            <h1 className="text-[clamp(2.5rem,5.5vw,4rem)] font-extrabold tracking-[-0.03em] leading-[1.05] text-text mb-6">
              Sanapala
              <br />
              <span className={styles.gradientText}>
                Kumara Swami
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-text-secondary leading-relaxed max-w-lg mb-4">
              Software Engineer building scalable web applications and intelligent systems.
            </p>

            <p className="text-[15px] text-text-muted leading-relaxed max-w-md mb-10">
              CS undergraduate focused on full-stack development, AI/Computer Vision, backend engineering, and algorithmic problem solving.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-auto">
              <MagneticButton
                href="#projects"
                className={sharedStyles.primaryButton}
              >
                <span className="relative z-10 flex items-center gap-2">
                  View Projects
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </MagneticButton>

              <button
                onClick={() => setIsResumeOpen(true)}
                className={`${sharedStyles.secondaryButton} flex items-center gap-2`}
              >
                <svg className="w-5 h-5 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                View Resume
              </button>
            </div>
          </motion.div>

          {/* Card 2: Status */}
          <motion.div variants={item} className={`${styles.bentoCard} ${styles.statusCard}`}>
            <div className="relative flex h-12 w-12 items-center justify-center mb-4">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-20 animate-ping" />
              <span className="relative inline-flex h-4 w-4 rounded-full bg-emerald-500" />
            </div>
            <h3 className="text-lg font-bold text-text mb-1">Available</h3>
            <p className="text-sm text-text-muted">For new opportunities</p>
          </motion.div>

          {/* Card 3: Social */}
          <motion.div variants={item} className={`${styles.bentoCard} ${styles.socialCard}`}>
            <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-6">Connect</h3>
            <div className="flex items-center gap-4">
              <MagneticButton
                href="https://github.com/SANAPALA-KUMARA-SWAMY"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-border text-text-muted hover:border-accent hover:text-accent transition-all duration-200 bg-bg shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
              >
                <svg className="w-[20px] h-[20px]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </MagneticButton>
              <MagneticButton
                href="https://linkedin.com/in/kumara-swami-sanapala"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-border text-text-muted hover:border-accent hover:text-accent transition-all duration-200 bg-bg shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
              >
                <svg className="w-[20px] h-[20px]" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Card 4: Stack (Spans full width at bottom of grid) */}
          <motion.div variants={item} className={`${styles.bentoCard} ${styles.stackCard}`}>
            <div className="flex flex-col mb-6 md:mb-0">
              <h3 className="text-xl font-bold text-text mb-2">Core Arsenal</h3>
              <p className="text-sm text-text-muted">The technologies I build with daily.</p>
            </div>
            
            <div className="flex flex-wrap gap-4 md:gap-6">
              {/* Stack Icons with Floating Animation */}
              {[
                { name: 'React', color: 'bg-blue-100', icon: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z' },
                { name: 'Node.js', color: 'bg-green-100', icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' },
                { name: 'MongoDB', color: 'bg-emerald-100', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z' },
                { name: 'AI Systems', color: 'bg-amber-100', icon: 'M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.41 2.26-4.39C12.92 3.04 12.46 3 12 3zm4.5 10.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z' }
              ].map((tech, i) => (
                <motion.div
                  key={tech.name}
                  className={styles.floatingIcon}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                  title={tech.name}
                >
                  <svg className="w-6 h-6 text-text" fill="currentColor" viewBox="0 0 24 24">
                    <path d={tech.icon} />
                  </svg>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
