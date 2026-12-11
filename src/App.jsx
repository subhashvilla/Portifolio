import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  Code2,
  Copy,
  ExternalLink,
  Menu,
  Send,
  X,
} from 'lucide-react';
import { projects } from './data/portfolio.js';

const socialLinks = [
  { label: 'GitHub', mark: 'GH', href: 'https://github.com/subhashvilla', Icon: Code2 },
  { label: 'LinkedIn', mark: 'in', href: 'https://www.linkedin.com/in/subhash-villa-33bbb224b/', Icon: Code2 },
  { label: 'LeetCode', mark: 'LC', href: 'https://leetcode.com/u/subhash1644villa/', Icon: Code2 },
  { label: 'HackerRank', mark: 'HR', href: 'https://www.hackerrank.com/profile/21A31A4262', Icon: Code2 },
];

const highlights = [
  {
    number: '01',
    title: 'The foundation',
    heading: 'B.Tech · CSE (AI & ML)',
    detail: 'Pragati Engineering College',
    note: 'CGPA 8.00 · First Class with Distinction',
    className: 'highlight--education',
    Icon: Code2,
  },
  {
    number: '02',
    title: 'Selected talent',
    heading: 'Amazon ML Summer School',
    detail: 'Selected among the top 3,000 students nationwide',
    note: 'Hands-on AI & NLP training',
    className: 'highlight--amazon',
    Icon: Award,
  },
  {
    number: '03',
    title: 'Cloud certified',
    heading: 'AWS Cloud Practitioner',
    detail: 'Amazon Web Services',
    note: 'Certification valid 2024–2027',
    className: 'highlight--aws',
    Icon: ArrowUpRight,
  },
  {
    number: '04',
    title: 'Community builder',
    heading: 'Central Coordinator',
    detail: 'TalentExpo 2023',
    note: '300+ participants · 800+ attendees',
    className: 'highlight--leadership',
    Icon: ArrowDownRight,
  },
];

const experience = [
  {
    date: 'FEB–DEC 2026',
    title: 'Programmer Analyst',
    organization: 'Cognizant',
    description:
      'Tested healthcare claims ingestion across Snowflake, Kafka, APIs, and downstream applications. Managed test cases and defects with Jira and Zephyr.',
    tags: ['Snowflake', 'Kafka', 'APIs', 'Jira', 'Zephyr'],
  },
  {
    date: 'OCT 2025–JAN 2026',
    title: 'Programmer Analyst Trainee',
    organization: 'Cognizant',
    description:
      'Automated end-to-end regression with TestComplete and validated incentive calculations, integrations, and reporting across SAP HANA.',
    tags: ['TestComplete', 'SAP HANA', 'Regression Testing'],
  },
  {
    date: 'COLLEGE INTERNSHIP',
    title: 'Python & Web Development Intern',
    organization: 'Hyper Verge Academy',
    description:
      'Built Django backend APIs, integrated SQL data workflows, and collaborated in Agile sprints on a visitor pass system.',
    tags: ['Django', 'REST APIs', 'SQL', 'Agile'],
  },
];

const certifications = [
  ['AWS', 'AWS Certified Cloud Practitioner', '2024 — 2027'],
  ['AI', 'Salesforce AI Associate', 'Salesforce'],
  ['NPTEL', 'Python & DBMS', 'NPTEL'],
  ['UDEMY', 'Python & JavaScript', 'Udemy'],
];

const skills = [
  { title: 'Languages', items: ['Python', 'JavaScript', 'SQL'], number: '01' },
  { title: 'Frontend & backend', items: ['React.js', 'Django', 'HTML5', 'CSS3'], number: '02' },
  { title: 'ML & data', items: ['Scikit-learn', 'Pandas', 'NumPy', 'NLP'], number: '03' },
  { title: 'Cloud & tools', items: ['AWS', 'Git', 'MySQL', 'MongoDB'], number: '04' },
];

function SocialLink({ label, href, Icon, mark, compact = false }) {
  return (
    <a
      className={compact ? 'social-link social-link--compact' : 'social-link'}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      {mark ? <span className="social-link__mark" aria-hidden="true">{mark}</span> : <Icon aria-hidden="true" size={compact ? 17 : 18} strokeWidth={1.7} />}
      {!compact && <span>{label}</span>}
      {compact && <span className="sr-only">{label}</span>}
    </a>
  );
}

