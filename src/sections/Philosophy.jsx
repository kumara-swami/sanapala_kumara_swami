import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import sharedStyles from '../styles/Shared.module.css';
import styles from './Philosophy.module.css';

const principles = [
  {
    number: '01',
    title: 'Solve meaningful problems',
    description: 'Every line of code should serve a purpose. I focus on building software that addresses real needs and creates tangible impact for users.',
  },
  {
    number: '02',
    title: 'Write scalable software',
    description: 'Clean architecture, modular design, and maintainable code. I engineer solutions that grow gracefully as requirements evolve.',
  },
  {
    number: '03',
    title: 'Keep learning and improving',
    description: 'Technology evolves constantly. I stay curious, embrace new tools, and continuously refine my craft through deliberate practice.',
  },
];

export default function Philosophy() {
  return (
    <section className={styles.philosophySection}>
      <div className={sharedStyles.sectionContainer}>
        <AnimatedSection>
          <div className={sharedStyles.sectionLabel}><span>Approach</span></div>
          <h2 className={`${sharedStyles.sectionTitle} mb-16`}>How I Build</h2>
        </AnimatedSection>

        <div className={styles.philosophyGrid}>
          {principles.map((item, i) => (
            <AnimatedSection key={item.number} delay={0.1 + i * 0.1}>
              <div className="group relative">
                {/* Large watermark number */}
                <motion.span
                  className="block text-[5rem] lg:text-[6rem] font-extrabold leading-none tracking-tighter text-white/[0.06] mb-4 select-none"
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  {item.number}
                </motion.span>

                {/* Colored top line */}
                <div className="w-10 h-[2px] bg-accent/60 rounded-full mb-5 group-hover:w-16 group-hover:bg-accent transition-all duration-300" />

                <h3 className="text-[17px] font-bold text-white mb-3 group-hover:text-accent-light transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-[14px] text-[#9CA3AF] leading-[1.8]">
                  {item.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
