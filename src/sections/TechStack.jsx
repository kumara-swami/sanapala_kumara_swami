import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import sharedStyles from '../styles/Shared.module.css';
import styles from './TechStack.module.css';

const categories = [
  {
    title: 'Frontend Engineering',
    prefix: '01',
    color: '#3B82F6', // Blue
    techs: [
      { name: 'React.js', level: 'primary' },
      { name: 'JavaScript', level: 'primary' },
      { name: 'HTML5', level: 'secondary' },
      { name: 'CSS3', level: 'secondary' },
    ],
  },
  {
    title: 'Backend Engineering',
    prefix: '02',
    color: '#10B981', // Emerald
    techs: [
      { name: 'Node.js', level: 'primary' },
      { name: 'Express.js', level: 'primary' },
      { name: 'Flask', level: 'secondary' },
      { name: 'REST APIs', level: 'primary' },
    ],
  },
  {
    title: 'Data Systems',
    prefix: '03',
    color: '#F59E0B', // Amber
    techs: [
      { name: 'MongoDB', level: 'primary' },
      { name: 'MySQL', level: 'secondary' },
      { name: 'Database Design', level: 'secondary' },
    ],
  },
  {
    title: 'Programming',
    prefix: '04',
    color: '#8B5CF6', // Violet
    techs: [
      { name: 'Java', level: 'primary' },
      { name: 'Python', level: 'primary' },
      { name: 'DSA', level: 'primary' },
      { name: 'OOP', level: 'secondary' },
    ],
  },
  {
    title: 'AI Systems',
    prefix: '05',
    color: '#EC4899', // Pink
    techs: [
      { name: 'OpenCV', level: 'primary' },
      { name: 'MediaPipe', level: 'primary' },
      { name: 'Computer Vision', level: 'secondary' },
    ],
  },
];

export default function TechStack() {
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <section id="stack" className={styles.stackSection}>
      <div className={sharedStyles.sectionContainer}>
        {/* Header */}
        <AnimatedSection>
          <div className={sharedStyles.sectionLabel}><span>Technologies</span></div>
          <h2 className={`${sharedStyles.sectionTitle} mb-12`}>Engineering Stack</h2>
        </AnimatedSection>

        {/* Server Module Grid */}
        <motion.div 
          className={styles.moduleGrid}
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {categories.map((cat, i) => (
            <motion.div 
              key={cat.prefix} 
              variants={item} 
              className={styles.moduleCard}
              style={{ '--hover-color': cat.color }}
            >
              {/* Dynamic Glow Injector via inline style hack for the ::before pseudo-element */}
              <style dangerouslySetInnerHTML={{__html: `
                .${styles.moduleCard}:nth-child(${i+1})::before {
                  background: linear-gradient(135deg, transparent, ${cat.color});
                }
                .${styles.moduleCard}:nth-child(${i+1}):hover .${styles.categoryTitle} {
                  color: ${cat.color};
                }
                .${styles.moduleCard}:nth-child(${i+1}):hover .${styles.tagPrimary},
                .${styles.moduleCard}:nth-child(${i+1}):hover .${styles.tagSecondary} {
                  border-color: ${cat.color}40; /* 25% opacity hex */
                }
              `}} />

              {/* Header */}
              <div className={styles.headerArea}>
                <span className={styles.categoryNumber}>{cat.prefix}</span>
                <div className={styles.colorDot} style={{ backgroundColor: cat.color }} />
                <h3 className={`${styles.categoryTitle} transition-colors duration-300`}>
                  {cat.title}
                </h3>
              </div>

              {/* Tags */}
              <div className={styles.techTagsContainer}>
                {cat.techs.map((tech) => (
                  <span
                    key={tech.name}
                    className={`${styles.techTag} ${tech.level === 'primary' ? styles.tagPrimary : styles.tagSecondary}`}
                  >
                    {tech.name}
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
