import MagneticButton from './MagneticButton';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footerWrapper}>
      <div className={styles.footerContent}>
        <div className={styles.footerTop}>
          <div>
            <img 
              src="/logo.png" 
              alt="SKS Logo" 
              className={styles.logoImage}
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <h2 className={styles.massiveTitle}>Let's build.</h2>
          </div>

          <div className={styles.socialLinks}>
            {[
              { label: 'GitHub', href: 'https://github.com/SANAPALA-KUMARA-SWAMY' },
              { label: 'LinkedIn', href: 'https://linkedin.com/in/kumara-swami-sanapala' },
              { label: 'Email', href: 'mailto:kumaraswami.dev@gmail.com' },
            ].map((link) => (
              <MagneticButton
                key={link.label}
                href={link.href}
                target={link.label !== 'Email' ? '_blank' : undefined}
                rel={link.label !== 'Email' ? 'noopener noreferrer' : undefined}
                className={styles.socialLink}
              >
                {link.label}
              </MagneticButton>
            ))}
          </div>
        </div>

        <div className={styles.footerBottom}>
          <div className={styles.copyright}>
            © {year} Sanapala Kumara Swami. All rights reserved.
          </div>
          <div className={styles.techStack}>
            <span>React</span>
            <span>·</span>
            <span>Tailwind</span>
            <span>·</span>
            <span>Framer Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
