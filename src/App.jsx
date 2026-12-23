
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import heroImage from './assets/hero.png';
import './App.css';

const services = [
  {
    icon: '⌘',
    title: 'Web Development',
    description:
      'Building responsive, modern websites with clean design and smooth user experiences.',
  },
  {
    icon: '▣',
    title: 'Mobile App Development',
    description:
      'Creating intuitive mobile applications with practical features and beautiful interfaces.',
  },
  {
    icon: '✳',
    title: 'UI / UX Design',
    description:
      'Designing user-friendly digital experiences that combine creativity and functionality.',
  },
];

const projects = [
  {
    number: '01',
    title: 'Personal Portfolio',
    category: 'WEB DEVELOPMENT',
    visual: 'portfolio',
    description: 'A modern portfolio showcasing my work and skills.',
        technologies: ['React', 'Vite', 'CSS'],
    github: 'https://github.com/',
    demo: '#',
  },
  {
    number: '02',
    title: 'Learning Assistant',
    category: 'AI APPLICATION',
    visual: 'learning',
    description: 'An AI-powered personalized learning concept.',
    technologies: ['React', 'JavaScript', 'AI'],
github: 'https://github.com/',
demo: '#',
  },
  {
    number: '03',
    title: 'Mobile Application',
    category: 'APP DEVELOPMENT',
    visual: 'mobile',
    description: 'A responsive mobile application experience.',
    technologies: ['Flutter', 'Dart', 'Firebase'],
github: 'https://github.com/',
demo: '#',
  },
];

const stats = [
  { number: '08+', label: 'Technologies Learned' },
  { number: '03+', label: 'Projects Created' },
  { number: '02', label: 'Development Fields' },
  { number: '100%', label: 'Passion for Learning' },
];

const reveal = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: 'easeOut' },
  },
};

function Reveal({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </motion.div>
  );
}

