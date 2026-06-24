import { useState, useCallback, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import TechStack from './sections/TechStack';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Achievements from './sections/Achievements';
import Activity from './sections/Activity';
import Philosophy from './sections/Philosophy';
import Contact from './sections/Contact';
import styles from './App.module.css';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const footerRef = useRef(null);
  const [footerHeight, setFooterHeight] = useState(0);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!footerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      setFooterHeight(entries[0].borderBoxSize[0].blockSize);
    });
    observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, [isLoading]);

  return (
    <>
      <CustomCursor />

      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loading" onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Navbar />

          <div style={{ marginBottom: footerHeight }}>
            <main className={styles.mainWrapper}>
              {/* Fixed Parallax Background Logo (Inside Main Wrapper so it sits on top of the solid white background but behind content) */}
              <div 
                style={{
                  position: 'fixed',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '120vw',
                  height: '120vh',
                  zIndex: -1,
                  backgroundImage: 'url(/logo.png)',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: 'contain',
                  opacity: 0.03,
                  pointerEvents: 'none'
                }}
              />

              {/* Hero — clean white bg */}
              <Hero />

              {/* About — subtle blue gradient bg */}
              <div className={styles.gradientBg}>
                <About />
              </div>

              {/* Tech Stack — white bg */}
              <TechStack />

              {/* Projects — dark bg for contrast */}
              <div className={styles.darkSection}>
                <Projects />
              </div>

              {/* Experience — white bg */}
              <Experience />

              {/* Achievements + Activity — subtle gradient bg */}
              <div className={styles.gradientBg}>
                <Achievements />
                <Activity />
              </div>

              {/* Philosophy — dark section for visual break */}
              <div className={styles.darkSection}>
                <Philosophy />
              </div>

              {/* Contact — white bg */}
              <Contact />
            </main>
          </div>

          <div 
            ref={footerRef} 
            className={styles.footerRevealContainer}
          >
            <Footer />
          </div>
        </motion.div>
      )}
    </>
  );
}
