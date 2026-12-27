
import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiArrowUpRight,
  FiGithub,
  FiExternalLink,
} from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    title: "EduSphere",
    category: "FULL STACK DEVELOPMENT",
    description:
      "A complete academic management platform featuring student, faculty and admin dashboards, course enrollment, attendance tracking and academic results.",
    technologies: ["React", "Python", "Flask", "MySQL"],
    type: "ACADEMIC PLATFORM",
    theme: "edu",
    github: "",
    demo: "",
  },
  {
    number: "02",
    title: "Grocesior",
    category: "E-COMMERCE DEVELOPMENT",
    description:
      "A modern online grocery shopping experience with product browsing, cart management, checkout, order tracking and administration.",
    technologies: ["React", "Node.js", "Express", "MySQL"],
    type: "GROCERY E-COMMERCE",
    theme: "grocery",
    github: "",
    demo: "",
  },
  {
    number: "03",
    title: "3D Portfolio",
    category: "CREATIVE DEVELOPMENT",
    description:
      "An immersive developer portfolio featuring interactive Three.js objects, cinematic animations and scroll-based storytelling.",
    technologies: ["React", "Three.js", "GSAP", "R3F"],
    type: "INTERACTIVE EXPERIENCE",
    theme: "portfolio",
    github: "",
    demo: "",
  },
];

function ProjectVisual({ theme, number }) {
  return (
    <div className={`project-visual ${theme}`}>
      <div className="project-browser">
        <div className="browser-top">
          <div className="browser-dots">
            <i></i><i></i><i></i>
          </div>
          <span>PROJECT / {number}</span>
        </div>

        {theme === "edu" && (
          <div className="edu-preview">
            <div className="preview-sidebar">
              <div className="preview-logo">E.</div>
              <i></i><i></i><i></i><i></i>
            </div>
            <div className="preview-main">
              <span>STUDENT DASHBOARD</span>
              <h3>Welcome Back!</h3>
              <div className="preview-stats">
                <div></div><div></div><div></div>
              </div>
              <div className="preview-chart"></div>
            </div>
          </div>
        )}

        {theme === "grocery" && (
          <div className="grocery-preview">
            <span>FRESH EVERY DAY</span>
            <h3>Fresh groceries.<br />Delivered.</h3>
            <div className="grocery-items">
              <div>🥑</div>
              <div>🥦</div>
              <div>🍊</div>
            </div>
            <div className="grocery-button">SHOP NOW ↗</div>
          </div>
        )}

        {theme === "portfolio" && (
          <div className="portfolio-preview">
            <span>CREATIVE DEVELOPER</span>
            <h3>BUILDING<br />DIGITAL<br /><b>EXPERIENCES.</b></h3>
            <div className="portfolio-orb">
              <div></div>
            </div>
          </div>
        )}
      </div>

      <div className="project-visual-index">{number} / 03</div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".projects-heading > *", {
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-heading",
          start: "top 80%",
        },
      });

      gsap.from(".project-card", {
        y: 80,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-list",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="projects-section"
      id="projects"
      ref={sectionRef}
    >
      <div className="projects-container">

        <div className="projects-heading">
          <div className="projects-label">
            <span></span>
            SELECTED WORK / 04
          </div>

          <div className="projects-title-row">
            <h2>
              FEATURED
              <br />
              <span>PROJECTS.</span>
            </h2>

            <p>
              A collection of digital experiences built
              with creativity, technology and attention
              to detail.
            </p>
          </div>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>

              <ProjectVisual
                theme={project.theme}
                number={project.number}
              />

              <div className="project-details">
                <div className="project-meta">
                  <span>{project.number} / 03</span>
                  <span>{project.category}</span>
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-actions">
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <FiGithub /> GITHUB
                    </a>
                  ) : (
                    <span className="project-unavailable">
                      <FiGithub /> ADD GITHUB URL
                    </span>
                  )}

                  {project.demo ? (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      LIVE DEMO <FiExternalLink />
                    </a>
                  ) : (
                    <span className="project-unavailable">
                      LIVE DEMO PENDING
                    </span>
                  )}
                </div>
              </div>

              <div className="project-arrow">
                <FiArrowUpRight />
              </div>

            </article>
          ))}
        </div>

        <div className="projects-footer">
          <span>DESIGNED & DEVELOPED WITH PASSION</span>
          <span>04 / 06</span>
        </div>

      </div>
    </section>
  );
}
