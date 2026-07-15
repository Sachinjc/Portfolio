import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Menu,
  X,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
  Code2,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* DATA — every value below comes directly from the brief provided.    */
/* ------------------------------------------------------------------ */

const PROFILE = {
  name: "Sachin Kumar",
  roles: [
    "Full Stack Developer",
    "Java & Spring Boot Developer",
    "React Developer",
  ],
  location: "Faridabad, Haryana, India",
  bio: "I am a final-year B.Tech Computer Science student passionate about building scalable full-stack applications and solving complex problems through software engineering. My expertise includes Java, Spring Boot, React, SQL, and modern web technologies, complemented by strong Data Structures & Algorithms skills with 700+ LeetCode problems solved. I continuously improve by developing real-world projects, exploring AI-powered applications, and preparing for software engineering roles.",
  objective:
    "Actively seeking Software Engineer and Full Stack Developer opportunities where I can apply my expertise in Java, Spring Boot, React, and Data Structures & Algorithms to build scalable software while continuously learning modern technologies and contributing to impactful engineering teams.",
  email: "sachinmech1414@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/sachinkumar121d/",
    github: "https://github.com/Sachinjc",
    leetcode: "https://leetcode.com/u/HAYeKinB/",
    codolio: "https://codolio.com/profile/CodeWithSachin",
  },
};

const SKILL_GROUPS = [
  {
    label: "Languages",
    items: ["Java", "Python", "JavaScript", "TypeScript", "SQL", "C"],
  },
  {
    label: "Frontend",
    items: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    label: "Backend",
    items: ["Spring Boot", "Spring MVC", "Spring Security", "REST APIs"],
  },
  {
    label: "Databases",
    items: ["MySQL", "SQLite", "MongoDB"],
  },
  {
    label: "Tools",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
      "VS Code",
      "IntelliJ IDEA",
      "Maven",
      "Render",
    ],
  },
  {
    label: "CS Fundamentals",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

const PROJECTS = [
  {
    name: "Smart AI Resume Analyzer",
    description:
      "An AI-powered web application that analyzes resumes, extracts candidate information, evaluates ATS compatibility, and provides personalized recommendations to improve resume quality — with an interactive dashboard and secure cloud deployment.",
    stack: ["Python", "Streamlit", "SQLite", "NLP", "Docker", "HTML", "CSS", "Render"],
    features: [
      "ATS compatibility analysis",
      "Resume parsing using NLP",
      "Resume insights dashboard",
      "Resume upload & export",
      "Dockerized deployment",
      "Cloud hosted on Render",
    ],
    github: "https://github.com/Sachinjc/Smart-AI-Resume-Analyzer",
    demo: "https://smart-ai-resume-analyzer-1wpw.onrender.com/",
  },
  {
    name: "MVN Car Rental Management System",
    description:
      "A full-stack vehicle rental platform allowing users to browse available vehicles, book rentals, manage reservations, and track booking history through a secure and intuitive interface.",
    stack: ["Java", "Spring Boot", "React", "MySQL", "REST APIs", "Spring Security"],
    features: [
      "User authentication",
      "Role-based authorization",
      "Vehicle booking",
      "Reservation management",
      "RESTful APIs",
      "MySQL database integration",
    ],
    github: null,
    demo: null,
  },
 
];

const EXPERIENCE = {
  role: "Full Stack Developer (Personal Projects)",
  period: "2025 — Present",
  bullets: [
    "Built multiple production-level full-stack web applications using Java Spring Boot and React.",
    "Designed RESTful APIs, authentication systems, and database-driven applications.",
    "Deployed cloud-hosted applications using Docker and Render.",
    "Focused on writing clean, scalable, and maintainable code following software engineering best practices.",
  ],
};

const EDUCATION = {
  degree: "Bachelor of Technology, Computer Science",
  school: "J.C. Bose University of Science and Technology, YMCA, Faridabad",
  period: "Expected Graduation: 2027",
};

const ACHIEVEMENTS = {
  leetcode: 700,
  dsa: 1100,
  categories: [
    "Arrays",
    "Trees",
    "Graphs",
    "Dynamic Programming",
    "Greedy Algorithms",
    "Backtracking",
    "SQL",
  ],
};

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

/* ------------------------------------------------------------------ */
/* HOOKS                                                               */
/* ------------------------------------------------------------------ */

function useTypewriter(words, typeSpeed = 65, deleteSpeed = 35, pause = 1400) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    } else {
      timeout = setTimeout(() => {
        const next = deleting
          ? current.slice(0, text.length - 1)
          : current.slice(0, text.length + 1);
        setText(next);
      }, deleting ? deleteSpeed : typeSpeed);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

function useInView(options) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, options);
    observer.observe(node);
    return () => observer.disconnect();
  }, [options]);

  return [ref, inView];
}

