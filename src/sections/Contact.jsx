
import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiMail,
  FiMapPin,
  FiSend,
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
  FiCheckCircle,
} from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-heading > *", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: {
          trigger: ".contact-heading",
          start: "top 85%",
        },
      });

      gsap.from(".contact-info, .contact-form-wrapper", {
        y: 45,
        opacity: 0,
        duration: 0.9,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".contact-content",
          start: "top 82%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const recipient = "alakuntasreenivasulu50@gmail.com";

    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )}`;

    window.location.href = mailto;
    setSubmitted(true);
  };

  return (
    <section
      className="contact-section section-padding"
      id="contact"
      ref={sectionRef}
    >
      <div className="contact-container">
        <div className="contact-heading">
          <span className="section-eyebrow">
            <span className="eyebrow-line" />
            GET IN TOUCH
          </span>

          <h2>
            LET'S BUILD
            <br />
            SOMETHING <span>GREAT.</span>
          </h2>

          <p>
            Have a project idea, job opportunity, or just want to say hello?
            My inbox is always open.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <span className="contact-small-label">
              CONTACT INFORMATION
            </span>

            <h3>
              Let's start a
              <br />
              <span>conversation.</span>
            </h3>

            <p>
              I'm always interested in discussing new projects,
              creative ideas, and opportunities.
            </p>

            <a
              href="mailto:alakuntasreenivasulu50@gmail.com"
              className="contact-detail"
            >
              <span className="contact-detail-icon">
                <FiMail />
              </span>
              <span>
                <small>EMAIL ME AT</small>
                <strong>alakuntasreenivasulu50@gmail.com</strong>
              </span>
              <FiArrowUpRight className="contact-detail-arrow" />
            </a>

            <div className="contact-detail">
              <span className="contact-detail-icon">
                <FiMapPin />
              </span>
              <span>
                <small>LOCATION</small>
                <strong>Andhra Pradesh, India</strong>
              </span>
            </div>

            <div className="contact-socials">
              <span>FOLLOW ME</span>

              <a
                href="https://github.com/alakuntasreenivasulu50"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FiGithub />
              </a>

              <a
                href="https://linkedin.com/in/alakuntasreenivasulu50"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FiLinkedin />
              </a>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <div className="contact-form-header">
              <span>01 / SEND A MESSAGE</span>
              <span className="contact-status">
                <i />
                AVAILABLE FOR OPPORTUNITIES
              </span>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-input-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">YOUR NAME</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Don Sreenu"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">YOUR EMAIL</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="don@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">SUBJECT</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Project discussion..."
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">YOUR MESSAGE</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about your project..."
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                SEND MESSAGE <FiSend />
              </button>

              {submitted && (
                <p className="contact-success">
                  <FiCheckCircle />
                  Your email app should open with the message prepared.
                </p>
              )}

              <p className="contact-form-note">
                Your default email application will open to send this message.
              </p>
            </form>
          </div>
        </div>

        <footer className="portfolio-footer">
          <a href="#home" className="footer-logo">
            SR<span>.</span>
          </a>

          <p>
            DESIGNED & BUILT WITH PASSION
          </p>

          <span>© {new Date().getFullYear()} SREENIVASULU</span>
        </footer>
      </div>
    </section>
  );
}
