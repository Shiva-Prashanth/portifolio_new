import React from 'react';
import Section from '../components/Section.jsx';
import styles from './Profiles.module.css';

function Profiles() {
  const profileLinks = [
    {
      platform: 'GitHub',
      description: 'Explore my projects, repositories, and development work.',
      url: 'https://github.com/Shiva-Prashanth',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
        </svg>
      )
    },
    {
      platform: 'LinkedIn',
      description: 'Connect with me and explore my professional experience.',
      url: 'https://www.linkedin.com/in/shiva-prashanth-ande/',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      )
    },
    {
      platform: 'LeetCode',
      description: 'Explore my problem-solving and data structures practice.',
      url: 'https://leetcode.com/u/Shiva_Prashanth/',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.939 5.939 0 0 0 1.271 1.541l5.27 4.873a1.4 1.4 0 0 0 2.044-.144l3.16-3.414c.264-.285.282-.727.02-1.037L8.985 13.064c-.26-.307-.235-.776.046-1.054l6.096-6.023a1.332 1.332 0 0 0 .356-1.23 1.353 1.353 0 0 0-1.026-1.025l-2.052-.397A1.516 1.516 0 0 0 11.4 3.7c.07.28.31.488.601.53l1.854.358c.245.047.458.21.564.44a.428.428 0 0 1-.082.463l-6.103 6.03a1.956 1.956 0 0 0-.087 2.646l5.138 5.127a.784.784 0 0 1 .19.7 1.09 1.09 0 0 1-.362.59l-2.9 3.136c-.464.5-.473 1.3-.02 1.815l4.862-5.228a4.232 4.232 0 0 0 .916-1.585 4.312 4.312 0 0 0 .1-1.789 4.417 4.417 0 0 0-.25-1.013 4.544 4.544 0 0 0-.829-1.238l-4.524-4.838a.95.95 0 0 0-1.385-.098l-3.3 3.55a4.01 4.01 0 0 1 .865-1.638l3.65-3.91 5.093-5.46a.715.715 0 0 1 .524-.226zM22.058 12.87c.72 0 1.306.58 1.306 1.295s-.586 1.294-1.306 1.294h-4.322c-.72 0-1.306-.58-1.306-1.294s.586-1.295 1.306-1.295h4.322z"/>
        </svg>
      )
    },
    {
      platform: 'CodeChef',
      description: 'Explore my competitive programming journey.',
      url: 'https://www.codechef.com/users/andeshiva',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-3.327 9.87h-1.99v-2.07c0-.282.204-.51.487-.51h1.016c.28 0 .487.23.487.51v2.07zm3.172 6.13H7.575V20.2h8.847v-4.2zm2.146-6.13h-2.1v2.748h2.1V9.87zm3.116-2.07c0-.282.204-.51.488-.51h1.016c.28 0 .488.23.488.51v2.07h-1.99v-2.07z"/>
        </svg>
      )
    }
  ];

  const externalArrow = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="7" y1="17" x2="17" y2="7"></line>
      <polyline points="7 7 17 7 17 17"></polyline>
    </svg>
  );

  return (
    <Section id="profiles" className={styles.sectionWrapper}>
      <div className={styles.profilesSection}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>07 // ACROSS THE WEB</span>
          <h2 className={styles.heading}>Profiles &amp; Coding Platforms</h2>
          <p className={styles.subtitle}>
            Connect with me and explore my development and problem-solving profiles.
          </p>
        </div>
        <div className={styles.grid}>
          {profileLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              className={styles.card}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.platform} profile (opens in new tab)`}
            >
              <div className={styles.cardTop}>
                <div className={styles.iconWrapper}>{link.icon}</div>
                <span className={styles.externalIndicator}>{externalArrow}</span>
              </div>
              <div className={styles.textContainer}>
                <h3 className={styles.platformName}>{link.platform}</h3>
                <p className={styles.description}>{link.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default Profiles;
