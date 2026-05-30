import React from 'react';
import './ModernTemplate.css';

const ModernTemplate = ({ data }) => {
  return (
    <div className="modern-template">
      <div className="header">
        <h1 className="name">{data.personal.name || 'Your Name'}</h1>
        <div className="contact-info">
          {data.personal.email && <span>{data.personal.email}</span>}
          {data.personal.phone && <span>•</span>}
          {data.personal.phone && <span>{data.personal.phone}</span>}
          {data.personal.linkedin && <span>•</span>}
          {data.personal.linkedin && <span>{data.personal.linkedin}</span>}
        </div>
      </div>

      {data.objective && (
        <section className="section">
          <h2 className="section-title">Professional Objective</h2>
          <p className="objective">{data.objective}</p>
        </section>
      )}

      {data.education.length > 0 && (
        <section className="section">
          <h2 className="section-title">Education</h2>
          {data.education.map((edu, index) => (
            <div key={index} className="entry">
              <div className="entry-header">
                <h3>{edu.degree}</h3>
                <span className="year">{edu.year}</span>
              </div>
              <p className="institution">{edu.college}</p>
              {edu.cgpa && <p className="detail">CGPA: {edu.cgpa}</p>}
            </div>
          ))}
        </section>
      )}

      {data.experience.length > 0 && (
        <section className="section">
          <h2 className="section-title">Experience</h2>
          {data.experience.map((exp, index) => (
            <div key={index} className="entry">
              <div className="entry-header">
                <h3>{exp.position}</h3>
                <span className="year">{exp.duration}</span>
              </div>
              <p className="company">{exp.company}</p>
              {exp.description && <p className="description">{exp.description}</p>}
            </div>
          ))}
        </section>
      )}

      {data.skills.technical.length > 0 && (
        <section className="section">
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-list">
            {data.skills.technical.map((skill, index) => (
              <span key={index} className="skill-tag">{skill}</span>
            ))}
          </div>
        </section>
      )}

      {data.skills.soft.length > 0 && (
        <section className="section">
          <h2 className="section-title">Soft Skills</h2>
          <div className="skills-list">
            {data.skills.soft.map((skill, index) => (
              <span key={index} className="skill-tag">{skill}</span>
            ))}
          </div>
        </section>
      )}

      {data.projects.length > 0 && (
        <section className="section">
          <h2 className="section-title">Projects</h2>
          {data.projects.map((project, index) => (
            <div key={index} className="entry">
              <h3>{project.name}</h3>
              {project.description && <p className="description">{project.description}</p>}
              {project.technologies && <p className="technologies"><strong>Technologies:</strong> {project.technologies}</p>}
            </div>
          ))}
        </section>
      )}
    </div>
  );
};

export default ModernTemplate;
