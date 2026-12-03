import React from 'react';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Skills from './pages/Skills.jsx';
import Projects from './pages/Projects.jsx';
import Experience from './pages/Experience.jsx';
import Achievements from './pages/Achievements.jsx';
import CommunityRoles from './pages/CommunityRoles.jsx';
import Profiles from './pages/Profiles.jsx';
import Contact from './pages/Contact.jsx';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <CommunityRoles />
        <Profiles />
        <Contact />
      </main>
    </>
  );
}

export default App;
