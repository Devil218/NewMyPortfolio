import React, { useEffect, useState } from "react";

function Hero() {
  const [text, setText] = useState("");

  const introLines = [
    "Hi, I'm Parmar Anand 👋",
    "Full Stack Developer 💻",
    "4+ Years of Experience",
    "Building Scalable Web Applications 🚀",
    "Frontend • Backend • Cloud ☁️",
    "Transforming Ideas into Reality"
  ];

  useEffect(() => {
    let lineIndex = 0;
    let charIndex = 0;

    const interval = setInterval(() => {
      setText(introLines[lineIndex].slice(0, charIndex));
      charIndex++;

      if (charIndex > introLines[lineIndex].length) {
        charIndex = 0;
        lineIndex = (lineIndex + 1) % introLines.length;
      }
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="section hero">
      <div className="container grid grid-2">
        
        {/* LEFT SIDE */}
        <div>
          <span className="pill">👋 Available for Work</span>

          <h1 className="headline">Full Stack Developer</h1>

          <p className="muted subhead" style={{ marginBottom: 20 }}>
            Creating modern, scalable applications with clean architecture and delightful user experiences.
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="#projects" className="btn primary">View Projects</a>
            <a href="#contact" className="btn">Contact Me</a>
          </div>
        </div>

        {/* RIGHT SIDE - Animated Intro */}
        <div>
          <div
            className="card"
            style={{
              height: 320,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "radial-gradient(65% 65% at 50% 35%, #e0f2fe 0%, #ffffff 60%)",
              fontSize: 22,
              fontWeight: "600",
              textAlign: "center",
              letterSpacing: 0.3
            }}
          >
            <span>{text}|</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Hero;
