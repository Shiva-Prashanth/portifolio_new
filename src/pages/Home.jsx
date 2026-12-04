import React from 'react';
import { motion } from 'framer-motion';
import styles from './Home.module.css';

function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className={styles.heroSection} id="home">
      <div className={styles.gridOverlay} aria-hidden="true" />
      <div className={styles.heroContainer}>
        <motion.div
          className={styles.leftColumn}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            <span>SOFTWARE ENGINEERING / APPLIED AI / BUILDING THINGS</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className={styles.heading}>
            I turn ideas
            <br />
            into <span className={styles.limeAccent}>working software.</span>
          </motion.h1>

          <motion.p variants={itemVariants} className={styles.description}>
            Building practical digital products through software engineering, intelligent systems and creative problem-solving.
          </motion.p>

          <motion.div variants={itemVariants} className={styles.ctaGroup}>
            <button
              type="button"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className={styles.primaryButton}
            >
              <span>Explore My Work</span>
              <span className={styles.arrow} aria-hidden="true">&#8599;</span>
            </button>
            <button
              type="button"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className={styles.secondaryButton}
            >
              <span>Let&apos;s Connect</span>
              <span className={styles.arrow} aria-hidden="true">&#8599;</span>
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.rightColumn}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className={styles.visualStage}>
            <div className={styles.stageFrame}>
              <span className={styles.cornerTag}>SYS // 01</span>
              <span className={styles.cornerTagRight}>APPLIED.AI</span>

              <motion.div
                className={styles.keywordChip}
                style={{ top: '14%', left: '8%' }}
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className={styles.chipDotLime} /> AI
              </motion.div>

              <motion.div
                className={styles.keywordChip}
                style={{ top: '20%', right: '8%' }}
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className={styles.chipDotLavender} /> BUILD
              </motion.div>

              <motion.div
                className={styles.keywordChip}
                style={{ bottom: '15%', right: '12%' }}
                animate={{ y: [-3, 5, -3] }}
                transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className={styles.chipDotCoral} /> CREATE
              </motion.div>

              <motion.div
                className={styles.geometryCore}
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              >
                <svg viewBox="0 0 260 260" className={styles.geometrySvg} fill="none">
                  <circle cx="130" cy="130" r="106" stroke="#493B55" strokeWidth="1" strokeDasharray="4 6" />
                  <circle cx="130" cy="130" r="78" stroke="#B9A9D6" strokeWidth="1" strokeOpacity="0.45" />
                  <polygon
                    points="130,36 211,83 211,177 130,224 49,177 49,83"
                    stroke="#C7F36B"
                    strokeWidth="1.6"
                  />
                  <polygon
                    points="130,64 187,97 187,163 130,196 73,163 73,97"
                    stroke="#B9A9D6"
                    strokeWidth="1.2"
                    strokeOpacity="0.7"
                  />
                  <line x1="130" y1="36" x2="130" y2="130" stroke="#C7F36B" strokeWidth="1.2" strokeOpacity="0.65" />
                  <line x1="211" y1="177" x2="130" y2="130" stroke="#C7F36B" strokeWidth="1.2" strokeOpacity="0.65" />
                  <line x1="49" y1="177" x2="130" y2="130" stroke="#C7F36B" strokeWidth="1.2" strokeOpacity="0.65" />
                  <circle cx="130" cy="36" r="5" fill="#C7F36B" />
                  <circle cx="211" cy="177" r="4.5" fill="#B9A9D6" />
                  <circle cx="49" cy="177" r="4.5" fill="#FF8066" />
                </svg>
              </motion.div>

              <div className={styles.centerNode}>
                <div className={styles.innerCube} />
              </div>

              <div className={styles.stageFooter}>
                <span>ARCHITECTURE</span>
                <span className={styles.footerLime}>● ACTIVE</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        aria-hidden="true"
      >
        <span className={styles.scrollLabel}>SCROLL</span>
        <motion.div
          className={styles.scrollLine}
          animate={{ scaleY: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}

export default Home;
