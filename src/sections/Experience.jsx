import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import sharedStyles from '../styles/Shared.module.css';
import styles from './Experience.module.css';

const experiences = [
  {
    role: 'Full Stack Developer Intern',
    company: 'New Thoughts IT Solutions',
    period: 'Apr 2024 — Jun 2024',
    type: 'Internship',
    objective: 'Architected and shipped responsive web applications while integrating robust RESTful APIs to bridge frontend interfaces with backend microservices.',
    achievements: [
      'Engineered and deployed highly responsive frontend interfaces using modern React paradigms, directly improving cross-device user experience and application performance metrics.',
      'Designed and integrated scalable RESTful APIs in Node.js, establishing seamless data flow and reducing query latency between the client and server.',
      'Participated in rigorous code reviews, sprint planning, and debugging sessions, gaining hands-on production experience with the full Software Development Life Cycle (SDLC).',
      'Collaborated closely with cross-functional teams to translate business requirements into technical solutions, pushing code to production environments.'
    ],
    technologies: ['React', 'Node.js', 'REST APIs', 'Git', 'JavaScript', 'HTML/CSS'],
  },
  // Placeholders for future experiences can easily be added here
];

export default function Experience() {
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const item = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, type: "spring", bounce: 0.4 } },
  };

  return (
    <section id="experience" className={styles.experienceSection}>
      <div className={sharedStyles.sectionContainer}>
        
        {/* Section Header */}
        <AnimatedSection>
          <div className={sharedStyles.sectionLabel}><span>Career</span></div>
          <h2 className={`${sharedStyles.sectionTitle} mb-3`}>Professional Journey</h2>
          <p className={`${sharedStyles.sectionDescription} mb-12`}>
            Hands-on experience shipping software in production environments.
          </p>
        </AnimatedSection>

        {/* Experience Cards Container */}
        <motion.div 
          className={styles.cardsContainer}
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {experiences.map((exp, i) => (
            <motion.div key={i} variants={item} className={styles.experienceCard}>
              
              {/* Subtle glowing orb in the top right corner */}
              <div className={styles.cardGlow} />

              {/* Header: Role, Company, Date, Badge */}
              <div className={styles.headerArea}>
                <div>
                  <h3 className={styles.roleTitle}>{exp.role}</h3>
                  <p className={styles.companyName}>{exp.company}</p>
                </div>
                <div className={styles.metaInfo}>
                  <span className={styles.badge}>{exp.type}</span>
                  <span className={styles.period}>{exp.period}</span>
                </div>
              </div>

              {/* The Objective */}
              <div className={styles.sectionHeading}>
                <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                The Objective
              </div>
              <p className={styles.objectiveText}>{exp.objective}</p>

              {/* Key Achievements */}
              <div className={styles.sectionHeading}>
                <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                Key Achievements
              </div>
              <div className={styles.achievementsList}>
                {exp.achievements.map((achievement, j) => (
                  <div key={j} className={styles.achievementItem}>
                    <span className={styles.bulletIcon}>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    </span>
                    <p>{achievement}</p>
                  </div>
                ))}
              </div>

              {/* Tech Arsenal */}
              <div className={styles.techArsenal}>
                {exp.technologies.map((tech) => (
                  <span key={tech} className={styles.techTag}>
                    {tech}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
