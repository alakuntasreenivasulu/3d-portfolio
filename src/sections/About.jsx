
import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowUpRight } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-label, .about-heading, .about-description", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".about-stat", {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-stats",
          start: "top 85%",
        },
      });

      gsap.from(".about-card", {
        x: 80,
        opacity: 0,
        rotation: 8,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-card",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      <div className="about-container">

        <div className="about-left">
          <div className="about-label">
            <span></span>
            ABOUT ME / 02
          </div>

          <h2 className="about-heading">
            BUILDING
            <br />
            DIGITAL
            <br />
            <span>EXPERIENCES.</span>
          </h2>

          <p className="about-description">
            I'm Sreenivasulu, a passionate Full Stack Developer
            focused on building modern, scalable and visually
            engaging web applications.

            I enjoy transforming creative ideas into meaningful
            digital products using modern technologies.
          </p>

          <p className="about-description second-description">
            From interactive interfaces to powerful backend
            systems, I love working across the full development
            process.
          </p>

          <a href="#projects" className="about-link">
            DISCOVER MY WORK <FiArrowUpRight />
          </a>

          <div className="about-stats">
            <div className="about-stat">
              <h3>02<span>+</span></h3>
              <p>YEARS LEARNING & BUILDING</p>
            </div>

            <div className="about-stat">
              <h3>05<span>+</span></h3>
              <p>PROJECTS & EXPERIMENTS</p>
            </div>

            <div className="about-stat">
              <h3>10<span>+</span></h3>
              <p>TECHNOLOGIES EXPLORED</p>
            </div>
          </div>
        </div>

        <div className="about-right">
          <div className="about-card">
            <div className="about-card-top">
              <span>CREATIVE DEVELOPER</span>
              <span>2026 — PRESENT</span>
            </div>

            <div className="about-avatar">
              <div className="avatar-orbit orbit-one"></div>
              <div className="avatar-orbit orbit-two"></div>
              <div className="avatar-core">SR</div>
              <div className="avatar-glow"></div>
            </div>

            <div className="about-card-bottom">
              <div>
                <h3>SREENIVASULU</h3>
                <p>FULL STACK DEVELOPER</p>
              </div>

              <div className="about-card-icon">
                <FiArrowUpRight />
              </div>
            </div>
          </div>

          {/* <div className="about-floating-tag">
            <span className="status-dot"></span>
            OPEN TO OPPORTUNITIES
          </div> */}

          <div className="about-index">02 / 06</div>
        </div>

      </div>
    </section>
  );
}
