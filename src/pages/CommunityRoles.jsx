import React from 'react';
import Section from '../components/Section.jsx';
import styles from './CommunityRoles.module.css';

function CommunityRoles() {
  const roles = [
    {
      title: 'ISTE Volunteer',
      organization: 'Indian Society for Technical Education (ISTE)',
      duration: '2025 to present',
      description: 'Takes part in technical workshops, seminars and academic activities.'
    },
    {
      title: 'Design Volunteer',
      organization: 'Data Questers Club',
      duration: '2025 to present',
      description: 'Designs creatives and promotional material for club events.'
    }
  ];

  const roleIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );

  return (
    <Section id="community-roles" className={styles.sectionWrapper}>
      <div className={styles.rolesSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>06 // LEADERSHIP &amp; INVOLVEMENT</span>
          <h2 className={styles.heading}>Community Roles</h2>
        </div>

        <div className={styles.grid}>
          {roles.map((role) => (
            <div key={role.title} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.iconBox}>{roleIcon}</span>
                <span className={styles.duration}>{role.duration}</span>
              </div>
              <h3 className={styles.title}>{role.title}</h3>
              <p className={styles.organization}>{role.organization}</p>
              <p className={styles.description}>{role.description}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default CommunityRoles;
