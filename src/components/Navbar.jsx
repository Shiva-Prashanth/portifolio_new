import React, { useState, useEffect, useRef } from 'react';
import styles from './Navbar.module.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const moreRef = useRef(null);

  const primaryLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Projects', id: 'projects' },
  ];

  const moreLinks = [
    { name: 'Experience', id: 'experience' },
    { name: 'Achievements & Certifications', id: 'achievements' },
    { name: 'Community Roles', id: 'community-roles' },
  ];

  const trailingLinks = [
    { name: 'Profiles', id: 'profiles' },
    { name: 'Contact', id: 'contact' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => {
    setIsOpen(false);
    setIsMoreOpen(false);
  };

  const handleScroll = () => {
    const totalScroll = document.documentElement.scrollTop;
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scroll = windowHeight > 0 ? totalScroll / windowHeight : 0;
    setScrollProgress(scroll);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (moreRef.current && !moreRef.current.contains(event.target)) {
        setIsMoreOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMoreOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const observedIds = [
      ...primaryLinks.map((link) => link.id),
      ...moreLinks.map((link) => link.id),
      ...trailingLinks.map((link) => link.id),
    ];

    const observerOptions = {
      root: null,
      rootMargin: '-80px 0px -40% 0px',
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
          window.history.replaceState(null, null, `#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    observedIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    closeMenu();
  };

  const isMoreActive = moreLinks.some((link) => link.id === activeSection);

  return (
    <nav className={styles.navbar}>
      <div className={styles.progressBar} style={{ transform: `scaleX(${scrollProgress})` }} />
      <div className={styles.logo}>
        <button onClick={() => scrollToSection('home')} className={styles.logoButton}>
          Shiva Prashanth
        </button>
      </div>

      <div className={`${styles.navLinks} ${isOpen ? styles.open : ''}`}>
        {primaryLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollToSection(link.id)}
            className={`${styles.navItem} ${activeSection === link.id ? styles.active : ''}`}
          >
            {link.name}
          </button>
        ))}

        <div className={styles.dropdownWrapper} ref={moreRef}>
          <button
            type="button"
            onClick={() => setIsMoreOpen((prev) => !prev)}
            className={`${styles.navItem} ${styles.moreButton} ${isMoreActive ? styles.active : ''}`}
            aria-expanded={isMoreOpen}
            aria-haspopup="menu"
          >
            <span>More</span>
            <svg
              className={`${styles.chevron} ${isMoreOpen ? styles.chevronOpen : ''}`}
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {isMoreOpen && (
            <div className={styles.dropdownMenu} role="menu">
              {moreLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  role="menuitem"
                  onClick={() => scrollToSection(link.id)}
                  className={`${styles.dropdownItem} ${activeSection === link.id ? styles.dropdownItemActive : ''}`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {trailingLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollToSection(link.id)}
            className={`${styles.navItem} ${activeSection === link.id ? styles.active : ''}`}
          >
            {link.name}
          </button>
        ))}
      </div>

      <button className={styles.hamburger} onClick={toggleMenu} aria-label="Toggle menu" aria-expanded={isOpen}>
        <span className={styles.bar}></span>
        <span className={styles.bar}></span>
        <span className={styles.bar}></span>
      </button>
    </nav>
  );
}

export default Navbar;
