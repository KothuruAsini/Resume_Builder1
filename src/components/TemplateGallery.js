import React from 'react';
import './TemplateGallery.css';

const TemplateGallery = ({ onNavigate }) => {
  const templates = [
    {
      id: 'modern',
      name: 'Modern Minimal',
      description: 'Clean and minimalist design',
      icon: '✨'
    },
    {
      id: 'corporate',
      name: 'Corporate Professional',
      description: 'Traditional business layout',
      icon: '💼'
    },
    {
      id: 'futuristic',
      name: 'Futuristic Neon',
      description: 'AI-inspired modern style',
      icon: '🚀'
    },
    {
      id: 'creative',
      name: 'Creative Designer',
      description: 'Bold and artistic layout',
      icon: '🎨'
    }
  ];

  return (
    <section className="templates" id="templates">
      <div className="container">
        <h2 className="section-title">Premium Templates</h2>
        <p className="section-subtitle">Choose from professionally designed resume templates</p>

        <div className="templates-grid">
          {templates.map((template) => (
            <div key={template.id} className="template-card glass-light glow-effect">
              <div className="template-preview">
                <div className="template-icon">{template.icon}</div>
              </div>
              <h3 className="template-name">{template.name}</h3>
              <p className="template-desc">{template.description}</p>
              <button 
                className="gradient-btn"
                onClick={() => onNavigate('builder')}
              >
                Use Template
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TemplateGallery;
