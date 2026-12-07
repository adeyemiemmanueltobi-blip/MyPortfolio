import { useState, useEffect, useRef } from 'react';
import './App.css'; // or whatever your CSS file is named
import portfolio from './assets/portfolio.jpeg'

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  size: 3 + Math.random() * 6,
  duration: 12 + Math.random() * 18,
  delay: Math.random() * 12,
}));

function Particles() {
  return (
    <div className="particles">
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}


function Loader({ onFinish }) {
  useEffect(() => {
    const t = setTimeout(onFinish, 1800);
    return () => clearTimeout(t);
  }, [onFinish]);

  return (
    <div className="loader">
      <div className="loader-logo">AE</div>
      <div className="loader-text">Adeyemi Emmanuel</div>
      <div className="loader-bar">
        <div className="loader-bar-fill" />
      </div>
    </div>
  );
}



function Nav({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#hero" className="nav-logo">
          AE<span>.</span>
        </a>
        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
          <span />
          <span />
          <span />
        </button>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={active === l.href.slice(1) ? 'active' : ''}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}


function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, className = '' }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}



function SkillBar({ name, level }) {
  const ref = useRef(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="skill-bar-item" ref={ref}>
      <div className="skill-bar-header">
        <span>{name}</span>
        <span>{level}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          className={`skill-bar-fill ${animated ? 'animated' : ''}`}
          style={{ width: animated ? `${level}%` : 0 }}
        />
      </div>
    </div>
  );
}



const skills = {
  languages: [
    { name: 'Python', level: 90 },
    { name: 'JavaScript', level: 88 },
    { name: 'HTML / CSS', level: 92 },
    { name: 'SQL', level: 80 },
  ],
  frontend: [
    { name: 'React', level: 88 },
    { name: 'React Native', level: 78 },
    { name: 'Responsive Design', level: 90 },
  ],
  backend: [
    { name: 'Flask', level: 85 },
    { name: 'Django', level: 82 },
    { name: 'REST APIs / JWT', level: 84 },
  ],
  tools: [
    { name: 'Git & GitHub', level: 90 },
    { name: 'Gunicorn / Render', level: 80 },
    { name: 'VS Code', level: 95 },
  ],
};

const projects = [
  {
    title: 'Event App Admin Dashboard',
    tags: ['React JS', 'Front-End'],
    description:
      'Built an admin web interface that lets administrators track and monitor events and their organizers from a single view. Developed a clean, responsive React front end focused on clear navigation and usability.',
    link: 'https://github.com/adeyemiemmanueltobi-blip/Admin-Page-Event-App-',
  },
  {
    title: 'Events Management System',
    tags: ['Python', 'Flask', 'Back-End'],
    description:
      'Engineered a Flask back-end that handles the registration of workers and vendors for event operations. Structured the application around server-side logic and data handling to support a multi-user event platform.',
    link: 'https://github.com/adeyemiemmanueltobi-blip/Event_Management_System',
  },
  {
    title: 'JAPA Logistics',
    tags: ['React JS', 'Front-End'],
    description:
      'Created a travel website where users can book flights, explore destinations worldwide and identify the best countries to tour. Implemented a responsive, visually engaging interface that works smoothly across devices.',
    link: 'https://github.com/adeyemiemmanueltobi-blip/JAPA-LOGISTICS',
  },
];

const strengths = [
  'Problem Solving',
  'Attention to Detail',
  'Debugging & Optimisation',
  'Clear Communication',
  'Independent & Team Work',
  'Fast Learner',
];


