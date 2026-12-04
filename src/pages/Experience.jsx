import React from 'react';
import Section from '../components/Section.jsx';
import styles from './Experience.module.css';

function Experience() {
  const responsibilities = [
    'Built responsive interfaces and reusable React components with React.js, HTML, CSS and JavaScript.',
    'Designed REST APIs in Node.js and Express.js to connect the frontend and backend, with MongoDB storing the application data.',
    'Tested and debugged features across the application, fixing functional and UI issues.'
  ];

  return (
    <Section id="experience" className={styles.sectionWrapper}>
      <div className={styles.experienceSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>04 // EXPERIENCE</span>
          <h2 className={styles.heading}>Experience</h2>
        </div>

        <div className={styles.timeline}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <h3 className={styles.role}>Full Stack Developer Intern</h3>
                <p className={styles.organization}>United Global Federation</p>
              </div>
              <div className={styles.meta}>
                <span className={styles.metaBadge}>Remote</span>
                <span className={styles.duration}>March to May 2026</span>
              </div>
            </div>
            <ul className={styles.responsibilities}>
              {responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default Experience;
