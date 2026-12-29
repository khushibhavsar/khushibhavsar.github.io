// ============================================================
// Projects.jsx
// Showcase of featured projects with hover animations and
// a leaf decoration that blooms on hover.
// ============================================================

import React, { useEffect, useRef } from 'react';
import '../styles/sections.css';

// ── Project data ─────────────────────────────────────────────
const PROJECTS = [
  {
    id: 'inspira',
    title: 'Inspira',
    subtitle: 'Creative Platform',
    icon: '🎨',
    bandClass: 'project-card__band--inspira',
    description:
      'A platform designed to empower artists of all levels — from beginners discovering their style to professionals sharing their craft. Inspira bridges creativity and community.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React'],
    link: 'https://inspira-nine.vercel.app/',
    linkLabel: 'View Project',
  },
  {
    id: 'northstar',
    title: 'NorthStar',
    subtitle: 'Personalized Travel Planner',
    icon: '🧭',
    bandClass: 'project-card__band--bloom',
    description:
      'A personalized trip-planning application that generates day-by-day itineraries using attraction data, custom filtering and scheduling logic based on user travel preferences.',
    tags: ['React', 'JavaScript', 'Vite', 'Geoapify API', 'Wikipedia API'],
    link: 'https://khushibhavsar.github.io/northstar/',
    linkLabel: 'View Project',
  },
  {
  id: 'byob',
  title: 'Build Your Own Bear (BYOB)',
  subtitle: 'Interactive Character Customization',
  icon: '🧸',
  bandClass: 'project-card__band--bloom',
  description:
    'An interactive woodland-inspired teddy bear creator featuring real-time character customization, layered illustrations, animated interactions and personalized birth certificates. Designed as a foundation for a future cozy gaming experience.',
  tags: [
    'React',
    'TypeScript',
    'Vite',
    'CSS',
    'SVG',
    'Local Storage'
  ],
  link: 'https://khushibhavsar.github.io/byob/',
  linkLabel: 'View Project',
},
  {
    id: 'water-filtration',
    title: 'Water Filtration System',
    subtitle: "Engineering Design · Queen's University",
    icon: '💧',
    bandClass: 'project-card__band--water',
    description:
      'A semi-automated water filtration prototype that achieved an 83% reduction in water turbidity. Integrated Arduino-controlled fluid transfer, C++ programming, and custom CAD-designed mounting components to support the filtration process.',
    tags: ['C++', 'Arduino', 'Fusion 360', 'CAD', 'Prototyping'],
  },
];

// ── Reusable scroll-reveal hook ──────────────────────────────
const useReveal = (threshold = 0.12) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); observer.disconnect(); } },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return ref;
};

// ── Single project card ──────────────────────────────────────
const ProjectCard = ({ project, delay }) => {
  const cardRef = useReveal();

  return (
    <article
      ref={cardRef}
      className="project-card reveal-card"
      style={{
        opacity: 0,
        transform: 'translateY(32px)',
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
    >
      {/* Colour band */}
      <div className={`project-card__band ${project.bandClass}`} />

      {/* Leaf decoration (blooms on hover) */}
      <span className="project-card__leaf" aria-hidden="true">🍃</span>

      <div className="project-card__body">
        <div className="project-card__icon" role="img" aria-label={project.title}>
          {project.icon}
        </div>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__subtitle">{project.subtitle}</p>
        <p className="project-card__desc">{project.description}</p>

        {/* Tech tags */}
        <div className="project-card__tags">
          {project.tags.map((tag) => (
            <span key={tag} className="project-card__tag">{tag}</span>
          ))}
        </div>

        {/* Link */}
       {/* Link */}
{project.link && (
  <a
    href={project.link}
    className="project-card__link"
    aria-label={`${project.linkLabel} – ${project.title}`}
  >
    {project.linkLabel} <span aria-hidden="true">↗</span>
  </a>
)}
      </div>
    </article>
  );
};

// ── Projects section ─────────────────────────────────────────
const Projects = () => {
  const headRef = useReveal();

  return (
    <section id="projects" className="projects section">
      <div className="container">

        {/* Heading */}
        <div
          ref={headRef}
          className="reveal-card"
          style={{
            opacity: 0,
            transform: 'translateY(24px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <span className="section-label">Featured Work</span>
          <h2 className="section-title">Projects I've<br /><em style={{ fontStyle: 'italic' }}>grown</em></h2>
        </div>

        {/* Cards grid */}
        <div className="projects__grid">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={0.1 + i * 0.15} />
          ))}
        </div>
      </div>

      {/* Reveal toggle */}
      <style>{`
        .reveal-card.visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
};

export default Projects;
