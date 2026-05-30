import React from 'react';
import './FuturisticTemplate.css';

const FuturisticTemplate = ({ data }) => {
  return (
    <div className="futuristic-template">
      <div className="header-accent"></div>
      
      <div className="header">
        <h1>{data.personal.name || 'Your Name'}</h1>
        <div className="contact">
          {data.personal.email && <span>{data.personal.email}</span>}
          {data.personal.phone && <span>•</span>}
          {data.personal.phone && <span>{data.personal.phone}</span>}
        </div>
      </div>

      {data.objective && (
        <section className="section">
          <h2><span className="bracket">[</span> OBJECTIVE <span className="bracket">]</span></h2>
          <p>{data.objective}</p>
        </section>
      )}

      {data.experience.length > 0 && (
        <section className="section">
          <h2><span className="bracket">[</span> EXPERIENCE <span className="bracket">]</span></h2>
          {data.experience.map((exp, index) => (
            <div key={index} className="entry">
              <h3>{exp.position}</h3>
              <p className="company">{exp.company} • {exp.duration}</p>
              {exp.description && <p className="description">{exp.description}</p>}
            </div>
          ))}
        </section>
      )}

      {data.education.length > 0 && (
        <section className="section">
          <h2><span className="bracket">[</span> EDUCATION <span className="bracket">]</span></h2>
          {data.education.map((edu, index) => (
            <div key={index} className="entry">
              <h3>{edu.degree} • {edu.college}</h3>
              <p className="year">{edu.year} {edu.cgpa && `• GPA: ${edu.cgpa}`}</p>
            </div>
          ))}
        </section>
      )}

      {data.skills.technical.length > 0 && (
        <section className="section">
          <h2><span className="bracket">[</span> TECH STACK <span className="bracket">]</span></h2>
          <div className="skills">
            {data.skills.technical.map((skill, index) => (
              <span key={index} className="skill">{skill}</span>
            ))}
          </div>
        </section>
      )}

      {data.projects.length > 0 && (
        <section className="section">
          <h2><span className="bracket">[</span> PROJECTS <span className="bracket">]</span></h2>
          {data.projects.map((project, index) => (
            <div key={index} className="project">
              <h3>{project.name}</h3>
              {project.description && <p>{project.description}</p>}
              {project.technologies && <p className="tech">{project.technologies}</p>}
            </div>
          ))}
        </section>
      )}
    </div>
  );
};

export default FuturisticTemplate;
