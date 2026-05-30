import React from 'react';
import './CorporateTemplate.css';

const CorporateTemplate = ({ data }) => {
  return (
    <div className="corporate-template">
      <div className="header">
        <div className="left">
          <h1>{data.personal.name || 'Your Name'}</h1>
          <p className="title">Professional</p>
        </div>
        <div className="right">
          {data.personal.email && <p>{data.personal.email}</p>}
          {data.personal.phone && <p>{data.personal.phone}</p>}
          {data.personal.address && <p>{data.personal.address}</p>}
        </div>
      </div>

      {data.objective && (
        <section className="section">
          <h2>OBJECTIVE</h2>
          <p>{data.objective}</p>
        </section>
      )}

      {data.experience.length > 0 && (
        <section className="section">
          <h2>PROFESSIONAL EXPERIENCE</h2>
          {data.experience.map((exp, index) => (
            <div key={index} className="entry">
              <div className="entry-title">
                <h3>{exp.position}</h3>
                <span>{exp.duration}</span>
              </div>
              <p className="company-name">{exp.company}</p>
              {exp.description && <p>{exp.description}</p>}
            </div>
          ))}
        </section>
      )}

      {data.education.length > 0 && (
        <section className="section">
          <h2>EDUCATION</h2>
          {data.education.map((edu, index) => (
            <div key={index} className="entry">
              <div className="entry-title">
                <h3>{edu.degree}</h3>
                <span>{edu.year}</span>
              </div>
              <p className="institution">{edu.college}</p>
              {edu.cgpa && <p>GPA: {edu.cgpa}</p>}
            </div>
          ))}
        </section>
      )}

      {data.skills.technical.length > 0 && (
        <section className="section">
          <h2>TECHNICAL SKILLS</h2>
          <p>{data.skills.technical.join(', ')}</p>
        </section>
      )}

      {data.skills.soft.length > 0 && (
        <section className="section">
          <h2>CORE COMPETENCIES</h2>
          <p>{data.skills.soft.join(', ')}</p>
        </section>
      )}

      {data.projects.length > 0 && (
        <section className="section">
          <h2>PROJECTS</h2>
          {data.projects.map((project, index) => (
            <div key={index} className="entry">
              <h3>{project.name}</h3>
              {project.description && <p>{project.description}</p>}
              {project.technologies && <p><strong>Tech:</strong> {project.technologies}</p>}
            </div>
          ))}
        </section>
      )}
    </div>
  );
};

export default CorporateTemplate;
