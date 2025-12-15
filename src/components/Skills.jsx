import React from 'react';

const skills = [
  'HTML', 'CSS', 'JavaScript', 'React', 'C#','ASP.NET Core','MVC','WEB API','Azure Devops','Azure Function','MQTT', 'Blob Storage','Redis','Git', 'Responsive Design', 'REST APIs',''
];

function Skills() {
  return (
    <div className="section">
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ margin: 0 }}>Skills</h2>
            <p className="muted" style={{ marginTop: 6 }}>Technologies I use regularly</p>
          </div>
        </div>
        <div className="grid grid-3" style={{ marginTop: 20 }}>
          {skills.map((s) => (
            <div key={s} className="card" style={{ textAlign: 'center', fontWeight: 600 }}>{s}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Skills;


