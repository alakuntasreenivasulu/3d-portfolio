
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMousePointer,
} from "react-icons/fi";

import Scene from "../three/Scene";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      tl.from(".hero-v2-eyebrow", {
        y: 25,
        opacity: 0,
        duration: 0.7,
      })
        .from(".hero-v2-title-line", {
          y: 100,
          opacity: 0,
          stagger: 0.15,
          duration: 1,
        }, "-=0.3")
        .from(".hero-v2-description", {
          y: 25,
          opacity: 0,
          duration: 0.8,
        }, "-=0.5")
        .from(".hero-v2-actions", {
          y: 20,
          opacity: 0,
          duration: 0.7,
        }, "-=0.4")
        .from(".hero-v2-tech", {
          y: 20,
          opacity: 0,
          duration: 0.7,
        }, "-=0.3")
        .from(".hero-v2-scene", {
          scale: 0.8,
          opacity: 0,
          duration: 1.3,
        }, "-=1");

      gsap.to(".hero-v2-content", {
        y: -70,
        opacity: 0.3,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-v2" id="home" ref={heroRef}>
      <div className="hero-v2-grid" />
      <div className="hero-v2-glow hero-v2-glow-one" />
      <div className="hero-v2-glow hero-v2-glow-two" />

      <div className="hero-v2-container">
        <div className="hero-v2-content">
          <div className="hero-v2-eyebrow">
            <span className="hero-v2-dot" />
            <span>AVAILABLE FOR OPPORTUNITIES</span>
            <span className="hero-v2-line" />
          </div>

          <h1 className="hero-v2-title">
            <span className="hero-v2-title-line">
              CREATIVE
            </span>

            <span className="hero-v2-title-line hero-v2-outline">
              DEVELOPER
              <span className="hero-v2-period">.</span>
            </span>

            <span className="hero-v2-title-line hero-v2-small">
              BUILDING THE <span>FUTURE.</span>
            </span>
          </h1>

          <p className="hero-v2-description">
            Hi, I'm <strong>Sreenivasulu</strong> — a Full Stack
            Developer passionate about building modern web
            applications and immersive digital experiences.
          </p>

          <div className="hero-v2-actions">
            <a href="#projects" className="hero-v2-primary">
              EXPLORE MY WORK
              <FiArrowUpRight />
            </a>

            <a href="#contact" className="hero-v2-secondary">
              LET'S TALK
            </a>
          </div>

          <div className="hero-v2-tech">
            <span>TECHNOLOGIES</span>
            <i />
            <span>REACT</span>
            <i />
            <span>THREE.JS</span>
            <i />
            <span>PYTHON</span>
          </div>
        </div>

        <div className="hero-v2-visual">
          <div className="hero-v2-scene">
            {/* <Scene /> */}
          </div>

          <div className="hero-v2-object-label">
            <span className="object-label-dot" />
            
            <div>
              <small>INTERACTIVE DESIGN</small>
              <strong>3D DIGITAL EXPERIENCE</strong>
            </div>
          </div>

          <div className="hero-v2-floating-card">
            <span>01 / DEVELOPER</span>
            <strong>Turning ideas</strong>
            <strong>into reality<span>.</span></strong>
            <div className="floating-card-line" />
            <small>DESIGN · DEVELOP · CREATE</small>
          </div>

          <div className="hero-v2-circle-text">
            <span>CREATIVE • INNOVATIVE • DEVELOPER • </span>
          </div>
        </div>
      </div>

      <div className="hero-v2-footer">
        <div className="hero-v2-socials">
          <a
            href="https://github.com/YOUR_USERNAME"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FiGithub />
          </a>

          <a
            href="https://linkedin.com/in/YOUR_USERNAME"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FiLinkedin />
          </a>
        </div>

        <div className="hero-v2-scroll">
          <FiMousePointer />
          <span>SCROLL TO EXPLORE</span>
          <span className="hero-v2-scroll-line" />
        </div>

        <span className="hero-v2-index">01 — 06</span>
      </div>
    </section>
  );
}
