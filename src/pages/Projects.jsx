import React from 'react';
import Section from '../components/Section.jsx';
import styles from './Projects.module.css';

function Projects() {
  const projects = [
    {
      title: 'Home Food Ordering System',
      description: 'A multi-portal platform with independently deployed apps for Customers and Cooks. Features a real-time ingredient deduction engine with 5-second polling and a WhatsApp chatbot integration.',
      highlight: 'Real-time multi-portal management',
      tech: ['React (Vite)', 'Node.js', 'Express', 'Firebase', 'WhatsApp API'],
      github: 'https://github.com/Shiva-Prashanth/home-food-app.git'
    },
    {
      title: 'Weather Forecasting Dashboard',
      description: 'A responsive dashboard delivering real-time weather data (temperature, humidity, wind speed) globally. Uses dynamic JSON parsing for seamless UI updates.',
      highlight: 'Real-time data stream',
      tech: ['React.js', 'CSS', 'API Integration', 'JSON Parsing'],
      github: 'https://github.com/Shiva-Prashanth/weather-app.git'
    },
    {
      title: 'MarvelVerse – Interactive Web Platform',
      description: 'A dynamic web application inspired by a unified digital ecosystem, enabling users to explore, interact, and manage content seamlessly. Built with a scalable frontend architecture and optimized data handling, delivering smooth UI interactions and responsive performance across devices.',
      highlight: 'Dynamic UI Interaction',
      tech: ['React.js', 'Node.js', 'Express', 'API Integration', 'Dynamic UI'],
      github: 'https://github.com/Shiva-Prashanth/MarvelVerse.git'
    },
    {
      title: 'Bifrost – Campus Community',
      description: 'Full-stack collaboration platform with 6 functional modules: teams, events, forums, roadmaps, messaging, and showcases. Simplifies student coordination.',
      highlight: '6 Scalable Collaboration Modules',
      tech: ['Python', 'Flask', 'PostgreSQL', 'JavaScript', 'SQLAlchemy'],
      github: ''
    },
    {
      title: 'Online Voting Management',
      description: 'Secure desktop application enabling user registration, authentication, and cast votes with real-time result calculation and secure voter record management.',
      highlight: 'JDBC Secured Result Tallying',
      tech: ['Java', 'AWT', 'MySQL', 'JDBC'],
      github: ''
    }
  ];

  const githubIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
    </svg>
  );

  return (
    <Section id="projects">
      <div className={styles.projectsSection}>
        <h2 className={styles.heading}>Featured Projects</h2>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.folder}>📁</div>
                <div className={styles.links}>
                  {project.github && (
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        window.open(project.github, '_blank');
                      }} 
                      className={styles.iconButton}
                      aria-label="GitHub Repository"
                    >
                      {githubIcon}
                    </button>
                  )}
                </div>
              </div>

              <div className={styles.content}>
                {project.highlight && <span className={styles.highlightBadge}>{project.highlight}</span>}
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                
                <ul className={styles.techList}>
                  {project.tech.map((tech, i) => (
                    <li key={i}>{tech}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default Projects;
