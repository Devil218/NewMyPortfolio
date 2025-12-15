import React from 'react';

function Footer() {
  return (
    <footer className="section" style={{ paddingTop: 24, paddingBottom: 24 }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <span className="muted">© {new Date().getFullYear()} Your Name</span>
        <div style={{ display: 'flex', gap: 12 }}>
          {/* <a href="https://github.com/" target="_blank" rel="noreferrer" className="btn">GitHub</a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="btn">LinkedIn</a> */}
        </div>
      </div>
    </footer>
  );
}

export default Footer;


