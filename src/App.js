import React, { useState } from 'react';
import './App.css';
import Navigation from './components/Navigation';
import Login from './pages/Login';
import Register from './pages/Register';
import Hero from './components/Hero';
import Features from './components/Features';
import ResumeBuilder from './pages/ResumeBuilder';
import TemplateGallery from './components/TemplateGallery';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [redirectTo, setRedirectTo] = useState(null);
  const [resumeData, setResumeData] = useState({
    personal: {
      name: '',
      email: '',
      phone: '',
      linkedin: '',
      github: '',
      address: '',
    },
    objective: '',
    education: [],
    skills: { technical: [], soft: [] },
    projects: [],
    experience: [],
    certifications: [],
    achievements: [],
  });
  const [selectedTemplate, setSelectedTemplate] = useState('modern');

  const handleNavigate = (page) => {
    // Protect builder route
    if (page === 'builder' && !isAuthenticated) {
      setRedirectTo('builder');
      setCurrentPage('login');
      window.scrollTo(0, 0);
      return;
    }
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleRegister = (user) => {
    setIsAuthenticated(true);
    if (redirectTo) {
      setCurrentPage(redirectTo);
      setRedirectTo(null);
    } else {
      setCurrentPage('builder');
    }
  };

  const handleLogin = (user) => {
    setIsAuthenticated(true);
    if (redirectTo) {
      setCurrentPage(redirectTo);
      setRedirectTo(null);
    } else {
      setCurrentPage('builder');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('home');
  };

  return (
    <div className="App">
      <Navigation onNavigate={handleNavigate} currentPage={currentPage} isAuthenticated={isAuthenticated} onLogout={handleLogout} />
      
      {currentPage === 'home' && (
        <>
          <Hero onNavigate={handleNavigate} />
          <Features />
          <TemplateGallery onNavigate={handleNavigate} />
        </>
      )}
      {currentPage === 'login' && (
        <Login
          onLogin={handleLogin}
          onRegister={handleRegister}
          onNavigateToRegister={() => handleNavigate('register')}
        />
      )}

      {currentPage === 'register' && (
        <Register
          onRegister={handleRegister}
          onNavigateToLogin={() => handleNavigate('login')}
        />
      )}


      {currentPage === 'builder' && isAuthenticated && (
        <ResumeBuilder 
          resumeData={resumeData} 
          setResumeData={setResumeData}
          selectedTemplate={selectedTemplate}
          setSelectedTemplate={setSelectedTemplate}
        />
      )}
      
      <Footer />
    </div>
  );
}

export default App;
