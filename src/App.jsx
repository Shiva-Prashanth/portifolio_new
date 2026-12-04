import React from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import Skills from './pages/Skills.jsx';
import Experience from './pages/Experience.jsx';
import Achievements from './pages/Achievements.jsx';
import CommunityRoles from './pages/CommunityRoles.jsx';
import Profiles from './pages/Profiles.jsx';
import Contact from './pages/Contact.jsx';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Home />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Achievements />
        <CommunityRoles />
        <Profiles />
        <Contact />
      </main>
    </MotionConfig>
  );
}

export default App;
