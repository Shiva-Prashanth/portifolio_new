import React from 'react';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import Profiles from './pages/Profiles.jsx';
import Contact from './pages/Contact.jsx';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Projects />
        <Profiles />
        <Contact />
      </main>
    </>
  );
}

export default App;
