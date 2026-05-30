import React from 'react';
import ModernTemplate from './templates/ModernTemplate';
import CorporateTemplate from './templates/CorporateTemplate';
import FuturisticTemplate from './templates/FuturisticTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import './ResumePreview.css';

const ResumePreview = ({ resumeData, template }) => {
  const templates = {
    modern: ModernTemplate,
    corporate: CorporateTemplate,
    futuristic: FuturisticTemplate,
    creative: CreativeTemplate
  };

  const SelectedTemplate = templates[template] || ModernTemplate;

  return (
    <div className="resume-preview" id="resume-preview">
      <SelectedTemplate data={resumeData} />
    </div>
  );
};

export default ResumePreview;
