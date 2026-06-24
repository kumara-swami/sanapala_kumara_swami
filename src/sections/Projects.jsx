import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import sharedStyles from '../styles/Shared.module.css';
import styles from './Projects.module.css';

const projects = [
  {
    id: 'dumpa-review',
    number: '01',
    title: 'Dumpa Review',
    tagline: 'Full-Stack Review Platform',
    problem: 'Users needed a centralized platform to share, discover, and manage product reviews with secure authentication and real-time data persistence.',
    approach: 'Architected a full-stack React SPA communicating with a RESTful Node.js API. Implemented JWT authentication and designed a MongoDB schema optimized for review aggregation.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST API'],
    github: 'https://github.com/SANAPALA-KUMARA-SWAMY',
    color: '#3B82F6', // Blue
  },
  {
    id: 'virtual-drawing',
    number: '02',
    title: 'Virtual Drawing Panel',
    tagline: 'AI-Powered Gesture Interface',
    problem: 'Traditional drawing tools require physical input devices. This project explores touchless, gesture-based interaction using computer vision.',
    approach: 'Built a real-time computer vision pipeline using OpenCV and MediaPipe to detect hand landmarks. Translated finger positions into drawing coordinates.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'Computer Vision'],
    github: 'https://github.com/SANAPALA-KUMARA-SWAMY',
    color: '#10B981', // Emerald
  },
  {
    id: 'anime-search',
    number: '03',
    title: 'Anime Search Hub',
    tagline: 'React Search Application',
    problem: 'Anime enthusiasts needed a fast, intuitive way to search and explore anime titles with detailed information from a comprehensive database.',
    approach: 'Developed a React SPA with optimized search functionality, integrating external anime APIs with debounced queries and efficient state management.',
    stack: ['React', 'JavaScript', 'REST API', 'Async/Await', 'CSS3'],
    github: 'https://github.com/SANAPALA-KUMARA-SWAMY',
    color: '#8B5CF6', // Violet
  },
];

export default function Projects() {
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <section id="projects" className={styles.projectsSection}>
      <div className={sharedStyles.sectionContainer}>
        {/* Header */}
        <AnimatedSection>
          <div className={sharedStyles.sectionLabel}><span>Work</span></div>
          <h2 className={`${sharedStyles.sectionTitle} mb-3`}>Featured Projects</h2>
          <p className={sharedStyles.sectionDescription}>
            Selected work demonstrating full-stack development, AI systems, and modern web architecture.
          </p>
        </AnimatedSection>

        {/* Projects Showcase Grid */}
        <motion.div 
          className={styles.projectsGrid}
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project, index) => (
            <motion.div 
              key={project.id} 
              variants={item}
              className={styles.showcaseCard}
            >
              {/* Dynamic Inner Glow and Hover effects via inline styles */}
              <style dangerouslySetInnerHTML={{__html: `
                .${styles.showcaseCard}:nth-child(${index+1})::before {
                  background: linear-gradient(135deg, transparent, ${project.color});
                }
                .${styles.showcaseCard}:nth-child(${index+1}) .${styles.glowOrb} {
                  background: radial-gradient(circle, ${project.color}20 0%, transparent 60%);
                }
                .${styles.showcaseCard}:nth-child(${index+1}) .${styles.projectTagline} {
                  color: ${project.color};
                }
                .${styles.showcaseCard}:nth-child(${index+1}):hover .${styles.techItem} {
                  border-color: ${project.color}50;
                  color: ${project.color};
                }
              `}} />

              <div className={styles.glowOrb} />

              {/* Left Column: Details */}
              <div className={styles.contentArea}>
                <div className={styles.metaHeader}>
                  <span className={styles.projectNumber}>{project.number}</span>
                  <div className="w-6 h-[1px]" style={{ backgroundColor: project.color }} />
                  <span className={styles.projectTagline}>{project.tagline}</span>
                </div>

                <h3 className={styles.projectTitle}>{project.title}</h3>

                <div className={styles.detailBlock}>
                  <span className={styles.detailLabel}>The Problem</span>
                  <p className={styles.detailText}>{project.problem}</p>
                </div>

                <div className={styles.detailBlock}>
                  <span className={styles.detailLabel}>The Approach</span>
                  <p className={styles.detailText}>{project.approach}</p>
                </div>

                <div className={styles.actionRow}>
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={styles.sourceButton}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                    Source Code
                  </a>
                </div>
              </div>

              {/* Right Column: Visual Tech Grid */}
              <div className={styles.visualArea}>
                <span className={styles.detailLabel}>Architecture & Technologies</span>
                <div className={styles.techGrid}>
                  {project.stack.map((tech, i) => (
                    <motion.div 
                      key={tech}
                      className={styles.techItem}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + (i * 0.1), type: "spring", stiffness: 300 }}
                    >
                      {tech}
                    </motion.div>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
