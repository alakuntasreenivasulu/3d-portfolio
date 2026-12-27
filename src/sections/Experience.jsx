
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiBriefcase,
  FiBookOpen,
  FiMapPin,
  FiArrowUpRight,
} from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    id: "work",
    type: "WORK EXPERIENCE",
    icon: <FiBriefcase />,
    title: "Front-End Developer",
    company: "Groovi Techno IT Solutions Pvt. Ltd.",
    period: "Employment dates to be added",
    location: "India",
    description:
      "Working on modern, responsive web interfaces with a focus on clean UI, reusable components, and user-friendly experiences.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"],
    theme: "green",
  },
  {
    id: "mca",
    type: "EDUCATION",
    icon: <FiBookOpen />,
    title: "Master of Computer Applications (MCA)",
    company: "Rayalaseema University",
    period: "2025 — 2027",
    location: "Andhra Pradesh, India",
    description:
      "Currently pursuing MCA, developing knowledge in software development, programming, database management, and full-stack application development.",
    technologies: ["Python", "React", "MySQL", "Web Development"],
    theme: "purple",
  },
  {
    id: "bca",
    type: "EDUCATION",
    icon: <FiBookOpen />,
    title: "Bachelor of Computer Applications (BCA)",
    company:
      "PVKK Degree & College · Sri Krishnadevaraya University",
    period: "2022 — 2025",
    location: "Andhra Pradesh, India",
    description:
      "Completed undergraduate studies in computer applications, building a foundation in programming, computer science, and web development.",
    technologies: ["Computer Applications", "Programming", "Web Development"],
    theme: "green",
  },
];

export default function Experience() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".experience-heading > *",
        { y: 30, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".experience-heading",
            start: "top 88%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".experience-card",
        { y: 35, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".experience-timeline",
            start: "top 88%",
            once: true,
          },
        }
      );
    }, sectionRef);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="experience-section section-padding"
      id="experience"
      ref={sectionRef}
    >
      <div className="experience-container">
        <div className="experience-heading">
          <span className="section-eyebrow">
            <span className="eyebrow-line" />
            MY JOURNEY
          </span>

          <h2>
            EXPERIENCE & <span>EDUCATION.</span>
          </h2>

          <p>
            My professional experience, academic background,
            and continuous learning in technology.
          </p>
        </div>

        <div className="experience-timeline">
          <div className="timeline-line" />

          {experiences.map((item, index) => (
            <article
              className={`experience-card ${item.theme}`}
              key={item.id}
            >
              <div className="timeline-marker">
                <span>{index + 1}</span>
              </div>

              <div className="experience-card-inner">
                <div className="experience-top">
                  <div className="experience-icon">
                    {item.icon}
                  </div>

                  <span className="experience-type">
                    {item.type}
                  </span>

                  <span className="experience-number">
                    0{index + 1}
                  </span>
                </div>

                <h3>{item.title}</h3>
                <h4>{item.company}</h4>

                <div className="experience-meta">
                  <span>{item.period}</span>
                  <span className="experience-location">
                    <FiMapPin />
                    {item.location}
                  </span>
                </div>

                <p className="experience-description">
                  {item.description}
                </p>

                <div className="experience-tech">
                  {item.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="experience-bottom">
          <div>
            <span className="bottom-label">ALWAYS LEARNING</span>
            <h3>
              Growing through <span>every project.</span>
            </h3>
          </div>

          <a href="#projects" className="experience-project-link">
            EXPLORE MY PROJECTS <FiArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
