import React from 'react';
import Section from '../components/Section.jsx';
import styles from './Projects.module.css';

function Projects() {
  const projects = [
    {
      iconKey: 'homeFood',
      accent: 'indigo',
      title: 'Home Food Ordering System',
      description: 'A multi-portal platform with independently deployed apps for Customers and Cooks. Features a real-time ingredient deduction engine with 5-second polling and a WhatsApp chatbot integration.',
      highlight: 'Real-time multi-portal management',
      tech: ['React (Vite)', 'Node.js', 'Express', 'Firebase', 'WhatsApp API'],
      github: 'https://github.com/Shiva-Prashanth/home-food-app.git',
      liveDemo: 'https://home-food-app-seven.vercel.app/'
    },
    {
      iconKey: 'smartSurplus',
      accent: 'cyan',
      title: 'Smart Surplus Food Redistribution System',
      description: 'An AI-powered food recovery platform that predicts surplus food, identifies food items, assesses freshness and handling conditions, and recommends suitable recovery routes through intelligent ML models and rule-based decision logic.',
      highlight: 'AI-Powered Food Recovery',
      tech: ['Python', 'TensorFlow/Keras', 'XGBoost', 'Streamlit', 'Scikit-learn'],
      github: 'https://github.com/Shiva-Prashanth/food-platform',
      liveDemo: 'https://food-platform-frontend-blond.vercel.app',
      isAiProject: true
    },
    {
      iconKey: 'bifrost',
      accent: 'indigo',
      title: 'Bifrost – Campus Community',
      description: 'Full-stack collaboration platform with 6 functional modules: teams, events, forums, roadmaps, messaging, and showcases. Simplifies student coordination.',
      highlight: '6 Scalable Collaboration Modules',
      tech: ['Python', 'Flask', 'PostgreSQL', 'JavaScript', 'SQLAlchemy'],
      github: ''
    },
    {
      iconKey: 'voting',
      accent: 'slate',
      title: 'Online Voting Management',
      description: 'Secure desktop application enabling user registration, authentication, and cast votes with real-time result calculation and secure voter record management.',
      highlight: 'JDBC Secured Result Tallying',
      tech: ['Java', 'AWT', 'MySQL', 'JDBC'],
      github: ''
    }
  ];

  const PROJECT_ICONS = {
    homeFood: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 14a7 7 0 0 1 14 0" />
        <path d="M12 7V5.5a1.5 1.5 0 0 1 3 0" />
        <path d="M3 17h18" />
        <path d="M6 17l1.2 2.5h9.6L18 17" />
        <path d="M2 10h2.5" />
        <path d="M1.5 13h2" />
      </svg>
    ),
    smartSurplus: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3a9 9 0 0 1 8.6 6.3" />
        <path d="M20.6 5.5v3.8h-3.8" />
        <path d="M12 21a9 9 0 0 1-8.6-6.3" />
        <path d="M3.4 18.5v-3.8h3.8" />
        <path d="M9.5 15c0-3.2 2.4-5.6 5.7-5.8 0 3.4-2.2 5.8-5.7 5.8Z" />
        <path d="M9.5 15c.9-1.1 2-2 3.3-2.6" />
        <circle cx="8" cy="8.5" r="1.2" />
        <path d="M9 9.3l1.2 1.1" />
      </svg>
    ),
    bifrost: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="7.5" r="2.5" />
        <path d="M7.5 17.5a4.5 4.5 0 0 1 9 0" />
        <circle cx="5.5" cy="10.5" r="1.8" />
        <path d="M2.5 18a3.2 3.2 0 0 1 4.2-2.7" />
        <circle cx="18.5" cy="10.5" r="1.8" />
        <path d="M21.5 18a3.2 3.2 0 0 0-4.2-2.7" />
        <path d="M7.8 8.2L9.7 7.7M16.2 8.2L14.3 7.7" />
      </svg>
    ),
    voting: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 11l2 2 4-4" />
        <rect x="7" y="4" width="10" height="10" rx="1.5" />
        <path d="M4 14h16l1 6H3l1-6Z" />
        <path d="M8 14h8" />
      </svg>
    )
  };

  const githubIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
    </svg>
  );

  const externalLinkIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
      <polyline points="15 3 21 3 21 9"></polyline>
      <line x1="10" y1="14" x2="21" y2="3"></line>
    </svg>
  );

  return (
    <Section id="projects" className={styles.sectionWrapper}>
      <div className={styles.projectsSection}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.eyebrow}>02 // SELECTED WORK</span>
            <h2 className={styles.heading}>Featured Projects</h2>
          </div>
          <p className={styles.sectionNote}>
            Full-stack systems, real-time tooling, and applied ML products.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`${styles.card} ${project.isAiProject ? styles.aiFeaturedCard : ''}`}
            >
              <div className={styles.cardTopBar}>
                <div className={styles.indexAndIcon}>
                  <span className={styles.projectNumber}>0{index + 1}</span>
                  <div className={`${styles.projectIconBox} ${project.isAiProject ? styles.iconLime : ''}`}>
                    {PROJECT_ICONS[project.iconKey]}
                  </div>
                </div>

                <div className={styles.links}>
                  {project.github && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        window.open(project.github, '_blank', 'noopener,noreferrer');
                      }}
                      className={styles.actionButton}
                      aria-label={`${project.title} GitHub Repository`}
                      title="GitHub Repository"
                    >
                      {githubIcon}
                      <span>Code</span>
                    </button>
                  )}
                  {project.liveDemo && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        window.open(project.liveDemo, '_blank', 'noopener,noreferrer');
                      }}
                      className={`${styles.actionButton} ${styles.demoButton}`}
                      aria-label={`${project.title} Live Demo`}
                      title="Live Demo"
                    >
                      {externalLinkIcon}
                      <span>Live</span>
                    </button>
                  )}
                </div>
              </div>

              <div className={styles.content}>
                {project.highlight && (
                  <span className={`${styles.highlightBadge} ${project.isAiProject ? styles.highlightLime : ''}`}>
                    {project.highlight}
                  </span>
                )}
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>

                <ul className={styles.techList}>
                  {project.tech.map((tech, i) => (
                    <li key={i}>{tech}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default Projects;
