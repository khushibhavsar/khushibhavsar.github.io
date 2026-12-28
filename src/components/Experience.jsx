// ============================================================
// Experience.jsx
// Vertical timeline of academic and project experience.
// Leaf-shaped bullets animate on hover.
// ============================================================

import React, { useEffect, useRef } from 'react';
import '../styles/sections.css';

// ── Experience data ───────────────────────────────────────────
const EXPERIENCE = [
  {
    period: '2026 – Present',
    role: 'Research Member',
    org: "Queen's Aero Design Team",
    description:
      'Contribute to research on aircraft design and engineering concepts, supporting the team’s exploration of technical solutions for aerospace design projects.',
  },
  {
    period: '2026 – Present',
    role: 'Mechanical Team Member',
    org: "Queen's Vex U Robotics Design Team",
    description:
      'Design and build competition robots using Onshape, collaborating on mechanical design, assembly, fabrication, testing, and troubleshooting to improve performance and reliability.',
  },
  {
    period: 'Jul. 2026 – Aug. 2026',
    role: 'Program Instructor',
    org: 'Nutty Scientists Canada',
    description:
      'Delivered hands-on STEM instruction to 20+ students across chemistry, physics, biology, and forensic science. Led 15+ live scientific demonstrations and experiments, guiding students through interactive problem-solving activities.',
  },
  {
    period: 'Jul. 2024 – Aug. 2026',
    role: 'Web Developer',
    org: 'Superposition Toronto',
    description:
      'Developed website sections using HTML and CSS to showcase 10+ STEM initiatives and direct visitors to the organization’s case competition. Engineered interactive statistics components to visualize organizational impact and enhance user experience.',
  },
  {
    period: 'Aug. 2022 – Aug. 2025',
    role: 'Lead Programmer',
    org: 'Tech Under Twenty',
    description:
      'Delivered an attendance tracking application designed to streamline event check-in and attendance management for 150+ participants. Maintained website components and 5+ event sections through UI debugging and HTML/CSS updates.',
  },
  {
    period: 'Oct. 2022 – Sept. 2023',
    role: 'Graphic Designer Intern',
    org: 'Girl Genius',
    description:
      'Produced 10+ editorial illustrations per issue for a STEAM magazine, transforming complex article themes into visually engaging content that enhanced readability and supported the organization’s mission of empowering young female leaders in science and technology.',
  },
];

// Scroll-reveal hook
const useReveal = (threshold = 0.1) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('exp-vis'); observer.disconnect(); } },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return ref;
};

// ── Experience section ────────────────────────────────────────
const Experience = () => {
  const headRef = useReveal();

  return (
    <section id="experience" className="experience section">
      <div className="container">
        {/* Heading */}
        <div
          ref={headRef}
          className="exp-reveal"
          style={{
            opacity: 0, transform: 'translateY(24px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <span className="section-label">Journey</span>
          <h2 className="section-title">Experience &<br /><em style={{ fontStyle: 'italic' }}>Growth</em></h2>
        </div>

        {/* Timeline */}
        <div className="experience__timeline">
          {EXPERIENCE.map((item, i) => {
            // Each item gets its own ref for staggered reveal
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const itemRef = useReveal(0.1);
            return (
              <div
                key={i}
                ref={itemRef}
                className="experience__item exp-reveal"
                style={{
                  opacity: 0,
                  transform: 'translateX(-20px)',
                  transition: `opacity 0.6s ease ${0.1 + i * 0.12}s, transform 0.6s ease ${0.1 + i * 0.12}s`,
                }}
              >
                {/* Leaf-shaped bullet */}
                <div className="experience__dot" aria-hidden="true" />

                <p className="experience__period">{item.period}</p>
                <h3 className="experience__role">{item.role}</h3>
                <p className="experience__org">{item.org}</p>
                <p className="experience__desc">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .exp-reveal.exp-vis {
          opacity: 1 !important;
          transform: translate(0) !important;
        }
      `}</style>
    </section>
  );
};

export default Experience;
