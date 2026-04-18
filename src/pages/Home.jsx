import React from 'react';
import { motion } from 'framer-motion';
import styles from './Home.module.css';

function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] } 
    },
  };

  return (
    <section className={styles.hero} id="home">
      <div className={styles.backgroundDecoration} />
      <motion.div 
        className={styles.heroContent}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.span variants={itemVariants} className={styles.badge}>
          Available for new opportunities
        </motion.span>
        
        <motion.h1 variants={itemVariants} className={styles.name}>
          Shiva <span className="accent-text">Prashanth</span>
        </motion.h1>
        
        <motion.h2 variants={itemVariants} className={styles.title}>
          Full-stack developer building and deploying <span className={styles.highlight}>real-world web applications.</span>
        </motion.h2>
        
        <motion.p variants={itemVariants} className={styles.tagline}>
          Full-stack developer & National GenAI Hackathon finalist, building scalable web applications that solve real-world problems.
        </motion.p>
        
        <motion.div variants={itemVariants} className={styles.ctaWrapper}>
          <button 
            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })} 
            className={styles.primaryButton}
          >
            Explore Projects
          </button>
          <button 
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })} 
            className={styles.secondaryButton}
          >
            Get in touch
          </button>
        </motion.div>
      </motion.div>

      <motion.div 
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <div className={styles.mouse}>
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className={styles.wheel} 
          />
        </div>
        <span className={styles.scrollText}>Scroll Down</span>
      </motion.div>
    </section>
  );
}

export default Home;
