import { useEffect, useState } from 'react';
import photo from './assets/photo.jpg';
import Projects from './components/Projects.jsx';
import './App.css';

function readTheme() {
  try { return localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light'; }
  catch { return 'light'; }
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Storage may be unavailable. */ }
  }, [theme]);

  return (
    <div id="top">
      <header className="navbar container">
        <a className="logo" href="#top">Sai.</a>
        <button className="menu-toggle" type="button" aria-controls="site-nav"
          aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <button className="theme-toggle" type="button" aria-pressed={theme === 'dark'}
          onClick={() => setTheme(current => current === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </header>

      <main>
        <section className="intro container" aria-labelledby="intro-title">
          <img src={photo} alt="Photo of Sai" className="photo" />
          <div>
            <p className="eyebrow">Student · Builder · Learner</p>
            <h1 id="intro-title">Hi, I'm Sai.</h1>
            <p>I'm a first-year Civil Engineering student at COEP Tech, interested in software development and backend engineering.</p>
            <a className="button" href="#projects">Explore my work</a>
          </div>
        </section>

        <section id="about" className="section container" aria-labelledby="about-title">
          <h2 id="about-title">About me</h2>
          <p>I enjoy building websites, learning backend development, and solving programming problems. Outside of coding, I enjoy playing basketball.</p>
          <h3>Things I know</h3>
          <ul className="skills" aria-label="Skills"><li>HTML</li><li>CSS</li><li>Git</li><li>JavaScript</li></ul>
        </section>

        <section id="projects" className="section container" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>
          <div className="project-list">
            <Projects image={photo} title="This portfolio"
              description="A responsive personal website built in HTML, CSS, and JavaScript, then rebuilt with React."
              href="#top" />
          </div>
        </section>

        <section id="contact" className="section contact container" aria-labelledby="contact-title">
          <h2 id="contact-title">Get in touch</h2>
          <p>Open to conversations about coding, projects, and new ideas.</p>
          <a className="button" href="mailto:saiapatil9@gmail.com">Email me</a>
          <p className="email-fallback">Or write to <a href="mailto:saiapatil9@gmail.com">saiapatil9@gmail.com</a></p>
        </section>
      </main>
      <footer className="footer container"><p>&copy; 2026 Sai Anil Patil</p></footer>
    </div>
  );
}

export default App;
