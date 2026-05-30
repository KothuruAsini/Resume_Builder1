import React from 'react';
import { FiCpu, FiLayout, FiEye, FiDownload, FiSmartphone, FiZap } from 'react-icons/fi';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: <FiCpu />,
      title: 'AI Summary Generator',
      description: 'Generate professional career summaries with AI assistance'
    },
    {
      icon: <FiLayout />,
      title: 'Modern Templates',
      description: 'Choose from premium, professionally designed resume templates'
    },
    {
      icon: <FiEye />,
      title: 'Live Preview',
      description: 'See changes instantly as you type in real-time'
    },
    {
      icon: <FiDownload />,
      title: 'PDF Export',
      description: 'Download your resume as a high-quality PDF file'
    },
    {
      icon: <FiSmartphone />,
      title: 'Responsive Design',
      description: 'Perfect on desktop, tablet, and mobile devices'
    },
    {
      icon: <FiZap />,
      title: 'Smart Suggestions',
      description: 'Get AI-powered tips to improve your resume'
    }
  ];

  return (
    <section className="features" id="features">
      <div className="container">
        <h2 className="section-title">Powerful Features</h2>
        <p className="section-subtitle">Everything you need to create a standout resume</p>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card glass glow-effect">
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