function App() {
  const [filter, setFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [toast, setToast] = useState('');
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    const revealItems = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!activeProject) return undefined;
    previousFocusRef.current = document.activeElement;
    document.body.classList.add('modal-open');
    closeButtonRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
      if (event.key === 'Tab') {
        const dialog = document.querySelector('.project-dialog');
        const focusable = dialog?.querySelectorAll('a[href], button:not([disabled])');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [activeProject]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(''), 2800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const visibleProjects =
    filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('subhash1644villa@gmail.com');
      setToast('Email copied to clipboard');
    } catch {
      setToast('Please email subhash1644villa@gmail.com');
    }
  }

  function submitContact(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry — ${formData.get('name')}`);
    const body = encodeURIComponent(
      `${formData.get('message')}\n\nFrom: ${formData.get('name')} (${formData.get('email')})`,
    );
    window.location.href = `mailto:subhash1644villa@gmail.com?subject=${subject}&body=${body}`;
    setToast('Opening your email app…');
  }

  function closeMobileNav() {
    setMobileOpen(false);
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Subhash Villa, home" onClick={closeMobileNav}>
          <span className="brand__monogram">SV</span>
          <span className="brand__name">Subhash Villa</span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav
          className={`primary-nav${mobileOpen ? ' primary-nav--open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <a href="#work" onClick={closeMobileNav}>Work</a>
          <a href="#experience" onClick={closeMobileNav}>Experience</a>
          <a href="#skills" onClick={closeMobileNav}>Skills</a>
          <a href="#about" onClick={closeMobileNav}>About</a>
          <a className="nav-contact" href="#contact" onClick={closeMobileNav}>
            Get in touch <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero__copy">
            <p className="eyebrow"><span className="status-dot" /> Open to test automation roles</p>
            <h1>Hi, I’m<br /><span>Subhash Villa.</span></h1>
            <p className="hero__position">Programmer Analyst <span className="hero__amp">·</span> Quality Engineering</p>
            <p className="hero__description">
              I test the systems that move data. My work spans healthcare claims, API validation,
              and regression automation, with a background in web development and applied machine learning.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#work">
                View selected work <ArrowDownRight size={17} aria-hidden="true" />
              </a>
              <a className="button button--outline" href="/resume.pdf" target="_blank" rel="noreferrer">
                Download résumé <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="hero__socials" aria-label="Social and coding profiles">
              {socialLinks.map(({ label, href }) => (
                <a className="hero-social-link" href={href} target="_blank" rel="noreferrer" key={label}>
                  {label} <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="hero__visual" aria-label="Profile portrait and credentials">
            <div className="portrait-card">
              <div className="portrait-card__topline">
                <span>ENGINEER · BUILDER</span><span>INDIA / ENGINEERING</span>
              </div>
              <div className="portrait-art">
                <div className="portrait-art__sun" />
                <div className="portrait-art__ring portrait-art__ring--one" />
                <div className="portrait-art__ring portrait-art__ring--two" />
                {!portraitFailed ? (
                  <img
                    className="portrait-art__image"
                    src="/profile.png"
                    alt="Portrait of Subhash Villa"
                    onError={() => setPortraitFailed(true)}
                  />
                ) : (
                  <div className="portrait-art__fallback" role="img" aria-label="Subhash Villa monogram portrait">
                    <span>SV</span>
                  </div>
                )}
                <span className="portrait-art__index">FIG. 01</span>
              </div>
              <div className="portrait-card__caption">
                <span>Curious by nature.<br /><strong>Engineer by choice.</strong></span>
                <span className="portrait-card__signature">SV<span>↗</span></span>
              </div>
            </div>
            <div className="credential credential--aws">
              <span className="credential__icon"><Award size={17} /></span>
              <span><strong>AWS Certified</strong><small>Cloud Practitioner</small></span>
            </div>
            <div className="credential credential--ml">
              <span className="credential__spark">✳</span>
              <span><strong>Amazon ML</strong><small>Summer School</small></span>
            </div>
            <span className="hero__side-note">MAKING IDEAS<br />INTO INTERFACES</span>
          </div>
          <a className="hero__scroll" href="#highlights"><span>Scroll to explore</span><ChevronDown size={16} /></a>
        </section>

        <section className="highlights section-wrap" id="highlights" aria-label="At a glance">
          <div className="section-heading section-heading--compact" data-reveal>
            <div><p className="eyebrow">A FEW THINGS THAT SHAPE MY WORK</p><h2>Grounded in <em>curiosity.</em></h2></div>
            <span className="section-heading__count">01 — 04</span>
          </div>
          <div className="highlights-grid">
            {highlights.map(({ number, title, heading, detail, note, className, Icon }, index) => (
              <article className={`highlight-card ${className}`} data-reveal style={{ '--delay': `${index * 70}ms` }} key={number}>
                <div className="highlight-card__top"><span>{number} / {title}</span><Icon size={18} strokeWidth={1.6} aria-hidden="true" /></div>
                <div className="highlight-card__body"><h3>{heading}</h3><p>{detail}</p></div>
                <p className="highlight-card__note">{note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading" data-reveal>
            <div><p className="eyebrow">SELECTED WORK · 2022—25</p><h2>Projects with a <em>purpose.</em></h2></div>
            <p className="section-heading__aside">A mix of machine learning explorations and full-stack applications, built to solve real problems.</p>
          </div>
          <div className="project-toolbar" data-reveal>
            <span className="mono-label">PROJECT INDEX <span>({String(visibleProjects.length).padStart(2, '0')})</span></span>
            <div className="filter-list" role="group" aria-label="Filter projects">
              {['All', 'AI / ML', 'Full-Stack Web'].map((option) => (
                <button
                  type="button"
                  className={filter === option ? 'filter-chip is-active' : 'filter-chip'}
                  aria-pressed={filter === option}
                  key={option}
                  onClick={() => setFilter(option)}
                >{option}</button>
              ))}
            </div>
          </div>
          <div className="projects-grid">
            {visibleProjects.map((project, index) => (
              <button
                type="button"
                className={`project-card project-card--${project.visual}`}
                data-reveal
                style={{ '--delay': `${index * 90}ms` }}
                key={project.id}
                onClick={() => setActiveProject(project)}
                aria-label={`Open case study: ${project.title}`}
              >
                <div className="project-card__visual" aria-hidden="true">
                  <div className={`project-art project-art--${project.visual}`}>
                    {project.visual === 'visitor' && <><div className="visitor-art__sidebar" /><div className="visitor-art__panel"><span /><span /><span /><i /></div><div className="visitor-art__badge">VISITOR<br />PASS</div></>}
                    {project.visual === 'food' && <><div className="food-art__phone"><span className="food-art__header" /><span className="food-art__dish food-art__dish--one" /><span className="food-art__dish food-art__dish--two" /><span className="food-art__cart">2</span></div><div className="food-art__scribble">fresh<br /><em>& tasty</em></div></>}
                    {project.visual === 'housing' && <><div className="housing-art__chart"><i /><i /><i /><i /><i /><i /><i /><i /></div><span className="housing-art__label">PREDICT / REFINE</span><strong className="housing-art__metric">80<small>%</small></strong></>}
                  </div>
                  <span className="project-card__open"><ArrowUpRight size={18} /></span>
                </div>
                <div className="project-card__content">
                  <div className="project-card__meta"><span>{project.category}</span><span>{project.year}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.shortDescription}</p>
                  <div className="tag-row">{project.stack.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </button>
            ))}
          </div>
          <p className="work-note" data-reveal>Each project starts with a question. Tap a card to explore the thinking behind it.</p>
        </section>

        <section className="experience-section section-wrap" id="experience">
          <div className="experience-layout">
            <div className="experience-intro" data-reveal>
              <p className="eyebrow">CAREER</p>
              <h2>Experience</h2>
              <p>From building web applications to testing complex data flows.</p>
            </div>
            <div className="experience-timeline">
              {experience.map((item, index) => (
                <article
                  className="experience-item"
                  data-reveal
                  style={{ '--delay': `${index * 80}ms` }}
                  key={`${item.organization}-${item.title}`}
                >
                  <div className="experience-item__date"><span className="timeline-dot" />{item.date}</div>
                  <div className="experience-item__main">
                    <h3>{item.title}</h3>
                    <p className="experience-item__org">{item.organization}</p>
                    <p className="experience-item__description">{item.description}</p>
                    <div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="certifications" data-reveal>
            <div className="certifications__heading"><p className="mono-label">CERTIFICATIONS & LEARNING</p><span>04 CREDENTIALS</span></div>
            <div className="certifications__grid">
              {certifications.map(([mark, title, issuer]) => (
                <article className="certification-item" key={title}>
                  <span className="certification-item__mark">{mark}</span>
                  <span className="certification-item__title">{title}<small>{issuer}</small></span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills-section section-wrap" id="skills">
          <div className="section-heading" data-reveal>
            <div><p className="eyebrow">TOOLS OF THE TRADE</p><h2>My technical <em>landscape.</em></h2></div>
            <p className="section-heading__aside">A practical toolkit, always evolving with the questions I’m working on.</p>
          </div>
          <div className="skills-grid">
            {skills.map((group, index) => (
              <article className="skill-card" data-reveal style={{ '--delay': `${index * 60}ms` }} key={group.title}>
                <span className="skill-card__number">{group.number}</span>
                <h3>{group.title}</h3>
                <ul>{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                <Code2 size={18} className="skill-card__icon" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="about-band section-wrap" id="about">
          <div className="about-band__label" data-reveal><span className="eyebrow">A LITTLE ABOUT ME</span><span className="about-band__mark">SV.</span></div>
          <div className="about-band__content" data-reveal>
            <h2>Good technology feels <em>effortless.</em></h2>
            <p>
              I’m a Computer Science student specializing in AI & ML, equally at home exploring
              a model’s behavior or bringing a polished interface to life. I care about clear
              thinking, useful details, and building things that make someone’s day a little easier.
            </p>
            <a href="#contact" className="text-link">Let’s make something meaningful <ArrowRight size={16} /></a>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-topline"><span>HAVE A PROJECT IN MIND?</span><span>LET’S TALK ↘</span></div>
          <div className="contact-layout">
            <div className="contact-copy" data-reveal>
              <p className="eyebrow">OPEN FOR OPPORTUNITIES</p>
              <h2>Let’s build<br /><em>what’s next.</em></h2>
              <p className="contact-copy__text">Have an interesting challenge, a role, or just want to say hello? My inbox is open.</p>
              <a className="contact-email" href="mailto:subhash1644villa@gmail.com">subhash1644villa@gmail.com <ArrowUpRight size={18} /></a>
              <button className="copy-button" type="button" onClick={copyEmail}><Copy size={15} /> Copy email</button>
            </div>
            <form className="contact-form" onSubmit={submitContact} data-reveal>
              <p className="mono-label">SEND A NOTE <span>— I’LL GET BACK TO YOU</span></p>
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="How should I address you?" required />
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              <label htmlFor="contact-message">A little about it</label>
              <textarea id="contact-message" name="message" rows="3" placeholder="Tell me what’s on your mind…" required />
              <button className="button button--light" type="submit">Compose email <Send size={16} /></button>
            </form>
          </div>
          <footer className="site-footer">
            <a className="brand brand--footer" href="#home"><span className="brand__monogram">SV</span><span className="brand__name">Subhash Villa</span></a>
            <span className="site-footer__copyright">© {new Date().getFullYear()} · Made with intention.</span>
            <div className="site-footer__socials">{socialLinks.map((link) => <SocialLink key={link.label} {...link} compact />)}</div>
            <a className="back-top" href="#home">Back to top <ArrowUpRight size={14} /></a>
          </footer>
        </section>
      </main>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveProject(null);
          }}
        >
          <section
            className="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            aria-describedby="project-dialog-description"
            tabIndex="-1"
          >
            <button className="dialog-close" type="button" ref={closeButtonRef} onClick={() => setActiveProject(null)} aria-label="Close project details">
              <X size={20} />
            </button>
            <div className={`dialog-art dialog-art--${activeProject.visual}`} aria-hidden="true">
              <span className="dialog-art__eyebrow">CASE STUDY / {activeProject.year}</span>
              <span className="dialog-art__index">{activeProject.id.toUpperCase()}</span>
            </div>
            <div className="dialog-content">
              <p className="eyebrow">{activeProject.category} <span>·</span> {activeProject.year}</p>
              <h2 id="project-dialog-title">{activeProject.title}</h2>
              <p className="dialog-content__intro" id="project-dialog-description">{activeProject.description}</p>
              <div className="dialog-details">
                <div><span className="mono-label">THE APPROACH</span><p>{activeProject.approach}</p></div>
                <div><span className="mono-label">OUTCOME</span><p>{activeProject.outcome}</p></div>
              </div>
              <div className="dialog-stack"><span className="mono-label">BUILT WITH</span><div className="tag-row">{activeProject.stack.map((item) => <span key={item}>{item}</span>)}</div></div>
              <div className="dialog-actions">
                {activeProject.githubUrl && <a className="button button--primary" href={activeProject.githubUrl} target="_blank" rel="noreferrer">GitHub profile <Code2 size={16} /></a>}
                {activeProject.liveUrl && <a className="button button--outline" href={activeProject.liveUrl} target="_blank" rel="noreferrer">Live project <ExternalLink size={16} /></a>}
                <button className="dialog-back" type="button" onClick={() => setActiveProject(null)}><ArrowLeft size={15} /> Back to projects</button>
              </div>
            </div>
          </section>
        </div>
      )}

      <div className={`toast${toast ? ' toast--visible' : ''}`} role="status" aria-live="polite">
        <Check size={16} /> {toast}
      </div>
    </div>
  );
}

export default App;
