
import React, { useEffect, useState } from "react";
import gsap from "gsap";

export default function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      tl.to(".loader-progress", {
        width: "100%",
        duration: 0.8,
        ease: "power2.inOut",
      })
        .to(".loader-content", {
          y: -40,
          opacity: 0,
          duration: 0.4,
        })
        .to(".portfolio-loader", {
          yPercent: -100,
          duration: 0.8,
          ease: "power4.inOut",
        });
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="portfolio-loader">
      <div className="loader-content">
        <div className="loader-logo">
          SR<span>.</span>
        </div>

        <p>CREATIVE DEVELOPER PORTFOLIO</p>

        <div className="loader-bar">
          <div className="loader-progress" />
        </div>

        <div className="loader-bottom">
          <span>INITIALIZING EXPERIENCE</span>
          <span>2026</span>
        </div>
      </div>
    </div>
  );
}
