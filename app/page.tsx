'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect, useMemo, useRef, useState } from 'react';
import { projects } from './data/projects';

const skills = [
  'Next.js',
  'TypeScript',
  'React',
  'Node.js',
  'Express',
  'Prisma',
  'PostgreSQL',
  'MongoDB',
  'JWT',
  'Stripe',
];

const roles = ['Full Stack Developer', 'Frontend Engineer', 'Backend Builder', 'Problem Solver'];

export default function Home() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [typed, setTyped] = useState('Available for work');
  const [hovering, setHovering] = useState(false);

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  const marquee = useMemo(() => [...skills, ...skills, ...skills], []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    lenis.on('scroll', ScrollTrigger.update);

    gsap.set('.line > span', { y: '100%' });
    gsap.to('.line > span', {
      y: '0%',
      duration: 1.1,
      ease: 'power4.out',
      stagger: 0.1,
      delay: 0.2,
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach((el) => revealObserver.observe(el));

    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('skills-animated');
        });
      },
      { threshold: 0.3 },
    );

    document.querySelectorAll('.skill-category').forEach((el) => skillObserver.observe(el));

    const onScroll = () => {
      const nav = document.getElementById('navbar');
      nav?.classList.toggle('scrolled', window.scrollY > 80);
    };

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let ringAnim = 0;

    const onMouseMove = (event: MouseEvent) => {
      mx = event.clientX;
      my = event.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${mx}px`;
        cursorRef.current.style.top = `${my}px`;
      }

      const x = (event.clientX / window.innerWidth - 0.5) * 20;
      const y = (event.clientY / window.innerHeight - 0.5) * 20;

      const orb1 = document.querySelector('.orb1') as HTMLDivElement | null;
      const orb2 = document.querySelector('.orb2') as HTMLDivElement | null;
      const orb3 = document.querySelector('.orb3') as HTMLDivElement | null;

      if (orb1) orb1.style.transform = `translate(${x * 1.2}px,${y * 1.2}px)`;
      if (orb2) orb2.style.transform = `translate(${-x * 0.8}px,${-y * 0.8}px)`;
      if (orb3) orb3.style.transform = `translate(${x * 0.5}px,${y * 0.5}px)`;
    };

    const animateRing = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`;
        ringRef.current.style.top = `${ry}px`;
      }
      ringAnim = requestAnimationFrame(animateRing);
    };

    animateRing();

    const onOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      setHovering(Boolean(target.closest('a,button,.project-card')));
    };

    window.addEventListener('scroll', onScroll);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onOver);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(ringAnim);
      lenis.destroy();
      revealObserver.disconnect();
      skillObserver.disconnect();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onOver);
    };
  }, []);

  useEffect(() => {
    let ri = 0;
    let ci = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const type = () => {
      const word = roles[ri];
      if (!deleting && ci <= word.length) {
        setTyped(word.slice(0, ci));
        ci += 1;
        timer = setTimeout(type, 80);
      } else if (!deleting && ci > word.length) {
        deleting = true;
        timer = setTimeout(type, 1400);
      } else if (deleting && ci > 0) {
        ci -= 1;
        setTyped(word.slice(0, ci));
        timer = setTimeout(type, 40);
      } else {
        deleting = false;
        ri = (ri + 1) % roles.length;
        timer = setTimeout(type, 260);
      }
    };

    type();
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('cursor-hover', hovering);
  }, [hovering]);

  return (
    <>
      <div id="cursor" ref={cursorRef} />
      <div id="cursor-ring" ref={ringRef} />

      <div className="hero-bg" aria-hidden="true">
        <div className="grid-overlay" />
        <div className="hero-orb orb1" />
        <div className="hero-orb orb2" />
        <div className="hero-orb orb3" />
      </div>

      <nav id="navbar">
        <a href="#hero" className="nav-logo">
          <img src="/logo.png" alt="Arif Hossen logo" className="nav-logo-icon" />
          <span>Arif</span>
        </a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <a href="/Arif-Hossen-Resume.txt" className="nav-cta" download>Download CV</a>
        <button className="nav-hamburger" onClick={() => setMobileMenu((v) => !v)} aria-label="Toggle menu">
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`mobile-menu ${mobileMenu ? 'open' : ''}`}>
        {['about', 'skills', 'education', 'experience', 'projects', 'contact'].map((item) => (
          <a key={item} href={`#${item}`} onClick={() => setMobileMenu(false)}>
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </a>
        ))}
      </div>

      <section id="hero">
        <div className="hero-content">
          <div className="hero-badge"><span>{typed}</span><span className="typed-cursor">|</span></div>
          <h1 className="hero-title">
            <span className="line"><span>Arif Hossen</span></span>
            <span className="line"><span className="accent">Full Stack</span></span>
            <span className="line"><span className="outline">Developer</span></span>
          </h1>
          <p className="hero-desc">
            Motivated Full Stack Engineer and CSE undergraduate with hands-on experience in Next.js,
            React, Node.js, Express, PostgreSQL, Prisma, and scalable REST API development.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn-primary">View My Work <span className="btn-arrow">→</span></a>
            <a href="/Arif-Hossen-Resume.txt" className="btn-secondary" download>Download Resume <span className="btn-arrow">↓</span></a>
          </div>
          <div className="hero-social">
            <a href="https://github.com/Arifhossain0181" target="_blank" rel="noreferrer" className="social-link" title="GitHub">GH</a>
            <a href="https://www.linkedin.com/in/arif01-hossen/" target="_blank" rel="noreferrer" className="social-link" title="LinkedIn">IN</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="photo-card">
            <img className="profile-photo" src="/nanobana-generated-image.jpg" alt="Arif Hossen portrait" />
            <div className="photo-info">
              <div className="photo-name">Arif Hossen</div>
              <div className="photo-role">// Full Stack Developer</div>
            </div>
          </div>
          <div className="floating-badge top">
            <div className="fb-icon">🚀</div>
            <div><div className="fb-label">Projects</div><div className="fb-val">3+ Major Apps</div></div>
          </div>
          <div className="floating-badge bottom">
            <div className="fb-icon">⭐</div>
            <div><div className="fb-label">Focus</div><div className="fb-val">Production-ready Web</div></div>
          </div>
        </div>

        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      <div className="marquee-section">
        <div className="marquee-track">
          {marquee.map((item, idx) => (
            <div className="marquee-item" key={`${item}-${idx}`}>
              <div className="marquee-dot" />
              {item}
            </div>
          ))}
        </div>
      </div>

      <section id="about">
        <div className="container">
          <div className="about-grid">
            <div>
              <div className="section-header reveal">
                <span className="section-tag">// 01. About Me</span>
                <h2 className="section-title">The mind behind the <em>code</em></h2>
              </div>
              <div className="about-text reveal">
                <p>
                  Hey! I&apos;m <strong>Arif Hossen</strong>, a full stack developer from Dhaka and Gazipur,
                  focused on building practical and scalable web applications.
                </p>
                <p>
                  I work across the full product cycle, from responsive frontend experiences to
                  backend APIs, auth, payments, and relational data models.
                </p>
                <p>
                  I enjoy solving real-world product problems with clean architecture and maintainable code.
                </p>
                <p>
                  My journey started with simple HTML/CSS pages and grew into full-stack engineering. Outside programming,
                  I enjoy football, strategy games, and mentoring junior learners in my community.
                </p>
              </div>
              <div className="about-stats reveal">
                <div className="stat-card"><div className="stat-num">3+</div><div className="stat-label">Major Projects</div></div>
                <div className="stat-card"><div className="stat-num">2026</div><div className="stat-label">Graduation Target</div></div>
                <div className="stat-card"><div className="stat-num">2+</div><div className="stat-label">Community Roles</div></div>
                <div className="stat-card"><div className="stat-num">100%</div><div className="stat-label">Learning Driven</div></div>
              </div>
            </div>

            <div className="reveal-right">
              <div className="about-interests">
                <h3>Tech Focus</h3>
                <div className="interest-list">
                  {['Next.js', 'Node.js', 'PostgreSQL', 'Prisma ORM', 'REST API', 'Auth & Security', 'Payments', 'Scalable UI'].map((tag) => (
                    <div className="interest-tag" key={tag}>{tag}</div>
                  ))}
                </div>
              </div>
              <div className="timeline">
                <div className="tl-item reveal"><div className="tl-year">2023</div><div className="tl-title">IUBAT IT Society</div><div className="tl-desc">Worked on tech awareness and student engagement.</div></div>
                <div className="tl-item reveal"><div className="tl-year">2024</div><div className="tl-title">Campus Ambassador</div><div className="tl-desc">Promoted programming competitions and outreach.</div></div>
                <div className="tl-item reveal"><div className="tl-year">2025</div><div className="tl-title">Production Projects</div><div className="tl-desc">Built scalable full-stack applications using modern stack.</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">// 02. Skills</span>
            <h2 className="section-title">My technical <em>arsenal</em></h2>
          </div>
          <div className="skills-grid">
            <div className="skill-category reveal">
              <div className="skill-cat-header"><div className="skill-cat-icon fe">⚡</div><div className="skill-cat-title">Frontend</div></div>
              {[
                ['Next.js / React', '92%', '.92'],
                ['TypeScript', '88%', '.88'],
                ['Tailwind CSS', '90%', '.90'],
                ['Framer Motion', '78%', '.78'],
                ['GSAP', '72%', '.72'],
              ].map(([name, pct, scale]) => (
                <div className="skill-item" key={name}>
                  <div className="skill-row"><span className="skill-name">{name}</span><span className="skill-pct">{pct}</span></div>
                  <div className="skill-bar"><div className="skill-fill fill-fe" style={{ ['--pct' as string]: scale }} /></div>
                </div>
              ))}
            </div>
            <div className="skill-category reveal">
              <div className="skill-cat-header"><div className="skill-cat-icon be">🔧</div><div className="skill-cat-title">Backend</div></div>
              {[
                ['Node.js / Express', '88%', '.88'],
                ['PostgreSQL', '84%', '.84'],
                ['Prisma ORM', '86%', '.86'],
                ['MongoDB', '78%', '.78'],
                ['REST API Design', '90%', '.90'],
              ].map(([name, pct, scale]) => (
                <div className="skill-item" key={name}>
                  <div className="skill-row"><span className="skill-name">{name}</span><span className="skill-pct">{pct}</span></div>
                  <div className="skill-bar"><div className="skill-fill fill-be" style={{ ['--pct' as string]: scale }} /></div>
                </div>
              ))}
            </div>
            <div className="skill-category reveal">
              <div className="skill-cat-header"><div className="skill-cat-icon to">🛠️</div><div className="skill-cat-title">Tools & Security</div></div>
              {[
                ['Git / GitHub', '90%', '.90'],
                ['JWT Auth', '85%', '.85'],
                ['OAuth', '80%', '.80'],
                ['Stripe Integration', '82%', '.82'],
                ['Prompt Engineering', '76%', '.76'],
              ].map(([name, pct, scale]) => (
                <div className="skill-item" key={name}>
                  <div className="skill-row"><span className="skill-name">{name}</span><span className="skill-pct">{pct}</span></div>
                  <div className="skill-bar"><div className="skill-fill fill-to" style={{ ['--pct' as string]: scale }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="education">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">// 03. Education</span>
            <h2 className="section-title">Academic <em>foundation</em></h2>
          </div>
          <div className="edu-grid">
            <div className="edu-card reveal"><div className="edu-icon">🎓</div><div className="edu-year">Sep 2022 - Aug 2026 (Expected)</div><div className="edu-degree">B.Sc. in CSE</div><div className="edu-school">IUBAT, Dhaka</div><div className="edu-grade">CGPA: 3.20 / 4.00</div></div>
            <div className="edu-card reveal"><div className="edu-icon">📚</div><div className="edu-year">Jul 2019 - Dec 2021</div><div className="edu-degree">Higher Secondary Certificate (Science)</div><div className="edu-school">NDMSC</div><div className="edu-grade">GPA: 4.50 / 5.00</div></div>
          </div>
        </div>
      </section>

      <section id="experience">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">// 04. Experience</span>
            <h2 className="section-title">Community <em>leadership</em></h2>
          </div>
          <div className="exp-list">
            <div className="exp-card reveal">
              <div>
                <div className="exp-role">Campus Ambassador</div>
                <div className="exp-company">ICT Olympiad Bangladesh</div>
                <div className="exp-desc">Contributed to tech-related initiatives and community building. Promoted technology education and programming competitions among students.</div>
                <div className="exp-tags"><span className="exp-tag">Outreach</span><span className="exp-tag">Community</span><span className="exp-tag">Events</span></div>
              </div>
              <span className="exp-period">Jan 2024 - Jul 2025</span>
            </div>
            <div className="exp-card reveal">
              <div>
                <div className="exp-role">IUBAT IT Society</div>
                <div className="exp-company">Student Tech Community</div>
                <div className="exp-desc">Supported programming engagement initiatives and helped increase student participation in technical activities.</div>
                <div className="exp-tags"><span className="exp-tag">Leadership</span><span className="exp-tag">Mentoring</span></div>
              </div>
              <span className="exp-period">Jan 2023 - Jan 2024</span>
            </div>
          </div>
        </div>
      </section>

      <section id="projects">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">// 05. Projects</span>
            <h2 className="section-title">Selected <em>works</em></h2>
          </div>
          <div className="projects-grid">
            {projects.map((project, i) => (
              <motion.div
                className="project-card reveal"
                key={project.name}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="project-img">
                  <img className="project-img-bg" src={project.image} alt={`${project.name} project image`} />
                  <div className="project-num">0{i + 1}</div>
                  <div className="project-label">{project.label}</div>
                </div>
                <div className="project-body">
                  <div className="project-name">{project.name}</div>
                  <div className="project-desc">{project.desc}</div>
                  <div className="project-stack">
                    {project.stack.slice(0, 4).map((s) => (
                      <span className="stack-tag" key={s}>{s}</span>
                    ))}
                  </div>
                  <div className="project-footer">
                    <Link className="btn-view" href={`/projects/${project.slug}`}>View Details <span className="btn-arrow">→</span></Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="container">
          <div className="section-header reveal" style={{ textAlign: 'center', maxWidth: 620, margin: '0 auto 72px' }}>
            <span className="section-tag">// 06. Contact</span>
            <h2 className="section-title">Let&apos;s build something <em>great</em></h2>
            <p style={{ color: 'var(--text2)', marginTop: 16 }}>Have a project idea? Let&apos;s discuss and build it together.</p>
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item reveal"><div className="contact-icon">📧</div><div><div className="contact-detail-label">Email</div><div className="contact-detail-val">22303050@iubat.edu</div></div></div>
              <div className="contact-item reveal"><div className="contact-icon">📱</div><div><div className="contact-detail-label">Phone</div><div className="contact-detail-val">01309699100</div></div></div>
              <div className="contact-item reveal"><div className="contact-icon">💬</div><div><div className="contact-detail-label">WhatsApp</div><div className="contact-detail-val">01309699100</div></div></div>
              <div className="contact-item reveal"><div className="contact-icon">📍</div><div><div className="contact-detail-label">Location</div><div className="contact-detail-val">Dhaka, Gazipur</div></div></div>
              <div className="contact-social-box reveal">
                <div className="contact-social-label">// also find me on</div>
                <div className="contact-social-links">
                  <a href="https://github.com/Arifhossain0181" target="_blank" rel="noreferrer">GitHub ↗</a>
                  <a href="https://www.linkedin.com/in/arif01-hossen/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
                </div>
              </div>
            </div>
            <div className="contact-form reveal-right">
              <div className="form-row">
                <div className="form-group"><label>Name</label><input type="text" placeholder="Your name" /></div>
                <div className="form-group"><label>Email</label><input type="email" placeholder="your@email.com" /></div>
              </div>
              <div className="form-group"><label>Subject</label><input type="text" placeholder="Project inquiry..." /></div>
              <div className="form-group"><label>Message</label><textarea placeholder="Tell me about your project..." /></div>
              <button className="btn-primary" style={{ alignSelf: 'flex-start' }}>Send Message <span className="btn-arrow">→</span></button>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <div className="footer-inner">
            <div className="footer-logo">
              <img src="/logo.png" alt="Arif Hossen logo" className="footer-logo-icon" />
              <span>Arif</span>.Hossen
            </div>
            <div className="footer-copy">© 2026 Arif Hossen. Crafted with focus.</div>
            <div className="footer-links"><a href="#hero">Top</a><a href="#projects">Work</a><a href="#contact">Contact</a></div>
          </div>
        </div>
      </footer>
    </>
  );
}
