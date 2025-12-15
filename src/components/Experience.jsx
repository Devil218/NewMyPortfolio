import React, { useState } from "react";

const experiences = [
  {
    company: "Rushkar Technology Pvt. Ltd.",
    role: "Full Stack Developer",
    period: "Dec 2023 - Present",
    location: "Ahmedabad, India (Hybrid)",
    tech: [
      "React", "React Native", "C# .NET Core", "SQL Server",
       "Dapper", "SignalR", "MQTT","Azure DevOps", "Azure Funcion",
      "Firebase", "Google Maps API", "Tailwind", "SendGrid"
    ],
    projects: [
      {
        name: "EPIDI – European Stock Market Platform",
        tech: [
         "HTML","CSS","JS", ".NET Core", "SQL Server", "Dapper", "MQTT","Payment Gatway",
          "jQuery", "SignalR", "Azure DevOps", "SendGrid", "Blob Storage","JWT Auth","WEB APIS"
        ],
        points: [
          "Developed trading modules including order execution, portfolio insights, and corporate actions.",
          "Optimized SQL Stored Procedures, improving execution from minutes to milliseconds.",
          "Implemented real-time market price streaming using SignalR.",
          "Developed scalable backend APIs with .NET Core.",
          "Automated CI/CD pipelines using Azure DevOps."
        ]
      },
      {
        name: "Tantu – Healthcare Management Platform",
        tech: ["MVC", "HTML", "CSS", "SQL", "JWT Auth", "Tailwind"],
        points: [
          "Developed modules like appointment scheduling, EMR, and doctor dashboards.",
          "Implemented secure role-based authentication using JWT.",
          "Improved EMR performance by 40% through optimized APIs.",
          "Added automated email reminders for patients."
        ]
      },
      {
        name: "Tez Taxi – Ride-Hailing Platform (Uber/Rapido Clone)",
        tech: [".NET Core", "SQL Server", "Dapper", "MQTT","Payment Gatway",
          "jQuery", "SignalR", "Azure DevOps", "SendGrid", "Blob Storage","JWT Auth","WEB APIS"],
        points: [
          "Developed real-time driver-passenger matching and GPS based ride tracking.",
          "Implemented OTP verification, fare calculation, and trip history.",
          "Integrated Google Maps API for navigation and tracking.",
          "Built admin dashboards to monitor rides, drivers, and payments."
        ]
      }
    ]
  },

  {
    company: "Techture Technology",
    role: "Software Developer",
    period: "2021 - 2023",
    location: "Indore, India (On-site)",
    tech: [".NET Core", "MVC", "SQL Server", "JavaScript", "RFID", "Payments"],
    projects: [
      {
        name: "eToll Management System",
        tech: [".NET Core", "SQL Server", "JavaScript", "RFID Integration"],
        points: [
          "Developed smart toll collection workflows with RFID scanning.",
          "Implemented vehicle classification, tariff rules, and lane management.",
          "Built dashboards for toll operators and admin users.",
          "Integrated payment gateways and automated receipt generation.",
          "Optimized traffic lane performance for peak-hour loads."
        ]
      }
    ]
  }
];

function Experience() {
  const [openCompany, setOpenCompany] = useState(null);
  const [openProject, setOpenProject] = useState(null);

  const toggleCompany = (key) => {
    setOpenCompany((prev) => (prev === key ? null : key));
    setOpenProject(null); // Close projects when switching company
  };

  const toggleProject = (key) => {
    setOpenProject((prev) => (prev === key ? null : key));
  };

  return (
    <div className="section">
      <div className="container">

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap"
        }}>
          <h2>Experience</h2>
          {/* <a className="btn" href="#" download>Download Resume</a> */}
        </div>

        <div className="timeline" style={{ marginTop: 16 }}>
          {experiences.map((exp, i) => {
            const isOpenCompany = openCompany === i;

            return (
              <div key={i} className="timeline-item">
                <span className="timeline-dot" />

                <div className="card" style={{ padding: 16 }}>
                  
                  {/* COMPANY HEADER */}
                  <button
                    onClick={() => toggleCompany(i)}
                    className="exp-header"
                    style={{
                      width: "100%",
                      border: 0,
                      background: "transparent",
                      padding: 8,
                      display: "grid",
                      gridTemplateColumns: "1fr auto",
                      cursor: "pointer"
                    }}
                  >
                    <div>
                      <h3 style={{ margin: 0 }}>{exp.role} · {exp.company}</h3>
                      <span className="muted" style={{ fontSize: 14 }}>
                        {exp.period} · {exp.location}
                      </span>
                    </div>
                    <span style={{
                      transform: isOpenCompany ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "0.2s"
                    }}>⌄</span>
                  </button>

                  {/* COMPANY CONTENT */}
                  {isOpenCompany && (
                    <div className="exp-body open">
                      
                      {/* Company Tech Stack */}
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                        {exp.tech.map((t) => (
                          <span key={t} className="pill">{t}</span>
                        ))}
                      </div>

                      {/* PROJECTS */}
                      {exp.projects.map((proj, j) => {
                        const projKey = `${i}-${j}`;
                        const isOpenProj = openProject === projKey;

                        return (
                          <div key={j} style={{ marginTop: 12 }}>
                            
                            {/* Project Header */}
                            <button
                              onClick={() => toggleProject(projKey)}
                              style={{
                                width: "100%",
                                border: 0,
                                background: "#f8fafc",
                                padding: 8,
                                borderRadius: 8,
                                display: "grid",
                                gridTemplateColumns: "1fr auto",
                                cursor: "pointer"
                              }}
                            >
                              <strong>{proj.name}</strong>
                              <span style={{
                                transform: isOpenProj ? "rotate(180deg)" : "rotate(0deg)",
                                transition: "0.2s"
                              }}>⌄</span>
                            </button>

                            {/* Project Content */}
                            {isOpenProj && (
                              <div style={{ padding: 12 }}>
                                
                                {/* Project Tech */}
                                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                                  {proj.tech.map((t) => (
                                    <span key={t} className="pill">{t}</span>
                                  ))}
                                </div>

                                {/* Project Points */}
                                <ul>
                                  {proj.points.map((pt) => (
                                    <li key={pt}>{pt}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                          </div>
                        );
                      })}

                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

export default Experience;
