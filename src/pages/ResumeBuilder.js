import React, { useState, useEffect } from 'react';
import { FiDownload, FiSave, FiPlus, FiTrash2 } from 'react-icons/fi';
import ResumeForm from '../components/ResumeForm';
import ResumePreview from '../components/ResumePreview';
import AIAssistant from '../components/AIAssistant';
import './ResumeBuilder.css';

const ResumeBuilder = ({ resumeData, setResumeData, selectedTemplate, setSelectedTemplate }) => {
  const [activeTab, setActiveTab] = useState('personal');
  const [saveMessage, setSaveMessage] = useState('');

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('resumeData');
    if (savedData) {
      try {
        setResumeData(JSON.parse(savedData));
      } catch (e) {
        console.log('Could not load saved data');
      }
    }
  }, []);

  // Auto-save to localStorage
  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(resumeData));
    setSaveMessage('Auto-saved');
    const timer = setTimeout(() => setSaveMessage(''), 2000);
    return () => clearTimeout(timer);
  }, [resumeData]);

  const handleDownloadPDF = async () => {
    // Using html2pdf library
    const element = document.getElementById('resume-preview');
    const opt = {
      margin: 10,
      filename: `${resumeData.personal.name || 'resume'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
    };

    // Dynamically import html2pdf so the app doesn't fail when the package
    // isn't available during server-side rendering or in environments
    // without the package installed.
    try {
      const html2pdfModule = await import('html2pdf.js');
      const html2pdf = html2pdfModule && (html2pdfModule.default || html2pdfModule);
      if (!html2pdf) throw new Error('html2pdf module not found');
      html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.error('PDF generation failed', err);
      alert('Failed to generate PDF. Ensure html2pdf.js is installed (npm install html2pdf.js).');
    }
  };

  return (
    <div className="resume-builder">
      <div className="builder-header glass-light">
        <div className="builder-title">
          <h1>Resume Builder</h1>
          <p>Create your professional resume</p>
        </div>
        <div className="builder-actions">
          {saveMessage && <span className="save-indicator">{saveMessage}</span>}
          <button className="gradient-btn" onClick={handleDownloadPDF}>
            <FiDownload /> Download PDF
          </button>
        </div>
      </div>

      <div className="builder-content">
        <div className="builder-form-section">
          <div className="form-tabs">
            <button
              className={`tab-btn ${activeTab === 'personal' ? 'active' : ''}`}
              onClick={() => setActiveTab('personal')}
            >
              Personal
            </button>
            <button
              className={`tab-btn ${activeTab === 'objective' ? 'active' : ''}`}
              onClick={() => setActiveTab('objective')}
            >
              Objective
            </button>
            <button
              className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`}
              onClick={() => setActiveTab('education')}
            >
              Education
            </button>
            <button
              className={`tab-btn ${activeTab === 'skills' ? 'active' : ''}`}
              onClick={() => setActiveTab('skills')}
            >
              Skills
            </button>
            <button
              className={`tab-btn ${activeTab === 'experience' ? 'active' : ''}`}
              onClick={() => setActiveTab('experience')}
            >
              Experience
            </button>
            <button
              className={`tab-btn ${activeTab === 'projects' ? 'active' : ''}`}
              onClick={() => setActiveTab('projects')}
            >
              Projects
            </button>
          </div>

          <div className="form-content">
            <ResumeForm
              resumeData={resumeData}
              setResumeData={setResumeData}
              activeTab={activeTab}
            />
          </div>

          <AIAssistant resumeData={resumeData} setResumeData={setResumeData} />
        </div>

        <div className="builder-preview-section">
          <div className="preview-header">
            <h3>Preview</h3>
            <div className="template-selector">
              <label>Template:</label>
              <select
                value={selectedTemplate}
                onChange={(e) => setSelectedTemplate(e.target.value)}
              >
                <option value="modern">Modern Minimal</option>
                <option value="corporate">Corporate Professional</option>
                <option value="futuristic">Futuristic Neon</option>
                <option value="creative">Creative Designer</option>
              </select>
            </div>
          </div>
          <ResumePreview
            resumeData={resumeData}
            template={selectedTemplate}
          />
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
