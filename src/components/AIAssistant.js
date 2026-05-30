import React, { useState } from 'react';
import { FiZap, FiLoader } from 'react-icons/fi';
import './AIAssistant.css';

const AIAssistant = ({ resumeData, setResumeData }) => {
  const [loading, setLoading] = useState(false);
  const [selectedAI, setSelectedAI] = useState(null);

  const generateSummary = async () => {
    setLoading(true);
    setTimeout(() => {
      const summary = `Dedicated professional with expertise in developing robust software solutions and driving innovation. Proven track record of delivering high-quality projects on time. Skilled in problem-solving, team collaboration, and delivering excellent results in fast-paced environments.`;
      setResumeData({ ...resumeData, objective: summary });
      setLoading(false);
      setSelectedAI(null);
    }, 2000);
  };

  const suggestSkills = async () => {
    setLoading(true);
    setTimeout(() => {
      const newSkills = {
        technical: ['JavaScript', 'React', 'Node.js', 'Python', 'SQL', 'Git'],
        soft: ['Leadership', 'Communication', 'Problem Solving', 'Team Collaboration']
      };
      setResumeData({ ...resumeData, skills: newSkills });
      setLoading(false);
      setSelectedAI(null);
    }, 2000);
  };

  const improveObjective = async () => {
    setLoading(true);
    setTimeout(() => {
      const improved = `Results-driven software professional seeking a challenging position to leverage strong technical expertise, creative problem-solving abilities, and collaborative skills. Committed to delivering innovative solutions that drive business growth and exceed organizational objectives.`;
      setResumeData({ ...resumeData, objective: improved });
      setLoading(false);
      setSelectedAI(null);
    }, 2000);
  };

  return (
    <div className="ai-assistant glass glow-effect">
      <div className="ai-header">
        <h3>
          <FiZap /> AI Assistant
        </h3>
        <span className="ai-badge">Beta</span>
      </div>

      <div className="ai-buttons">
        <button
          className="ai-btn"
          onClick={generateSummary}
          disabled={loading}
        >
          {loading && selectedAI === 'summary' ? (
            <><FiLoader className="spinning" /> Generating...</>
          ) : (
            <>✨ Generate Summary</>
          )}
        </button>

        <button
          className="ai-btn"
          onClick={improveObjective}
          disabled={loading}
        >
          {loading && selectedAI === 'objective' ? (
            <><FiLoader className="spinning" /> Improving...</>
          ) : (
            <>💡 Improve Objective</>
          )}
        </button>

        <button
          className="ai-btn"
          onClick={suggestSkills}
          disabled={loading}
        >
          {loading && selectedAI === 'skills' ? (
            <><FiLoader className="spinning" /> Suggesting...</>
          ) : (
            <>🎯 Suggest Skills</>
          )}
        </button>
      </div>

      <p className="ai-info">
        💬 AI-powered suggestions to enhance your resume
      </p>
    </div>
  );
};

export default AIAssistant;
