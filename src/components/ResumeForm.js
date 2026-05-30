import React from 'react';
import { FiPlus, FiTrash2 } from 'react-icons/fi';
import './ResumeForm.css';

const ResumeForm = ({ resumeData, setResumeData, activeTab }) => {
  const handlePersonalChange = (field, value) => {
    setResumeData({
      ...resumeData,
      personal: { ...resumeData.personal, [field]: value }
    });
  };

  const handleObjectiveChange = (value) => {
    setResumeData({ ...resumeData, objective: value });
  };

  const handleEducationChange = (index, field, value) => {
    const updated = [...resumeData.education];
    updated[index] = { ...updated[index], [field]: value };
    setResumeData({ ...resumeData, education: updated });
  };

  const addEducation = () => {
    setResumeData({
      ...resumeData,
      education: [...resumeData.education, { college: '', degree: '', cgpa: '', year: '' }]
    });
  };

  const removeEducation = (index) => {
    setResumeData({
      ...resumeData,
      education: resumeData.education.filter((_, i) => i !== index)
    });
  };

  const handleSkillsChange = (type, index, value) => {
    const updated = { ...resumeData.skills };
    updated[type][index] = value;
    setResumeData({ ...resumeData, skills: updated });
  };

  const addSkill = (type) => {
    setResumeData({
      ...resumeData,
      skills: { ...resumeData.skills, [type]: [...resumeData.skills[type], ''] }
    });
  };

  const removeSkill = (type, index) => {
    setResumeData({
      ...resumeData,
      skills: {
        ...resumeData.skills,
        [type]: resumeData.skills[type].filter((_, i) => i !== index)
      }
    });
  };

  const handleExperienceChange = (index, field, value) => {
    const updated = [...resumeData.experience];
    updated[index] = { ...updated[index], [field]: value };
    setResumeData({ ...resumeData, experience: updated });
  };

  const addExperience = () => {
    setResumeData({
      ...resumeData,
      experience: [...resumeData.experience, { company: '', position: '', duration: '', description: '' }]
    });
  };

  const removeExperience = (index) => {
    setResumeData({
      ...resumeData,
      experience: resumeData.experience.filter((_, i) => i !== index)
    });
  };

  const handleProjectsChange = (index, field, value) => {
    const updated = [...resumeData.projects];
    updated[index] = { ...updated[index], [field]: value };
    setResumeData({ ...resumeData, projects: updated });
  };

  const addProject = () => {
    setResumeData({
      ...resumeData,
      projects: [...resumeData.projects, { name: '', description: '', technologies: '' }]
    });
  };

  const removeProject = (index) => {
    setResumeData({
      ...resumeData,
      projects: resumeData.projects.filter((_, i) => i !== index)
    });
  };

  return (
    <div className="resume-form">
      {activeTab === 'personal' && (
        <div className="form-section fade-in">
          <h3>Personal Information</h3>
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              value={resumeData.personal.name}
              onChange={(e) => handlePersonalChange('name', e.target.value)}
              placeholder="John Doe"
              className="form-input"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                value={resumeData.personal.email}
                onChange={(e) => handlePersonalChange('email', e.target.value)}
                placeholder="john@example.com"
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                value={resumeData.personal.phone}
                onChange={(e) => handlePersonalChange('phone', e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="form-input"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>LinkedIn</label>
              <input
                type="text"
                value={resumeData.personal.linkedin}
                onChange={(e) => handlePersonalChange('linkedin', e.target.value)}
                placeholder="linkedin.com/in/johndoe"
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>GitHub</label>
              <input
                type="text"
                value={resumeData.personal.github}
                onChange={(e) => handlePersonalChange('github', e.target.value)}
                placeholder="github.com/johndoe"
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              value={resumeData.personal.address}
              onChange={(e) => handlePersonalChange('address', e.target.value)}
              placeholder="City, State"
              className="form-input"
            />
          </div>
        </div>
      )}

      {activeTab === 'objective' && (
        <div className="form-section fade-in">
          <h3>Career Objective</h3>
          <div className="form-group">
            <label>Professional Objective</label>
            <textarea
              value={resumeData.objective}
              onChange={(e) => handleObjectiveChange(e.target.value)}
              placeholder="Write your career objective here..."
              className="form-textarea"
              rows="6"
            />
          </div>
        </div>
      )}

      {activeTab === 'education' && (
        <div className="form-section fade-in">
          <h3>Education</h3>
          {resumeData.education.map((edu, index) => (
            <div key={index} className="form-card">
              <div className="form-card-header">
                <h4>Education #{index + 1}</h4>
                <button
                  className="btn-remove"
                  onClick={() => removeEducation(index)}
                >
                  <FiTrash2 />
                </button>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>College/University</label>
                  <input
                    type="text"
                    value={edu.college}
                    onChange={(e) => handleEducationChange(index, 'college', e.target.value)}
                    placeholder="University Name"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Degree</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                    placeholder="B.Tech / B.S."
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>CGPA</label>
                  <input
                    type="text"
                    value={edu.cgpa}
                    onChange={(e) => handleEducationChange(index, 'cgpa', e.target.value)}
                    placeholder="3.5"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Year</label>
                  <input
                    type="text"
                    value={edu.year}
                    onChange={(e) => handleEducationChange(index, 'year', e.target.value)}
                    placeholder="2023"
                    className="form-input"
                  />
                </div>
              </div>
            </div>
          ))}

          <button className="btn-add" onClick={addEducation}>
            <FiPlus /> Add Education
          </button>
        </div>
      )}

      {activeTab === 'skills' && (
        <div className="form-section fade-in">
          <h3>Skills</h3>

          <div className="skills-group">
            <h4>Technical Skills</h4>
            {resumeData.skills.technical.map((skill, index) => (
              <div key={index} className="skill-input-wrapper">
                <input
                  type="text"
                  value={skill}
                  onChange={(e) => handleSkillsChange('technical', index, e.target.value)}
                  placeholder="e.g., JavaScript, React, Python"
                  className="form-input"
                />
                <button
                  className="btn-remove-inline"
                  onClick={() => removeSkill('technical', index)}
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
            <button className="btn-add-inline" onClick={() => addSkill('technical')}>
              <FiPlus /> Add Technical Skill
            </button>
          </div>

          <div className="skills-group">
            <h4>Soft Skills</h4>
            {resumeData.skills.soft.map((skill, index) => (
              <div key={index} className="skill-input-wrapper">
                <input
                  type="text"
                  value={skill}
                  onChange={(e) => handleSkillsChange('soft', index, e.target.value)}
                  placeholder="e.g., Leadership, Communication"
                  className="form-input"
                />
                <button
                  className="btn-remove-inline"
                  onClick={() => removeSkill('soft', index)}
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
            <button className="btn-add-inline" onClick={() => addSkill('soft')}>
              <FiPlus /> Add Soft Skill
            </button>
          </div>
        </div>
      )}

      {activeTab === 'experience' && (
        <div className="form-section fade-in">
          <h3>Experience</h3>
          {resumeData.experience.map((exp, index) => (
            <div key={index} className="form-card">
              <div className="form-card-header">
                <h4>Experience #{index + 1}</h4>
                <button
                  className="btn-remove"
                  onClick={() => removeExperience(index)}
                >
                  <FiTrash2 />
                </button>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Company</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
                    placeholder="Company Name"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Position</label>
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) => handleExperienceChange(index, 'position', e.target.value)}
                    placeholder="Job Title"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Duration</label>
                <input
                  type="text"
                  value={exp.duration}
                  onChange={(e) => handleExperienceChange(index, 'duration', e.target.value)}
                  placeholder="Jan 2020 - Dec 2021"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={exp.description}
                  onChange={(e) => handleExperienceChange(index, 'description', e.target.value)}
                  placeholder="Describe your responsibilities and achievements"
                  className="form-textarea"
                  rows="4"
                />
              </div>
            </div>
          ))}

          <button className="btn-add" onClick={addExperience}>
            <FiPlus /> Add Experience
          </button>
        </div>
      )}

      {activeTab === 'projects' && (
        <div className="form-section fade-in">
          <h3>Projects</h3>
          {resumeData.projects.map((project, index) => (
            <div key={index} className="form-card">
              <div className="form-card-header">
                <h4>Project #{index + 1}</h4>
                <button
                  className="btn-remove"
                  onClick={() => removeProject(index)}
                >
                  <FiTrash2 />
                </button>
              </div>

              <div className="form-group">
                <label>Project Name</label>
                <input
                  type="text"
                  value={project.name}
                  onChange={(e) => handleProjectsChange(index, 'name', e.target.value)}
                  placeholder="Project Name"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={project.description}
                  onChange={(e) => handleProjectsChange(index, 'description', e.target.value)}
                  placeholder="Describe your project"
                  className="form-textarea"
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label>Technologies Used</label>
                <input
                  type="text"
                  value={project.technologies}
                  onChange={(e) => handleProjectsChange(index, 'technologies', e.target.value)}
                  placeholder="React, Node.js, MongoDB"
                  className="form-input"
                />
              </div>
            </div>
          ))}

          <button className="btn-add" onClick={addProject}>
            <FiPlus /> Add Project
          </button>
        </div>
      )}
    </div>
  );
};

export default ResumeForm;
