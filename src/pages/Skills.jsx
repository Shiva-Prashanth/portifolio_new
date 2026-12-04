import React from 'react';
import Section from '../components/Section.jsx';
import styles from './Skills.module.css';

function Skills() {
  const skillCategories = [
    {
      name: 'Languages',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
      items: ['Python', 'C++', 'JavaScript', 'Java', 'SQL']
    },
    {
      name: 'Frontend',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="18" x2="12" y2="21" />
        </svg>
      ),
      items: ['HTML', 'CSS', 'React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap']
    },
    {
      name: 'Backend',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="3" width="20" height="7" rx="2" />
          <rect x="2" y="14" width="20" height="7" rx="2" />
          <line x1="6" y1="6.5" x2="6.01" y2="6.5" />
          <line x1="6" y1="17.5" x2="6.01" y2="17.5" />
        </svg>
      ),
      items: ['Node.js', 'Express.js', 'Flask', 'FastAPI', 'REST APIs']
    },
    {
      name: 'Databases',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      ),
      items: ['MySQL', 'MongoDB', 'SQLite']
    },
    {
      name: 'ML and Data',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="6" cy="6" r="2" />
          <circle cx="18" cy="6" r="2" />
          <circle cx="12" cy="18" r="2" />
          <line x1="7.7" y1="7.3" x2="11" y2="16.2" />
          <line x1="16.3" y1="7.3" x2="13" y2="16.2" />
          <line x1="8" y1="6" x2="16" y2="6" />
        </svg>
      ),
      items: ['TensorFlow/Keras', 'XGBoost', 'Scikit-learn', 'Streamlit']
    },
    {
      name: 'Tools',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      ),
      items: ['Git', 'GitHub', 'Firebase', 'Vercel', 'n8n']
    }
  ];

  return (
    <Section id="skills" className={styles.sectionWrapper}>
      <div className={styles.skillsSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>03 // CAPABILITIES</span>
          <h2 className={styles.heading}>Skills</h2>
        </div>

        <div className={styles.grid}>
          {skillCategories.map((category, index) => (
            <div key={category.name} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.titleGroup}>
                  <span className={styles.categoryIcon}>{category.icon}</span>
                  <h3 className={styles.categoryTitle}>{category.name}</h3>
                </div>
                <span className={styles.indexTag}>0{index + 1}</span>
              </div>
              <ul className={styles.tagList}>
                {category.items.map((item) => (
                  <li key={item} className={styles.tag}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default Skills;
