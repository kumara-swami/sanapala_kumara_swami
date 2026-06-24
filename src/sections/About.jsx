import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import sharedStyles from '../styles/Shared.module.css';
import styles from './About.module.css';

const highlights = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    title: 'Full-Stack Eng',
    description: 'End-to-end product development with React frontends, Node.js backends, and MongoDB data layers.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'AI & Vision',
    description: 'Intelligent systems with OpenCV and MediaPipe for real-time hand gesture recognition and interaction.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008V17.25zm0-6h.008v.008h-.008V11.25z" />
      </svg>
    ),
    title: 'Architecture',
    description: 'RESTful APIs, JWT authentication, database design, and server-side engineering built for scale.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: 'Problem Solving',
    description: '300+ DSA problems solved across platforms. Algorithmic thinking applied to build efficient real-world solutions.',
  },
];

export default function About() {
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <section id="about" className={styles.aboutSection}>
      <div className={sharedStyles.sectionContainer}>
        {/* Header */}
        <AnimatedSection>
          <div className={sharedStyles.sectionLabel}><span>About</span></div>
          <h2 className={`${sharedStyles.sectionTitle} mb-12`}>Engineering Profile</h2>
        </AnimatedSection>

        {/* Narrative Bento Grid */}
        <motion.div 
          className={styles.bentoGrid}
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Main Narrative Card */}
          <motion.div variants={item} className={`${styles.bentoCard} ${styles.narrativeCard}`}>
            <h3 className="text-2xl font-bold text-text mb-6">The Narrative</h3>
            <p className={styles.narrativeText}>
              I'm a Computer Science undergraduate with a deep focus on building software
              that solves real problems. My work spans the full product stack — from crafting
              responsive React interfaces to designing robust Node.js APIs backed by MongoDB.
            </p>
            <p className={styles.narrativeText}>
              Beyond web development, I'm drawn to the intersection of AI and practical
              applications. I've built computer vision systems using OpenCV and MediaPipe
              that enable real-time hand gesture recognition — turning complex ML pipelines
              into intuitive user experiences.
            </p>
            <p className={styles.narrativeText}>
              With 300+ DSA problems solved and experience shipping production applications
              as a Full Stack Developer Intern, I approach every project with an engineer's
              mindset: understand the problem deeply, architect a clean solution, and iterate
              toward excellence.
            </p>
          </motion.div>

          {/* Highlight Cards */}
          {highlights.map((highlight, i) => (
            <motion.div key={i} variants={item} className={`${styles.bentoCard} ${styles.highlightCard}`}>
              <div className={styles.iconWrapper}>
                {highlight.icon}
              </div>
              <h4 className={styles.highlightTitle}>{highlight.title}</h4>
              <p className={styles.highlightDesc}>{highlight.description}</p>
            </motion.div>
          ))}
          
        </motion.div>
      </div>
    </section>
  );
}
