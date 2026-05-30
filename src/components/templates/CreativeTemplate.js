import React from 'react';
import './CreativeTemplate.css';

const CreativeTemplate = ({ data }) => {
  return (
    <div className="creative-template">
      <div className="sidebar">
        <div className="profile-section">
          <h1>{data.personal.name || 'Your Name'}</h1>
          <div className="contact-info">
            {data.personal.email && <p>{data.personal.email}</p>}
            {data.personal.phone && <p>{data.personal.phone}</p>}
          </div>
        </div>

        {data.skills.technical.length > 0 && (
          <div className="sidebar-section">
            <h3>TECHNICAL</h3>
            <div className="skill-circles">
              {data.skills.technical.map((skill, index) => (
                <div key={index} className="skill-circle">{skill}</div>
              ))}
            </div>
          </div>
        )}

        {data.skills.soft.length > 0 && (
          <div className="sidebar-section">
            <h3>SOFT SKILLS</h3>
            <div className="skill-list">
              {data.skills.soft.map((skill, index) => (
                <div key={index} className="skill-item">• {skill}</div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="content">
        {data.objective && (
          <section className="section">
            <h2>About</h2>
            <p>{data.objective}</p>
          </section>
        )}

        {data.experience.length > 0 && (
          <section className="section">
            <h2>Experience</h2>
            {data.experience.map((exp, index) => (
              <div key={index} className="entry">
                <div className="entry-header">
                  <h3>{exp.position}</h3>
                  <span>{exp.duration}</span>
                </div>
                <p className="company">{exp.company}</p>
                {exp.description && <p>{exp.description}</p>}
              </div>
            ))}
          </section>
        )}

        {data.education.length > 0 && (
          <section className="section">
            <h2>Education</h2>
            {data.education.map((edu, index) => (
              <div key={index} className="entry">
                <div className="entry-header">
                  <h3>{edu.degree}</h3>
                  <span>{edu.year}</span>
                </div>
                <p className="institution">{edu.college}</p>
                {edu.cgpa && <p className="gpa">GPA: {edu.cgpa}</p>}
              </div>
            ))}
          </section>
        )}

        {data.projects.length > 0 && (
          <section className="section">
            <h2>Projects</h2>
            {data.projects.map((project, index) => (
              <div key={index} className="project-entry">
                <h3>{project.name}</h3>
                {project.description && <p>{project.description}</p>}
                {project.technologies && <p className="technologies">{project.technologies}</p>}
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
};

export default CreativeTemplate;
