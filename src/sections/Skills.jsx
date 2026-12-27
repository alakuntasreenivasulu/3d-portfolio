
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SkillsScene from "../three/SkillsScene";

gsap.registerPlugin(ScrollTrigger);

const skillGroups = [
  {
    number: "01",
    title: "FRONTEND",
    description: "Building modern and responsive user interfaces.",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Material UI"],
  },
  {
    number: "02",
    title: "BACKEND",
    description: "Creating reliable server-side applications.",
    skills: ["Python", "Flask", "Node.js", "Express.js", "Java", "PHP"],
  },
  {
    number: "03",
    title: "DATABASE",
    description: "Managing structured data and application storage.",
    skills: ["MySQL", "SQL", "Database Design"],
  },
  {
    number: "04",
    title: "TOOLS",
    description: "Development tools and creative technologies.",
    skills: ["Git", "GitHub", "VS Code", "Three.js", "GSAP", "REST API"],
  },
];

export default function Skills() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skills-heading",
        { y: 35, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".skills-heading",
            start: "top 88%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".skill-card",
        { y: 35, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".skills-grid",
            start: "top 90%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".skills-scene-wrapper",
        { scale: 0.96, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".skills-scene-wrapper",
            start: "top 90%",
            once: true,
          },
        }
      );
    }, sectionRef);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, []);

  return (
    <section className="skills-section" id="skills" ref={sectionRef}>
      <div className="skills-container">
        <div className="skills-heading">
          <div className="skills-label">
            <span />
            MY EXPERTISE / 03
          </div>

          <h2>
            MY TECH
            <br />
            <span>ARSENAL.</span>
          </h2>

          <p>
            Technologies and tools I use to transform ideas
            into powerful digital experiences.
          </p>
        </div>

        <div className="skills-showcase">
          <div className="skills-scene-wrapper">
            <SkillsScene />
            <div className="scene-caption">
              INTERACTIVE TECHNOLOGY UNIVERSE
            </div>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.number}>
                <div className="skill-card-top">
                  <span>{group.number} / 04</span>
                  <span className="skill-dot" />
                </div>

                <h3>{group.title}</h3>
                <p>{group.description}</p>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="skills-footer">
          <span>ALWAYS LEARNING · ALWAYS BUILDING</span>
          <span>03 / 06</span>
        </div>
      </div>
    </section>
  );
}
