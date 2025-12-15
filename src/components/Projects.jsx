import React, { useState } from 'react';

const projects = [
  {
    title: 'EPIDI – European Stock Market Trading Platform',
    points: [
      'Real-time trading and order execution system',
      'Corporate actions module (Split, Reverse Split, Spin-off, Dividends)',
      'Daily Swap Calculation Engine (bulk processing for 50k+ users)',
      'Dynamic Instrument Management & Rules Engine',
      'Advanced admin and broker dashboards',
      'Real-time market data streaming using MQTT',
      'High-performance SQL stored procedures with Dapper',
      'Azure DevOps CI/CD pipelines for deployments',
      'Email service integration using SendGrid',
      'Blob storage integration for document handling'
    ],
    tech: [
      '.NET Core', 'C#', 'SQL Server', 'Dapper', 'SignalR','MQTT',
      'HTML','CSS', 'jQuery', 'JavaScript', 'Swagger',
      'Azure DevOps', 'SendGrid', 'Blob Storage','Azure Function','Redis','Web APIs'
    ]
  },
  {
  title: 'Tantu – Healthcare Management Platform',
  points: [
    'End-to-end healthcare platform for patient management and doctor coordination',
    'Online appointment booking and scheduling system',
    'Electronic Medical Records (EMR) handling with secure data access',
    'Prescription and treatment plan management',
    'Healthcare service catalog with multi-specialty support',
    'Role-based dashboards for doctors, patients and admin staff',
    'Notification & reminders via SMS/Email for appointments',
    'Reporting and analytics for clinic operations',
    'Secure authentication and encrypted data handling'
  ],
  tech: [
    '.NET Core', 'C#', 'SQL Server', 'Entity Framework',
    'React / Next.js', 'JavaScript', 'TailwindCSS',
    'REST APIs', 'JWT Authentication', 'Azure', 'SendGrid'
  ]
},
  {
  title: 'Tez Taxi – Ride-Hailing & Mobility Platform',
  points: [
    'On-demand taxi booking system similar to Uber and Rapido',
    'Real-time driver and passenger location tracking using GPS',
    'Live ride matching and fare estimation algorithm',
    'Driver and passenger mobile app interfaces with separate dashboards',
    'OTP-based ride start verification for added passenger safety',
    'Digital payments integration (UPI / Wallet / Card)',
    'Trip history, ride receipts, and fare breakdown',
    'Driver earnings, incentives, and weekly settlements',
    'Admin panel for monitoring live rides, drivers, and user activities',
    'Push notifications for ride status, driver arrival, and updates',
    'High-availability backend optimized for real-time traffic'
  ],
  tech: [
    '.NET Core', 'C#', 'SQL Server',
    'Google Maps API', 'Firebase Realtime / Firestore',
    'React / React Native', 'Node.js (optional services)',
    'REST APIs', 'SignalR / WebSockets',
    'JWT Authentication', 'Azure / AWS'
  ]
}
];

function Projects() {
  const [open, setOpen] = useState(null);

  const toggle = (index) => {
    setOpen(open === index ? null : index);
  };

  return (
    <div className="section">
      <div className="container">
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap'
          }}
        >
          <div>
            <h2 style={{ margin: 0 }}>Featured Projects</h2>
            <p className="muted" style={{ marginTop: 6 }}>A selection of recent work</p>
          </div>
          <a className="btn" href="#contact">Request full portfolio →</a>
        </div>

        <div className="grid grid-3" style={{ marginTop: 20 }}>
          {projects.map((p, i) => (
            <article key={p.title} className="card" style={{ display: 'grid', gap: 12 }}>
              <div
                style={{
                  height: 140,
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #bae6fd, #e9d5ff)',
                  border: '1px solid #e2e8f0'
                }}
              />
              <h3 style={{ marginTop: 0 }}>{p.title}</h3>

              {/* Toggle Button */}
              <button
                className="btn"
                style={{ width: 'fit-content' }}
                onClick={() => toggle(i)}
              >
                {open === i ? 'Hide Details ↑' : 'View Details ↓'}
              </button>

              {/* Expandable Details */}
              {open === i && (
                <div style={{ marginTop: 10 }}>
                  <h4>Description:</h4>
                  <ul>
                    {p.points.map((pt, index) => (
                      <li key={index}>{pt}</li>
                    ))}
                  </ul>

                  <h4 style={{ marginTop: 12 }}>Technologies Used:</h4>
                  <ul>
                    {p.tech.map((t, index) => (
                      <li key={index}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;