function ProfessionalEffects() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

      setScrollProgress(progress);
    };

    const handleMouseMove = (event) => {
      setCursor({
        x: event.clientX,
        y: event.clientY,
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      <div
        className="cursor-glow"
        style={{
          left: cursor.x,
          top: cursor.y,
        }}
      />
    </>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
  <main>
    <ProfessionalEffects />
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          Dhee<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#about" onClick={closeMenu}>About Me</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a href="#contact" className="talk-button">
          LET'S TALK <span>↗</span>
        </a>
      </header>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-background">
          <img src={heroImage} alt="Developer profile" />
        </div>

        <div className="hero-overlay" />

        <Reveal className="hero-content">
          <p className="eyebrow">HELLO, MY NAME IS</p>

          <h1>
            DHEEKSHA
            <br />
            <span>Developer</span>
          </h1>

          <p className="hero-role">
            I'M A WEB & MOBILE APPLICATION DEVELOPER
          </p>

          <p className="hero-description">
            I create modern websites and mobile applications
            with creative design, clean code, and meaningful
            digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="orange-button">
              EXPLORE MY WORK <span>↗</span>
            </a>

            <a href="#about" className="outline-button">
              MORE ABOUT ME
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/" target="_blank" rel="noreferrer">GH</a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">in</a>
            <a href="#contact">✉</a>
          </div>
        </Reveal>

        <div className="hero-scroll">
          <span />
          SCROLL TO EXPLORE
        </div>

        <div className="hero-index">01 / 04</div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section services">
        <Reveal className="section-heading">
          <p className="section-number">01.</p>

          <div className="heading-wrap">
            <h2 className="outline-heading">Services</h2>
            <h2 className="main-heading">Services</h2>
          </div>

          <a href="#projects" className="dark-button">
            VIEW MY PROJECTS ↗
          </a>
        </Reveal>

        <div className="service-grid">
          {services.map((service, index) => (
            <Reveal key={service.title}>
              <motion.article
                className={`service-card ${index === 0 ? 'featured' : ''}`}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="service-icon">{service.icon}</div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a href="#contact" className="card-arrow">
                  LET'S DISCUSS <span>↗</span>
                </a>
              </motion.article>
            </Reveal>
          ))}
        </div>

        {/* STATISTICS */}
        <Reveal className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <span className="stat-icon">✦</span>
              <h3>{stat.number}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      
{/* ABOUT */}
<section id="about" className="section about">
  <Reveal className="section-heading">
    <p className="section-number">02.</p>

    <div className="heading-wrap">
      <h2 className="outline-heading">About</h2>
      <h2 className="main-heading">About Me</h2>
    </div>
  </Reveal>

  <div className="about-layout">
    <Reveal className="about-image-wrap">
      <div className="about-image">
        <img src={heroImage} alt="Dheeksha profile" />
      </div>
      <div className="image-label">
        <span className="orange-dot" />
        WEB & MOBILE DEVELOPER
      </div>
    </Reveal>

    <Reveal className="about-content">
      <p className="eyebrow">A LITTLE ABOUT MYSELF</p>

      <h2>
        Curious mind.
        <br />
        <span>Creative developer.</span>
      </h2>

      <p>
        I'm a passionate web and mobile application developer
        interested in creating meaningful digital experiences.
        I enjoy learning new technologies, solving problems,
        designing interfaces, and turning concepts into
        functional applications.
      </p>

      <p>
        My goal is to build digital products that combine
        creativity, technology, and simplicity while
        continuously improving my development skills.
      </p>

      <div className="about-skills">
        <h3>MY INTERESTS & SKILLS</h3>

        <div className="about-skill-tags">
          <span>HTML & CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Flutter</span>
          <span>UI/UX Design</span>
          <span>Responsive Design</span>
        </div>
      </div>

      <a href="#contact" className="orange-button">
        GET IN TOUCH <span>↗</span>
      </a>
    </Reveal>
  </div>
</section>


      {/* PROJECTS */}
      <section id="projects" className="section projects">
        <Reveal className="section-heading">
          <p className="section-number">03.</p>

          <div className="heading-wrap">
            <h2 className="outline-heading">Projects</h2>
            <h2 className="main-heading">My Projects</h2>
          </div>

          <a href="#contact" className="dark-button">
            START A PROJECT ↗
          </a>
        </Reveal>

        <div className="project-grid">
          {projects.map((project) => (
            <Reveal key={project.number}>
              <motion.article
                className="project-card"
                whileHover={{ y: -7 }}
                transition={{ duration: 0.3 }}
              >
                <div className={`project-visual ${project.visual}`}>
                  <span className="project-visual-label">
                    PROJECT / {project.number}
                  </span>

                  <div className="project-symbol">
                    {project.visual === 'portfolio' && '</>'}
                    {project.visual === 'learning' && 'AI'}
                    {project.visual === 'mobile' && '▯'}
                  </div>

                  <span className="project-open">↗</span>
                </div>

                <div className="project-info">
  <p>{project.category}</p>
  <h3>{project.title}</h3>
  <span>{project.description}</span>

  <div className="project-technologies">
    {project.technologies.map((tech) => (
      <span key={tech}>{tech}</span>
    ))}
  </div>

  <div className="project-actions">
    <a
      href={project.github}
      target="_blank"
      rel="noreferrer"
      className="project-link"
    >
      GitHub ↗
    </a>

        <a
      href={project.demo}
      target="_blank"
      rel="noreferrer"
      className="project-link"
    >
      Live Demo ↗
    </a>
  </div>
</div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </section>


{/* CONTACT */}
<section id="contact" className="section contact">
  <Reveal className="contact-inner">
    <p className="section-number">04.</p>

    <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

    <h2>
      Let's create
      <br />
      <span>something great.</span>
    </h2>

    <p className="contact-description">
      I'm always excited to explore new ideas, collaborate,
      and build meaningful digital experiences.
      Let's connect and create something amazing together.
    </p>

    <a
      href="mailto:yourmail@example.com?subject=Project%20Enquiry"
      className="orange-button"
    >
      LET'S TALK <span>↗</span>
    </a>

    <div className="contact-socials">
      <a href="https://github.com/" target="_blank" rel="noreferrer">
        GitHub ↗
      </a>

      <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
        LinkedIn ↗
      </a>

      <a href="mailto:yourmail@example.com">
        Email ↗
      </a>
    </div>
  </Reveal>
</section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          Dhee<span>.</span>
        </a>

        <p>Designed with creativity. Built with code.</p>

        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>

        <span className="copyright">
          © {new Date().getFullYear()} DHEEKSHA
        </span>
      </footer>
    </main>
  );
}

export default App;