function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'contact'];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.3 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o && o.disconnect());
  }, [loading]);

  if (loading) {
    return <Loader onFinish={() => setLoading(false)} />;
  }

  return (
    <>
      <Particles />
      <Nav active={activeSection} />


      <section className="hero" id="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <p className="hero-title">Full Stack Developer</p>
              <h1>
                <span className="shimmer">Adeyemi Emmanuel</span>
                <br />
                Oluwatobi
              </h1>
              <p className="hero-oneliner">
                Detail-oriented developer crafting responsive, user-friendly web applications with React, Flask & Python.
              </p>
              <div className="hero-cta">
                <a href="#projects" className="btn btn-primary">
                  View Projects
                </a>
                <a href="#contact" className="btn btn-outline">
                  Get in Touch
                </a>
              </div>
            </div>
            <div className="hero-avatar-wrap">
              <div className="id-card-wrapper">
                  
                  
                <div className="lanyard">
                  <div className="lanyard-rope"></div>
                  <div className="lanyard-clip"></div>
                </div>

                <div className="id-card">
                  <div className="id-card-header">
                    <span>MY PERSONAL ID</span>
                  </div>
                  <div className="id-card-photo">
                    <img src={portfolio} alt="Adeyemi Emmanuel Oluwatobi" />
                </div>
                <div className="id-card-info">
                <h3>Adeyemi E. Oluwatobi</h3>
                <p>Full Stack Developer</p>
                <span className="id-number">ID: AE-2025</span>
              </div>
            </div>
          </div>
        </div>
          </div>
        </div>
      </section>



      <section id="about">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <p className="section-label">Who I Am</p>
              <h2 className="section-title">About Me</h2>
            </div>
          </Reveal>
          <div className="about-grid">
            <Reveal>
              <div className="about-text">
                <p>
                  Detail-oriented Full Stack Developer with a Computer Science degree and hands-on experience building responsive, user-friendly web applications with React, Flask and Python.
                </p>
                <p>
                  Skilled at creating and maintaining web pages, diagnosing and fixing errors, and improving site functionality. A creative problem-solver who communicates clearly and works effectively both independently and in teams.
                </p>
                <p>
                  Eager to contribute technical skills and deliver effective web solutions that make a real difference.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="about-highlights">
                <div className="highlight-card">
                  <h4>Based in Lagos</h4>
                  <p>Maryland, Lagos, Nigeria — open to remote & hybrid opportunities.</p>
                </div>
                <div className="highlight-card">
                  <h4>Computer Science Graduate</h4>
                  <p>BSc from National Open University of Nigeria (2021–2025).</p>
                </div>
                <div className="highlight-card">
                  <h4>Continuous Learner</h4>
                  <p>Completed Web App Development with Python at Aptech (2026).</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>



      <section id="skills" style={{ background: 'var(--cream-dark)' }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <p className="section-label">What I Work With</p>
              <h2 className="section-title">Technical Skills</h2>
            </div>
          </Reveal>
          <div className="skills-grid">
            <Reveal>
              <div className="skill-category">
                <h3>Languages</h3>
                {skills.languages.map((s) => (
                  <SkillBar key={s.name} name={s.name} level={s.level} />
                ))}
              </div>
            </Reveal>
            <Reveal>
              <div className="skill-category">
                <h3>Frontend</h3>
                {skills.frontend.map((s) => (
                  <SkillBar key={s.name} name={s.name} level={s.level} />
                ))}
              </div>
            </Reveal>
            <Reveal>
              <div className="skill-category">
                <h3>Backend</h3>
                {skills.backend.map((s) => (
                  <SkillBar key={s.name} name={s.name} level={s.level} />
                ))}
              </div>
            </Reveal>
            <Reveal>
              <div className="skill-category">
                <h3>Tools & Platforms</h3>
                {skills.tools.map((s) => (
                  <SkillBar key={s.name} name={s.name} level={s.level} />
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal>
            <div className="strengths">
              {strengths.map((s) => (
                <span key={s} className="strength-tag">
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>



      <section id="experience">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <p className="section-label">My Journey</p>
              <h2 className="section-title">Education & Training</h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-date">Aug 2021 – Jun 2025</div>
                <h3 className="timeline-title">BSc Computer Science</h3>
                <p className="timeline-org">National Open University of Nigeria</p>
                <p className="timeline-desc">
                  Comprehensive foundation in computer science principles, algorithms, software engineering, and systems design.
                </p>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">Mar 2026 – Oct 2026</div>
                <h3 className="timeline-title">Web App Development with Python</h3>
                <p className="timeline-org">Aptech Computer Education</p>
                <p className="timeline-desc">
                  Intensive hands-on program covering full-stack web development with Python, Flask/Django, modern frontend practices, and deployment workflows.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>



      <section id="projects" style={{ background: 'var(--cream-dark)' }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <p className="section-label">Selected Work</p>
              <h2 className="section-title">Projects</h2>
            </div>
          </Reveal>
          <div className="projects-grid">
            {projects.map((p) => (
              <Reveal key={p.title}>
                <article className="project-card">
                  <div className="project-tags">
                    {p.tags.map((t) => (
                      <span key={t} className="project-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    View on GitHub
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>



      <section id="contact">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <p className="section-label">Let's Connect</p>
              <h2 className="section-title">Get In Touch</h2>
            </div>
          </Reveal>
          <div className="contact-grid">
            <Reveal>
              <div className="contact-info">
                <p>
                  I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out.
                </p>
                <div className="contact-links">
                  <a href="mailto:adeyemiemmanueltobi@gmail.com" className="contact-item">
                    <div className="contact-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <div className="contact-item-text">
                      <span className="contact-item-label">Email</span>
                      <span className="contact-item-value">adeyemiemmanueltobi@gmail.com</span>
                    </div>
                  </a>
                  <a href="tel:+2347089270545" className="contact-item">
                    <div className="contact-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                      </svg>
                    </div>
                    <div className="contact-item-text">
                      <span className="contact-item-label">Phone</span>
                      <span className="contact-item-value">+234 708 927 0545</span>
                    </div>
                  </a>
                  <a
                    href="https://linkedin.com/in/adeyemiemmanueltobi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-item"
                  >
                    <div className="contact-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </div>
                    <div className="contact-item-text">
                      <span className="contact-item-label">LinkedIn</span>
                      <span className="contact-item-value">linkedin.com/in/adeyemiemmanueltobi</span>
                    </div>
                  </a>
                  <a
                    href="https://github.com/adeyemiemmanueltobi-blip"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-item"
                  >
                    <div className="contact-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
                      </svg>
                    </div>
                    <div className="contact-item-text">
                      <span className="contact-item-label">GitHub</span>
                      <span className="contact-item-value">github.com/adeyemiemmanueltobi-blip</span>
                    </div>
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal>
              <div className="contact-cta">
                <h3>Ready to build something great?</h3>
                <p>
                  Whether it’s a full-stack product, a polished frontend, or a solid backend — let’s talk.
                </p>
                <a href="mailto:adeyemiemmanueltobi@gmail.com" className="btn">
                  Send an Email
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <p>
            © {new Date().getFullYear()} Adeyemi Emmanuel Oluwatobi · Built with React ·{' '}
            <a href="https://github.com/adeyemiemmanueltobi-blip" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;