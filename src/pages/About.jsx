import React from 'react';
import Section from '../components/Section.jsx';
import styles from './About.module.css';
import profileImage from '../images/shiva-profile.png';

function About() {
  const skills = ['React', 'Next.js', 'Node.js', 'Python', 'Flask', 'PostgreSQL', 'Firebase', 'TypeScript', 'REST APIs', 'Git'];

  return (
    <Section id="about">
      <div className={styles.aboutContent}>
        <div className={styles.textSide}>
          <h2 className={styles.heading}>About Me</h2>
          <div className={styles.paragraphs}>
            <p>
              I'm Shiva Prashanth — a full-stack developer and National GenAI Hackathon finalist who builds things that actually work in production. My interest in software started early, but it got serious when I realized I enjoy the full picture: the architecture, the edge cases, and the moment a system just clicks into place.
            </p>
            <p>
              I'm currently pursuing B.Tech in Computer Science at VNRVJIET, Hyderabad (CGPA: 8.92). I've built a real-time multi-portal food ordering system with a WhatsApp chatbot and a 5-second polling engine, and architected Bifrost — a campus collaboration platform with 6 fully functional modules serving an entire student body. I don't just ship features; I think in systems.
            </p>
            <p>
              These days I'm focused on building scalable full-stack applications and going deeper into GenAI integrations. I write clean code, move fast, and take ownership seriously.
            </p>
          </div>
          
          <h3 className={styles.subHeading}>Tech Stack</h3>
          <div className={styles.skillsCloud}>
            {skills.map((skill, index) => (
              <span key={index} className={styles.skillTag}>
                <span className={styles.bullet}>▸</span> {skill}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.imageSide}>
          <div className={styles.imageWrapper}>
            <div className={styles.imageBacking} />
            <div className={styles.imageCard}>
              <img src={profileImage} alt="Shiva Prashanth" className={styles.profileImg} />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default About;
