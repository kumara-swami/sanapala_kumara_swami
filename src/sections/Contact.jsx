import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import sharedStyles from '../styles/Shared.module.css';
import styles from './Contact.module.css';
import MagneticButton from '../components/MagneticButton';

const links = [
  { label: 'kumaraswami.dev@gmail.com', href: 'mailto:kumaraswami.dev@gmail.com', type: 'Email' },
  { label: '+91 79815 68301', href: 'tel:7981568301', type: 'Phone' },
  { label: 'WhatsApp', href: 'https://wa.me/917981568301', type: 'WhatsApp' },
  { label: 'github.com/SANAPALA-KUMARA-SWAMY', href: 'https://github.com/SANAPALA-KUMARA-SWAMY', type: 'GitHub' },
  { label: 'linkedin.com/in/kumara-swami-sanapala', href: 'https://linkedin.com/in/kumara-swami-sanapala', type: 'LinkedIn' },
];

export default function Contact() {
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const item = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="contact" className={styles.contactSection}>
      <div className={sharedStyles.sectionContainer}>
        
        {/* Terminal Layout */}
        <div className={styles.terminalContainer}>
          
          {/* Left Panel: The Narrative CTA */}
          <div className={styles.leftPanel}>
            <AnimatedSection>
              <div className={sharedStyles.sectionLabel}><span>Contact</span></div>
              <h2 className={`${sharedStyles.sectionTitle} mt-4 mb-6`}>
                Let's build something
                <br />
                <span className={styles.gradientText}>meaningful.</span>
              </h2>
              <p className={`${sharedStyles.sectionDescription} mb-8`}>
                I'm currently open to new opportunities, challenging engineering roles,
                and conversations about building scalable software.
              </p>
              
              <MagneticButton
                href="https://wa.me/917981568301"
                target="_blank"
                rel="noopener noreferrer"
                className={sharedStyles.primaryButton}
              >
                Chat on WhatsApp
                <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </MagneticButton>
            </AnimatedSection>
          </div>

          {/* Right Panel: Magnetic Links */}
          <motion.div 
            className={styles.rightPanel}
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {links.map((link) => (
              <motion.a
                key={link.type}
                variants={item}
                href={link.href}
                target={!['Email', 'Phone'].includes(link.type) ? '_blank' : undefined}
                rel={!['Email', 'Phone'].includes(link.type) ? 'noopener noreferrer' : undefined}
                className={styles.linkCard}
              >
                <div className={styles.cardContent}>
                  <span className={styles.cardLabel}>{link.type}</span>
                  <span className={styles.cardValue}>{link.label}</span>
                </div>
                <svg className={`w-5 h-5 ${styles.iconArrow}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </motion.a>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
