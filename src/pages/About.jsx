import React from 'react';
import Section from '../components/Section.jsx';
import styles from './About.module.css';
import profileImage from '../images/shiva-profile.png';

function About() {
  return (
    <Section id="about" className={styles.sectionWrapper}>
      <div className={styles.aboutContainer}>
        <div className={styles.textSide}>
          <span className={styles.eyebrow}>01 // ABOUT ME</span>
          <h2 className={styles.heading}>
            Understanding the problem
            <br />
            before picking the tools.
          </h2>

          <div className={styles.metaStrip}>
            <span className={styles.metaTag}>B.Tech CSE · VNRVJIET</span>
            <span className={styles.metaTag}>CGPA 9.04</span>
            <span className={styles.metaTagAccent}>Full-Stack &amp; Applied AI</span>
          </div>

          <div className={styles.paragraphs}>
            <p>
              I like to understand a problem properly before I pick any tools: who will use it, where it could break, and what a good answer looks like.
            </p>
            <p>
              That&apos;s why I enjoy working across the stack. The database, the API and the screen are three views of the same problem, and the edge cases between them are where the interesting work happens. The best moment is when a system I&apos;ve been debugging finally clicks into place.
            </p>
            <p>
              AI and data science pull me in for a similar reason: they&apos;re another way to understand a problem, through the data it leaves behind. I&apos;m still learning, and I&apos;d rather learn by building something useful. I&apos;m a B.Tech Computer Science student at VNRVJIET (CGPA 9.04), and I&apos;m looking for an internship where I can keep doing exactly that, with a team.
            </p>
          </div>
        </div>

        <div className={styles.imageSide}>
          <div className={styles.imageFrame}>
            <div className={styles.imageAccentBack} aria-hidden="true" />
            <div className={styles.imageCard}>
              <img src={profileImage} alt="Shiva Prashanth" className={styles.profileImg} />
            </div>
            <div className={styles.captionBar}>
              <span>SHIVA PRASHANTH</span>
              <span>HYDERABAD, IN</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default About;
