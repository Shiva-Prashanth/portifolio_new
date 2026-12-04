import React from 'react';
import Section from '../components/Section.jsx';
import styles from './Achievements.module.css';

function Achievements() {
  const entries = [
    {
      kind: 'Achievement',
      iconType: 'hackathon',
      title: 'Finalist, CodeQuest 2026 National GenAI Hackathon',
      description: 'Independently built the Home Food Ordering System.',
      meta: 'Hyderabad, April 2026.'
    },
    {
      kind: 'Achievement',
      iconType: 'contest',
      title: 'Final round, CONVERGENCE 2K25',
      description: 'Reached the final round of the VNRVJIET coding contest.'
    },
    {
      kind: 'Certification',
      iconType: 'certificate',
      title: 'Career Edge, Young Professional',
      organization: 'TCS iON',
      description: 'Communication skills, business etiquette and AI fundamentals.'
    },
    {
      kind: 'Certification',
      iconType: 'certificate',
      title: 'IBM SkillsBuild, Data/AI',
      description: 'Data analysis and data-driven problem solving.'
    }
  ];

  const ICONS = {
    hackathon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
      </svg>
    ),
    contest: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
    certificate: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <line x1="7" y1="9" x2="17" y2="9" />
        <line x1="7" y1="13" x2="12" y2="13" />
        <circle cx="16.5" cy="14" r="2" />
      </svg>
    )
  };

  return (
    <Section id="achievements" className={styles.sectionWrapper}>
      <div className={styles.achievementsSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>05 // RECOGNITION &amp; CREDENTIALS</span>
          <h2 className={styles.heading}>Achievements &amp; Certifications</h2>
        </div>

        <div className={styles.grid}>
          {entries.map((entry) => {
            const isAchievement = entry.kind === 'Achievement';
            return (
              <div
                key={entry.title}
                className={`${styles.card} ${isAchievement ? styles.achievementCard : styles.certCard}`}
              >
                <div className={styles.cardTop}>
                  <span className={`${styles.iconBox} ${isAchievement ? styles.achievementIcon : styles.certIcon}`}>
                    {ICONS[entry.iconType]}
                  </span>
                  <span className={`${styles.kindBadge} ${isAchievement ? styles.achievementBadge : styles.certBadge}`}>
                    {entry.kind}
                  </span>
                </div>
                <h3 className={styles.title}>{entry.title}</h3>
                {entry.organization && (
                  <p className={styles.organization}>{entry.organization}</p>
                )}
                <p className={styles.description}>{entry.description}</p>
                {entry.meta && <p className={styles.meta}>{entry.meta}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

export default Achievements;
