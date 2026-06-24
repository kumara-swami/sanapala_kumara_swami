import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import CountUp from '../components/CountUp';
import sharedStyles from '../styles/Shared.module.css';
import styles from './Achievements.module.css';

const metrics = [
  { value: 300, suffix: '+', label: 'DSA Problems Solved', description: 'Across LeetCode & other platforms' },
  { value: 3, suffix: '+', label: 'Production Projects', description: 'Full-stack applications shipped' },
  { value: 10, suffix: '+', label: 'Core Technologies', description: 'Languages, frameworks & tools' },
];

const achievements = [
  {
    title: 'IIT Hyderabad',
    description: 'Generative AI Workshop',
    detail: 'Hands-on training in GenAI fundamentals and practical applications.',
    icon: '🎓',
    tag: 'Education',
  },
  {
    title: 'HackAPTS',
    description: 'State Level Hackathon',
    detail: 'Developed and pitched competitive software solutions in a high-pressure environment.',
    icon: '🏆',
    tag: 'Competition',
  },
  {
    title: 'YOGANDHRA 2025',
    description: 'Volunteer Team Lead',
    detail: 'Led volunteer coordination and logistics for a large-scale state event.',
    icon: '🤝',
    tag: 'Leadership',
  },
];

export default function Achievements() {
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const item = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="achievements" className={styles.achievementsSection}>
      <div className={sharedStyles.sectionContainer}>
        {/* Header */}
        <AnimatedSection>
          <div className={sharedStyles.sectionLabel}><span>Impact</span></div>
          <h2 className={`${sharedStyles.sectionTitle} mb-12`}>Engineering Metrics</h2>
        </AnimatedSection>

        {/* Analytics Dashboard Grid */}
        <div className={styles.dashboardLayout}>
          
          {/* Left Column: Massive Numbers */}
          <motion.div 
            className={styles.metricsContainer}
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {metrics.map((metric) => (
              <motion.div key={metric.label} variants={item} className={styles.metricCard}>
                <div className={styles.metricGlow} />
                <div className={styles.metricValue}>
                  <CountUp end={metric.value} suffix={metric.suffix} />
                </div>
                <div>
                  <h3 className={styles.metricLabel}>{metric.label}</h3>
                  <p className={styles.metricDesc}>{metric.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Column: Activity Logs / Badges */}
          <motion.div 
            className={styles.badgesContainer}
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={item} className={styles.badgeHeader}>
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
                Activity Log & Badges
              </span>
            </motion.div>

            {achievements.map((badge) => (
              <motion.div key={badge.title} variants={item} className={styles.activityBadge}>
                <div className={styles.badgeIconWrapper}>
                  {badge.icon}
                </div>
                <div className={styles.badgeContent}>
                  <div className={styles.badgeMeta}>
                    <span className={styles.badgeTag}>{badge.tag}</span>
                    <h4 className={styles.badgeTitle}>{badge.title}</h4>
                  </div>
                  <p className="text-[13px] font-semibold text-text-secondary mb-1">{badge.description}</p>
                  <p className={styles.badgeDesc}>{badge.detail}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