function useCountUp(target, inView, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let startTime;
    let raf;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);
  return value;
}

/* ------------------------------------------------------------------ */
/* SMALL COMPONENTS                                                    */
/* ------------------------------------------------------------------ */

function Tag({ children }) {
  return <span className="jsx-tag">{children}</span>;
}

function Badge({ children }) {
  return <span className="skill-badge">{children}</span>;
}

function SectionHeading({ tag, title, sub }) {
  return (
    <div className="section-heading">
      <Tag>{`<${tag}/>`}</Tag>
      <h2>{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
}

function HeatGrid() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  // Deterministic pseudo-random intensity per cell so it's stable across renders.
  const seeds = useRef(
    Array.from({ length: 17 * 7 }, (_, i) => {
      const x = Math.sin(i * 12.9898) * 43758.5453;
      return x - Math.floor(x);
    })
  ).current;

  return (
    <div className="heat-grid" ref={ref}>
      {seeds.map((s, i) => {
        const level = s > 0.85 ? 4 : s > 0.65 ? 3 : s > 0.4 ? 2 : s > 0.2 ? 1 : 0;
        return (
          <span
            key={i}
            className={`heat-cell lvl-${level} ${inView ? "show" : ""}`}
            style={{ transitionDelay: `${(i % 17) * 18 + Math.floor(i / 17) * 40}ms` }}
          />
        );
      })}
    </div>
  );
}

function StatCard({ target, suffix, label }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const value = useCountUp(target, inView);
  return (
    <div className="stat-card" ref={ref}>
      <div className="stat-number">
        {value}
        <span className="stat-suffix">{suffix}</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="project-card-top" />
      <h3>{project.name}</h3>
      <p className="project-desc">{project.description}</p>

      <div className="project-stack">
        {project.stack.map((s) => (
          <Badge key={s}>{s}</Badge>
        ))}
      </div>

      <ul className="project-features">
        {project.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <div className="project-actions">
        {project.github ? (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <Github size={16} /> Code
          </a>
        ) : (
          <span className="btn-ghost disabled">
            <Github size={16} /> Repo coming soon
          </span>
        )}
        {project.demo ? (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-gradient-sm">
            Live Demo <ArrowUpRight size={15} />
          </a>
        ) : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN COMPONENT                                                      */
/* ------------------------------------------------------------------ */

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const typed = useTypewriter(PROFILE.roles);

  const handleCopyEmail = useCallback(() => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }, []);

  const handleNavClick = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="portfolio-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

        .portfolio-root {
          --bg: #0F172A;
          --bg-soft: #0B1220;
          --card: #1E293B;
          --card-border: rgba(56,189,248,0.16);
          --accent: #38BDF8;
          --accent-2: #818CF8;
          --text: #F8FAFC;
          --text-muted: #94A3B8;
          --font-head: 'Poppins', sans-serif;
          --font-body: 'Inter', sans-serif;
          --font-mono: 'JetBrains Mono', monospace;

          background: var(--bg);
          color: var(--text);
          font-family: var(--font-body);
          line-height: 1.6;
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }

        .portfolio-root * { box-sizing: border-box; }

        .portfolio-root a { color: inherit; text-decoration: none; }

        .bg-glow {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background:
            radial-gradient(600px circle at 15% 10%, rgba(56,189,248,0.10), transparent 60%),
            radial-gradient(500px circle at 85% 30%, rgba(129,140,248,0.09), transparent 60%);
        }

        .container {
          max-width: 1120px;
          margin: 0 auto;
          padding: 0 24px;
          position: relative;
          z-index: 1;
        }

        /* NAV */
        .nav {
          position: sticky;
          top: 0;
          z-index: 50;
          backdrop-filter: blur(14px);
          background: rgba(15,23,42,0.72);
          border-bottom: 1px solid rgba(148,163,184,0.08);
        }
        .nav-inner {
          max-width: 1120px;
          margin: 0 auto;
          padding: 16px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .logo {
          font-family: var(--font-mono);
          font-weight: 500;
          font-size: 17px;
          letter-spacing: 0.02em;
        }
        .logo .bracket { color: var(--accent); }
        .nav-links {
          display: flex;
          gap: 28px;
          list-style: none;
          margin: 0; padding: 0;
        }
        .nav-links button {
          background: none; border: none; cursor: pointer;
          color: var(--text-muted);
          font-family: var(--font-body);
          font-size: 14.5px;
          font-weight: 500;
          transition: color 0.2s ease;
        }
        .nav-links button:hover, .nav-links button:focus-visible { color: var(--text); }
        .nav-cta {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .nav-mobile-toggle {
          display: none;
          background: none;
          border: 1px solid var(--card-border);
          border-radius: 8px;
          color: var(--text);
          padding: 8px;
          cursor: pointer;
        }
        .mobile-menu {
          display: none;
          flex-direction: column;
          gap: 4px;
          padding: 8px 24px 20px;
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu button {
          background: none; border: none; text-align: left;
          color: var(--text-muted);
          font-family: var(--font-body);
          font-size: 15px;
          padding: 10px 4px;
          cursor: pointer;
          border-bottom: 1px solid rgba(148,163,184,0.06);
        }

        /* Buttons */
        .btn-gradient {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 22px;
          border-radius: 10px;
          background: linear-gradient(135deg, var(--accent), var(--accent-2));
          color: #071022;
          font-weight: 600;
          font-size: 14.5px;
          border: none;
          cursor: pointer;
          transition: transform 0.18s ease, box-shadow 0.18s ease;
          box-shadow: 0 6px 20px -8px rgba(56,189,248,0.55);
        }
        .btn-gradient:hover { transform: translateY(-2px); box-shadow: 0 10px 26px -8px rgba(56,189,248,0.7); }

        .btn-gradient-sm {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 14px;
          border-radius: 8px;
          background: linear-gradient(135deg, var(--accent), var(--accent-2));
          color: #071022;
          font-weight: 600;
          font-size: 13.5px;
          transition: transform 0.18s ease;
        }
        .btn-gradient-sm:hover { transform: translateY(-2px); }

       .btn-outline {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 10px;
  border: 1px solid rgba(148,163,184,0.25);
  background: transparent;      /* ← add this line */
  color: var(--text);
  font-weight: 500;
  font-size: 14.5px;
  font-family: inherit;         /* ← add this too, for consistency */
  cursor: pointer;              /* ← and this, since it's used on a <button> */
  transition: border-color 0.18s ease, background 0.18s ease;
}
        .btn-outline:hover { border-color: var(--accent); background: rgba(56,189,248,0.06); }

        .btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 14px;
          border-radius: 8px;
          border: 1px solid rgba(148,163,184,0.2);
          color: var(--text-muted);
          font-size: 13.5px;
          font-weight: 500;
          transition: border-color 0.18s ease, color 0.18s ease;
        }
        .btn-ghost:hover { border-color: var(--accent); color: var(--text); }
        .btn-ghost.disabled { opacity: 0.45; cursor: default; }

        /* HERO */
        .hero {
          padding: 96px 0 72px;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 48px;
          align-items: center;
        }
        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 12.5px;
          color: var(--accent);
          background: rgba(56,189,248,0.08);
          border: 1px solid rgba(56,189,248,0.22);
          padding: 6px 12px;
          border-radius: 999px;
          margin-bottom: 22px;
        }
        .eyebrow .dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #4ADE80;
          box-shadow: 0 0 0 0 rgba(74,222,128,0.6);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(74,222,128,0.5); }
          70% { box-shadow: 0 0 0 8px rgba(74,222,128,0); }
          100% { box-shadow: 0 0 0 0 rgba(74,222,128,0); }
        }
        .hero h1 {
          font-family: var(--font-head);
          font-size: clamp(38px, 5.4vw, 60px);
          font-weight: 800;
          margin: 0 0 14px;
          letter-spacing: -0.02em;
          line-height: 1.05;
        }
        .hero-role {
          font-family: var(--font-mono);
          font-size: clamp(16px, 2.1vw, 20px);
          color: var(--accent);
          min-height: 28px;
          margin-bottom: 20px;
        }
        .hero-role::after {
          content: '';
          display: inline-block;
          width: 2px;
          height: 1em;
          background: var(--accent);
          margin-left: 3px;
          vertical-align: middle;
          animation: blink 1s steps(1) infinite;
        }
        @keyframes blink { 50% { opacity: 0; } }
        .hero-bio {
          color: var(--text-muted);
          font-size: 15.5px;
          max-width: 560px;
          margin-bottom: 30px;
        }
        .hero-actions { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 30px; }
        .hero-socials { display: flex; gap: 14px; }
        .social-icon {
          width: 40px; height: 40px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 10px;
          border: 1px solid rgba(148,163,184,0.2);
          color: var(--text-muted);
          transition: all 0.18s ease;
        }
        .social-icon:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }

        .hero-visual {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .avatar-ring {
          width: 260px; height: 260px;
          border-radius: 32px;
          background: var(--card);
          border: 1px solid var(--card-border);
          display: flex; align-items: center; justify-content: center;
          position: relative;
          box-shadow: 0 30px 60px -20px rgba(56,189,248,0.18);
        }
        .avatar-ring::before {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: 32px;
          padding: 1px;
          background: linear-gradient(135deg, var(--accent), transparent 40%, var(--accent-2));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0.7;
        }
        .avatar-mono {
          font-family: var(--font-head);
          font-weight: 700;
          font-size: 76px;
          background: linear-gradient(135deg, var(--accent), var(--accent-2));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .floating-badge {
          position: absolute;
          bottom: -16px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--card);
          border: 1px solid var(--card-border);
          padding: 10px 18px;
          border-radius: 12px;
          font-family: var(--font-mono);
          font-size: 12.5px;
          color: var(--text);
          white-space: nowrap;
          box-shadow: 0 10px 30px -10px rgba(0,0,0,0.5);
        }
        .floating-badge b { color: var(--accent); }

        /* SECTIONS */
        section { padding: 88px 0; position: relative; z-index: 1; }
        .section-heading { margin-bottom: 40px; max-width: 640px; }
        .jsx-tag {
          display: inline-block;
          font-family: var(--font-mono);
          color: var(--accent);
          font-size: 13.5px;
          margin-bottom: 12px;
        }
        .section-heading h2 {
          font-family: var(--font-head);
          font-size: clamp(26px, 3.4vw, 34px);
          font-weight: 700;
          margin: 0 0 10px;
        }
        .section-sub { color: var(--text-muted); font-size: 15px; margin: 0; }

        /* GLASS CARD BASE */
        .glass-card {
          background: rgba(30,41,59,0.55);
          border: 1px solid var(--card-border);
          border-radius: 18px;
          backdrop-filter: blur(10px);
          padding: 28px;
        }

        /* ABOUT */
        .about-grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 24px;
        }
        .about-card p { color: var(--text-muted); font-size: 15px; margin: 0 0 16px; }
        .about-card p:last-child { margin-bottom: 0; }
        .quick-facts { display: flex; flex-direction: column; gap: 18px; }
        .fact { display: flex; gap: 12px; align-items: flex-start; }
        .fact-icon {
          width: 36px; height: 36px; border-radius: 10px;
          background: rgba(56,189,248,0.1);
          color: var(--accent);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .fact-label { font-size: 12px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
        .fact-value { font-size: 14.5px; color: var(--text); font-weight: 500; }

        /* SKILLS */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .skill-group h3 {
          font-family: var(--font-head);
          font-size: 16px;
          margin: 0 0 16px;
          color: var(--text);
        }
        .skill-badges { display: flex; flex-wrap: wrap; gap: 8px; }
        .skill-badge {
          font-family: var(--font-mono);
          font-size: 12.5px;
          padding: 6px 12px;
          border-radius: 8px;
          background: rgba(56,189,248,0.07);
          border: 1px solid rgba(56,189,248,0.16);
          color: var(--text);
          white-space: nowrap;
        }

        /* PROJECTS */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }
        .project-card {
          background: rgba(30,41,59,0.55);
          border: 1px solid var(--card-border);
          border-radius: 18px;
          padding: 26px;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
          transition: transform 0.22s ease, border-color 0.22s ease;
        }
        .project-card:hover { transform: translateY(-4px); border-color: rgba(56,189,248,0.4); }
        .project-card-top {
          position: absolute; top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, var(--accent), var(--accent-2));
        }
        .project-card h3 {
          font-family: var(--font-head);
          font-size: 18px;
          margin: 6px 0 10px;
        }
        .project-desc { color: var(--text-muted); font-size: 13.8px; margin: 0 0 16px; }
        .project-stack { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px; }
        .project-features {
          list-style: none;
          margin: 0 0 22px;
          padding: 0;
          display: grid;
          gap: 7px;
          font-size: 13.2px;
          color: var(--text-muted);
        }
        .project-features li { position: relative; padding-left: 16px; }
        .project-features li::before {
          content: '';
          position: absolute; left: 0; top: 7px;
          width: 5px; height: 5px; border-radius: 50%;
          background: var(--accent);
        }
        .project-actions { display: flex; gap: 10px; margin-top: auto; flex-wrap: wrap; }

        /* EXPERIENCE / EDUCATION TIMELINE */
        .timeline { display: flex; flex-direction: column; gap: 0; }
        .timeline-item {
          display: grid;
          grid-template-columns: 24px 1fr;
          gap: 20px;
          padding-bottom: 36px;
          position: relative;
        }
        .timeline-item:last-child { padding-bottom: 0; }
        .timeline-marker {
          position: relative;
          display: flex;
          justify-content: center;
        }
        .timeline-dot {
          width: 12px; height: 12px; border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 0 4px rgba(56,189,248,0.15);
          margin-top: 4px;
          z-index: 1;
        }
        .timeline-line {
          position: absolute;
          top: 16px; bottom: -36px;
          width: 1px;
          background: rgba(148,163,184,0.2);
        }
        .timeline-item:last-child .timeline-line { display: none; }
        .timeline-content h3 { font-family: var(--font-head); font-size: 17px; margin: 0 0 4px; }
        .timeline-period {
          font-family: var(--font-mono);
          font-size: 12.5px;
          color: var(--accent);
          margin-bottom: 10px;
          display: inline-block;
        }
        .timeline-content ul { margin: 8px 0 0; padding-left: 18px; color: var(--text-muted); font-size: 14px; }
        .timeline-content ul li { margin-bottom: 6px; }
        .timeline-school { color: var(--text-muted); font-size: 14px; }

        .exp-edu-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }
        .subheading {
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--text-muted);
          margin-bottom: 20px;
          letter-spacing: 0.03em;
        }

        /* ACHIEVEMENTS */
        .achieve-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
          align-items: center;
        }
        .stats-row { display: flex; gap: 16px; margin-bottom: 24px; }
        .stat-card {
          background: rgba(30,41,59,0.55);
          border: 1px solid var(--card-border);
          border-radius: 16px;
          padding: 20px 24px;
          flex: 1;
        }
        .stat-number {
          font-family: var(--font-head);
          font-size: 34px;
          font-weight: 700;
          color: var(--accent);
          line-height: 1;
        }
        .stat-suffix { font-size: 22px; }
        .stat-label { font-size: 13px; color: var(--text-muted); margin-top: 8px; }
        .category-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; }
        .achieve-links { display: flex; gap: 12px; flex-wrap: wrap; }

        .heat-grid {
          display: grid;
          grid-template-columns: repeat(17, 1fr);
          gap: 5px;
        }
        .heat-cell {
          aspect-ratio: 1;
          border-radius: 3px;
          background: rgba(56,189,248,0.07);
          opacity: 0;
          transform: scale(0.4);
          transition: opacity 0.4s ease, transform 0.4s ease, background 0.3s ease;
        }
        .heat-cell.show { opacity: 1; transform: scale(1); }
        .heat-cell.lvl-1 { background: rgba(56,189,248,0.22); }
        .heat-cell.lvl-2 { background: rgba(56,189,248,0.42); }
        .heat-cell.lvl-3 { background: rgba(56,189,248,0.68); }
        .heat-cell.lvl-4 { background: var(--accent); box-shadow: 0 0 10px rgba(56,189,248,0.6); }

        /* CONTACT */
        .contact-card {
          background: linear-gradient(135deg, rgba(56,189,248,0.1), rgba(129,140,248,0.08));
          border: 1px solid var(--card-border);
          border-radius: 22px;
          padding: 48px;
          text-align: center;
        }
        .contact-card h2 {
          font-family: var(--font-head);
          font-size: clamp(26px, 4vw, 36px);
          margin: 0 0 14px;
        }
        .contact-objective {
          color: var(--text-muted);
          max-width: 620px;
          margin: 0 auto 30px;
          font-size: 15px;
        }
        .contact-actions { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; margin-bottom: 26px; }
        .email-copy {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }
        .footer {
          text-align: center;
          padding: 32px 0 40px;
          color: var(--text-muted);
          font-size: 13px;
          font-family: var(--font-mono);
        }

        /* RESPONSIVE */
        @media (max-width: 860px) {
          .hero { grid-template-columns: 1fr; padding-top: 56px; }
          .hero-visual { order: -1; margin-bottom: 12px; }
          .avatar-ring { width: 180px; height: 180px; }
          .avatar-mono { font-size: 54px; }
          .nav-links { display: none; }
          .nav-cta.desktop-only { display: none; }
          .nav-mobile-toggle { display: inline-flex; align-items: center; justify-content: center; }
          .about-grid { grid-template-columns: 1fr; }
          .skills-grid { grid-template-columns: repeat(2, 1fr); }
          .projects-grid { grid-template-columns: 1fr; }
          .exp-edu-grid { grid-template-columns: 1fr; gap: 48px; }
          .achieve-layout { grid-template-columns: 1fr; }
          .heat-grid { grid-template-columns: repeat(12, 1fr); }
          .contact-card { padding: 32px 20px; }
        }
        @media (max-width: 520px) {
          .skills-grid { grid-template-columns: 1fr; }
          .stats-row { flex-direction: column; }
        }

        @media (prefers-reduced-motion: reduce) {
          .heat-cell, .project-card, .btn-gradient, .social-icon { transition: none !important; }
          .eyebrow .dot, .hero-role::after { animation: none !important; }
        }
      `}</style>

      <div className="bg-glow" />

      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="logo">
            <span className="bracket">&lt;</span>SK<span className="bracket">/&gt;</span>
          </div>
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button onClick={() => handleNavClick(item.id)}>{item.label}</button>
              </li>
            ))}
          </ul>
          <a href={`mailto:${PROFILE.email}`} className="btn-outline nav-cta desktop-only">
            <Mail size={15} /> Contact
          </a>
          <button
            className="nav-mobile-toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
          {NAV_ITEMS.map((item) => (
            <button key={item.id} onClick={() => handleNavClick(item.id)}>
              {item.label}
            </button>
          ))}
          <a href={`mailto:${PROFILE.email}`} onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </div>
      </nav>

      {/* HERO */}
      <div className="container">
        <header className="hero">
          <div>
            <div className="eyebrow">
              <span className="dot" />
              Open to Software Engineer / Full Stack roles
            </div>
            <h1>{PROFILE.name}</h1>
            <div className="hero-role">{typed}</div>
            <p className="hero-bio">{PROFILE.bio}</p>
            <div className="hero-actions">
              <button className="btn-gradient" onClick={() => handleNavClick("projects")}>
                View Projects <ArrowUpRight size={16} />
              </button>
              <button className="btn-outline" onClick={() => handleNavClick("contact")}>
                Get in Touch
              </button>
            </div>
            <div className="hero-socials">
              <a className="social-icon" href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a className="social-icon" href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a className="social-icon" href={PROFILE.links.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode">
                <Code2 size={18} />
              </a>
              <a className="social-icon" href={`mailto:${PROFILE.email}`} aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="avatar-ring">
              <span className="avatar-mono">SK</span>
            </div>
          </div>
        </header>

        {/* ABOUT */}
        <section id="about">
          <SectionHeading tag="About" title="A little more about me" />
          <div className="about-grid">
            <div className="glass-card about-card">
              <p>{PROFILE.bio}</p>
              <p>{PROFILE.objective}</p>
            </div>
            <div className="glass-card quick-facts">
              <div className="fact">
                <div className="fact-icon"><MapPin size={17} /></div>
                <div>
                  <div className="fact-label">Location</div>
                  <div className="fact-value">{PROFILE.location}</div>
                </div>
              </div>
              <div className="fact">
                <div className="fact-icon"><Code2 size={17} /></div>
                <div>
                  <div className="fact-label">Education</div>
                  <div className="fact-value">{EDUCATION.degree}</div>
                </div>
              </div>
              <div className="fact">
                <div className="fact-icon"><Github size={17} /></div>
                <div>
                  <div className="fact-label">GitHub</div>
                  <div className="fact-value">github.com/Sachinjc</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <SectionHeading
            tag="Skills"
            title="Technical toolkit"
            sub="Languages, frameworks, and tools I use to build and ship full-stack applications."
          />
          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <div className="glass-card skill-group" key={group.label}>
                <h3>{group.label}</h3>
                <div className="skill-badges">
                  {group.items.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <SectionHeading
            tag="Projects"
            title="Things I've built"
            sub="A selection of full-stack and applied-AI projects, from idea to deployment."
          />
          <div className="projects-grid">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        {/* EXPERIENCE + EDUCATION */}
        <section id="experience">
          <SectionHeading tag="Experience" title="Experience & education" />
          <div className="exp-edu-grid">
            <div>
              <div className="subheading">WORK</div>
              <div className="timeline">
                <div className="timeline-item">
                  <div className="timeline-marker">
                    <div className="timeline-dot" />
                    <div className="timeline-line" />
                  </div>
                  <div className="timeline-content">
                    <h3>{EXPERIENCE.role}</h3>
                    <span className="timeline-period">{EXPERIENCE.period}</span>
                    <ul>
                      {EXPERIENCE.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div id="education">
              <div className="subheading">EDUCATION</div>
              <div className="timeline">
                <div className="timeline-item">
                  <div className="timeline-marker">
                    <div className="timeline-dot" />
                  </div>
                  <div className="timeline-content">
                    <h3>{EDUCATION.degree}</h3>
                    <span className="timeline-period">{EDUCATION.period}</span>
                    <p className="timeline-school">{EDUCATION.school}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section id="achievements">
          <SectionHeading
            tag="Achievements"
            title="Coding achievements"
            sub="Consistent competitive programming practice across core DSA topics."
          />
          <div className="achieve-layout">
            <div>
              <div className="stats-row">
                <StatCard target={ACHIEVEMENTS.leetcode} suffix="+" label="LeetCode problems solved" />
                <StatCard target={ACHIEVEMENTS.dsa} suffix="+" label="DSA problems solved overall" />
              </div>
              <div className="category-chips">
                {ACHIEVEMENTS.categories.map((c) => (
                  <Badge key={c}>{c}</Badge>
                ))}
              </div>
              <div className="achieve-links">
                <a className="btn-outline" href={PROFILE.links.leetcode} target="_blank" rel="noopener noreferrer">
                  LeetCode Profile <ArrowUpRight size={15} />
                </a>
                <a className="btn-outline" href={PROFILE.links.codolio} target="_blank" rel="noopener noreferrer">
                  Codolio Profile <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
            <div className="glass-card">
              <HeatGrid />
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <div className="contact-card">
            <h2>Let's build something great together</h2>
            <p className="contact-objective">{PROFILE.objective}</p>
            <div className="contact-actions">
              <a className="btn-gradient" href={`mailto:${PROFILE.email}`}>
                <Mail size={16} /> Email Me
              </a>
              <a className="btn-outline" href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={16} /> LinkedIn
              </a>
              <a className="btn-outline" href={PROFILE.links.github} target="_blank" rel="noopener noreferrer">
                <Github size={16} /> GitHub
              </a>
            </div>
            <button className="email-copy btn-ghost" onClick={handleCopyEmail} style={{ margin: "0 auto" }}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied!" : PROFILE.email}
            </button>
          </div>
        </section>

        <div className="footer">
          <span className="bracket" style={{ color: "var(--accent)" }}>{"<"}</span>
          Built by {PROFILE.name}
          <span style={{ color: "var(--accent)" }}>{" />"}</span>
        </div>
      </div>
    </div>
  );
}
