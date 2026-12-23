import { useEffect, useState } from 'react';
import trackerCover from './assets/tracker-cover.svg';
import foodCover from './assets/food-cover.svg';
import resumeUrl from './assets/Venkata_Manisha_ATS_Resume.pdf';
import profilePhoto from './assets/manee.jpeg';

const skills = [
  { name: 'Java', category: 'Programming', icon: '☕' },
  { name: 'JavaScript', category: 'Programming', icon: '🟨' },
  { name: 'C', category: 'Programming', icon: 'C' },
  { name: 'HTML5', category: 'Frontend', icon: '🌐' },
  { name: 'CSS3', category: 'Frontend', icon: '🎨' },
  { name: 'React JS', category: 'Frontend', icon: '⚛️' },
  { name: 'Spring Boot', category: 'Backend', icon: '🌱' },
  { name: 'REST APIs', category: 'Backend', icon: '↔' },
  { name: 'JDBC', category: 'Backend', icon: '↔' },
  { name: 'MySQL', category: 'Database', icon: '🗄️' },
  { name: 'Git', category: 'Tools', icon: '🔧' },
  { name: 'GitHub', category: 'Tools', icon: '⌘' },
  { name: 'VS Code', category: 'Tools', icon: '⌘' },
  { name: 'Eclipse IDE', category: 'Tools', icon: '⌘' },
  { name: 'STS', category: 'Tools', icon: '⌘' },
  { name: 'IntelliJ IDEA', category: 'Tools', icon: '⌘' },
  { name: 'OOP', category: 'Core concepts', icon: '◇' },
  { name: 'Collections', category: 'Core concepts', icon: '◇' },
  { name: 'Java 8', category: 'Core concepts', icon: '◇' },
  { name: 'SQL', category: 'Core concepts', icon: '▤' },
];

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Education', 'education'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Contact', 'contact'],
];

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('manisha-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [active, setActive] = useState('home');
  const [typed, setTyped] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const title = 'Java Full Stack Developer';

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('manisha-theme', theme);
    } catch {
      // The theme remains usable when storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTyped(title.slice(0, index));
      if (index >= title.length) window.clearInterval(timer);
    }, 70);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.15, 0.4] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          Tenkam <span>Venkata </span><span>Manisha.</span>
        </a>
        <nav
          aria-label="Main navigation"
          className={menuOpen ? 'main-nav is-open' : 'main-nav'}
          id="main-navigation"
        >
          {navItems.map(([label, id]) => (
            <a
              aria-current={active === id ? 'location' : undefined}
              className={active === id ? 'active' : ''}
              href={`#${id}`}
              key={id}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="theme-toggle"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            type="button"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button
            aria-controls="main-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={menuOpen ? 'menu-toggle is-open' : 'menu-toggle'}
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="hello-chip"><span className="pulse-dot" /> Hello, welcome to my portfolio</p>
            <h1 id="hero-title">
              I&apos;m <span>Tenkam Venkata<br className="desktop-break" /> Manisha.</span>
            </h1>
            <h2 className="typing-line">{typed}<i aria-hidden="true">|</i></h2>
            <p className="hero-description">
              Java Full Stack Developer with a B.Tech in Computer Science Engineering
              from Audisankara Institute of Technology.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#contact">Contact Me <span>↗</span></a>
              <a className="button secondary" href="#skills">View Skills</a>
              <a className="button secondary" href={resumeUrl} download="Venkata_Manisha_Resume.pdf">Download Resume ↓</a>
            </div>
            <div className="social-links">
              <a href="mailto:venkatamanisha2005@gmail.com">Email <span>↗</span></a>
              <a href="tel:+916281637973">Phone <span>↗</span></a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-ring">
              <img alt="Tenkam Venkata Manisha" className="portrait-image" src={profilePhoto} />
            </div>
          </div>
          <a aria-label="Scroll to about section" className="scroll-cue" href="#about">
            <span /> Scroll to explore
          </a>
        </section>

        <section aria-labelledby="about-title" className="section-wrap section-block" id="about">
          <div className="section-heading reveal">
            <div className="eyebrow">01 / About</div>
            <h2 id="about-title">About <span>Me</span></h2>
            <p>Java Full Stack Developer</p>
          </div>
          <div className="about-grid">
            <article className="glass about-copy reveal">
              <div className="mini-icon">✦</div>
              <h3>Building a foundation.<br /><span>Growing with every challenge.</span></h3>
              <p>
                I am a Java Full Stack Developer with a B.Tech in Computer Science
                Engineering from Audisankara Institute of Technology. My toolkit
                includes Java, Spring Boot, React JS, REST APIs, JDBC, and MySQL.
              </p>
            </article>
            <div className="about-side">
              <article className="glass info-card reveal">
                <div className="info-icon">🎓</div>
                <div><small>DEGREE</small><strong>B.Tech · Computer Science Engineering</strong></div>
              </article>
              <article className="glass info-card reveal">
                <div className="info-icon">🏫</div>
                <div><small>COLLEGE</small><strong>Audisankara Institute of Technology</strong></div>
              </article>
              <article className="glass info-card reveal">
                <div className="info-icon">📍</div>
                <div><small>LOCATION</small><strong>Gudur, Nellore District, Andhra Pradesh</strong></div>
              </article>
            </div>
          </div>
        </section>

        <section aria-labelledby="education-title" className="section-wrap section-block education-block" id="education">
          <div className="section-heading reveal">
            <div className="eyebrow">02 / Education</div>
            <h2 id="education-title">Education <span>Journey</span></h2>
            <p>Academic foundation in Computer Science Engineering.</p>
          </div>
          <div className="timeline">
            {[
              ['B.Tech in Computer Science Engineering', 'Audisankara Institute of Technology', 'Andhra Pradesh', '2026', '8.8 CGPA', 'BACHELOR OF TECHNOLOGY'],
              ['Intermediate (MPC)', 'Kasturiba Gandhi Balika Vidyalam', 'Musunur, Andhra Pradesh', '2022', '683 / 1000 · 68.3%', 'INTERMEDIATE'],
              ['SSC (Class 10)', 'Kasturiba Gandhi Balika Vidyalam', 'Mogalluru, Andhra Pradesh', '2020', '516 / 600 · 86%', 'SECONDARY EDUCATION'],
            ].map(([degree, institution, location, year, score, label]) => (
              <article className="timeline-item reveal" key={degree}>
                <div aria-hidden="true" className="timeline-dot" />
                <div className="glass education-card">
                  <div className="edu-content">
                    <div className="edu-label">{label} · {year}</div>
                    <h3>{degree}</h3>
                    <p>{institution}</p>
                    <div className="edu-meta">
                      <span>{location}</span>
                      <span>{year} · {score}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="skills-title" className="section-wrap section-block" id="skills">
          <div className="section-heading reveal">
            <div className="eyebrow">03 / Skills</div>
            <h2 id="skills-title">Technical <span>Skills</span></h2>
            <p>Technologies and concepts in my Java Full Stack toolkit.</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <article className="glass skill-card reveal" key={skill.name} style={{ '--card-order': index }}>
                <div className="skill-top">
                  <div className="skill-name">
                    <span className="skill-icon">{skill.icon}</span>
                    <strong>{skill.name}</strong>
                  </div>
                  <span className="skill-percent">{skill.category}</span>
                </div>
                <div aria-hidden="true" className="skill-accent-line" />
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="projects-title" className="section-wrap section-block projects-block" id="projects">
          <div className="section-heading reveal">
            <div className="eyebrow">04 / Projects</div>
            <h2 id="projects-title">My <span>Projects</span></h2>
            <p>A space for the work I create along my development journey.</p>
          </div>
          <div className="project-grid">
            {[
              {
                title: 'Job Application Tracker',
                cover: trackerCover,
                label: 'JAVA FULL STACK',
                description: 'A dashboard for recording applications, tracking interview status, filtering records and browsing an external job feed.',
                stack: ['Java', 'Spring Boot', 'React', 'MySQL'],
                repo: 'https://github.com/venkatamanisha2005-png/job-application-tracker',
              },
              {
                title: 'Food Hub',
                cover: foodCover,
                label: 'REACT FRONTEND',
                description: 'A responsive food browsing interface with menu categories, cart, offers and order screens.',
                stack: ['React', 'Redux Toolkit', 'React Router', 'Vite'],
                repo: 'https://github.com/venkatamanisha2005-png/FoodProject',
                live: 'https://food-project-five-navy.vercel.app/',
              },
            ].map((project) => (
              <article className="project-card reveal" key={project.title}>
                <div className="project-cover"><img src={project.cover} alt="" loading="lazy" /></div>
                <div className="project-content">
                  <div className="project-kicker">{project.label}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.stack.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                  <div className="project-links">
                    <a className="button secondary" href={project.repo} target="_blank" rel="noreferrer">GitHub ↗</a>
                    {project.live && <a className="button primary" href={project.live} target="_blank" rel="noreferrer">Live Demo ↗</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="contact-title" className="section-wrap section-block contact-block" id="contact">
          <div className="section-heading reveal">
            <div className="eyebrow">05 / Contact</div>
            <h2 id="contact-title">Get in <span>Touch</span></h2>
            <p>Feel free to reach out by email or phone.</p>
          </div>
          <div className="contact-card reveal">
            <div className="contact-copy">
              <div className="contact-orb">✉</div>
              <div><h3>Let&apos;s connect</h3><p>I&apos;d be happy to hear from you.</p></div>
            </div>
            <div className="contact-methods">
              <a href="mailto:venkatamanisha2005@gmail.com">
                <span aria-hidden="true" className="contact-icon">✉</span>
                <small>EMAIL</small>
                <strong>venkatamanisha2005@gmail.com</strong>
                <span aria-hidden="true" className="contact-arrow">↗</span>
              </a>
              <a href="tel:+916281637973">
                <span aria-hidden="true" className="contact-icon">☎</span>
                <small>PHONE</small>
                <strong>+91 62816 37973</strong>
                <span aria-hidden="true" className="contact-arrow">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">Tenkam Venkata <span>Manisha</span></a>
        <p>Java Full Stack Developer</p>
        <div aria-label="Contact links" className="footer-contact-links">
          <a aria-label="Email Tenkam Venkata Manisha" href="mailto:venkatamanisha2005@gmail.com">
            <span aria-hidden="true">✉</span>
          </a>
          <a aria-label="Call Tenkam Venkata Manisha" href="tel:+916281637973">
            <span aria-hidden="true">☎</span>
          </a>
        </div>
        <div aria-hidden="true" className="footer-divider" />
        <span>© 2026 Tenkam Venkata Manisha. All rights reserved.</span>
      </footer>
      <a aria-label="Back to top" className="back-to-top" href="#home">↑</a>
    </div>
  );
}

export default App;
