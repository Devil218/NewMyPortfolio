import React, { useEffect, useState } from 'react';

function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem('theme') === 'dark';
    setDark(isDark);
    document.body.classList.toggle('dark', isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
    document.body.classList.toggle('dark', next);
    document.documentElement.classList.toggle('dark', next);
  }

  return (
    <nav>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        <a href="#home" style={{ fontWeight: 800, fontSize: 22, textDecoration: 'none', color: '#0f172a', letterSpacing: '-0.02em' }}>YourName<span style={{ color: '#0ea5e9' }}>.</span></a>
        <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="nav-links-desktop" style={{ display: 'none' }}>
            <a href="#skills" className="btn" style={{ marginRight: 8 }}>Skills</a>
            <a href="#projects" className="btn" style={{ marginRight: 8 }}>Projects</a>
            <a href="#experience" className="btn" style={{ marginRight: 8 }}>Experience</a>
            <a href="#contact" className="btn primary">Contact</a>
          </div>
          <button aria-label="Toggle Theme" onClick={toggleTheme} className="btn" title="Toggle theme" style={{ width: 44, height: 44, padding: 0, borderRadius: 10 }}>
            {dark ? '🌙' : '☀️'}
          </button>
          <button aria-label="Toggle Menu" onClick={() => setOpen(!open)} className="btn nav-hamburger" style={{ width: 44, height: 44, padding: 0, borderRadius: 10 }}>
            ☰
          </button>
        </div>
      </div>
      {open && (
        <div className="container" style={{ paddingBottom: 12 }}>
          <div className="card" style={{ display: 'grid', gap: 8 }}>
            <a onClick={() => setOpen(false)} href="#skills">Skills</a>
            <a onClick={() => setOpen(false)} href="#projects">Projects</a>
            <a onClick={() => setOpen(false)} href="#experience">Experience</a>
            <a onClick={() => setOpen(false)} href="#contact">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;


