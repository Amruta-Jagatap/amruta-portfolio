import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Education from './components/Education';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // Sync dark/light theme state with HTML body classes
  useEffect(() => {
    if (isDark) {
      document.body.classList.remove('light');
    } else {
      document.body.classList.add('light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  // Scroll tracking for progress and active sections
  useEffect(() => {
    const handleScroll = () => {
      // 1. Calculate overall scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }

      // 2. Simple fallback checking for active viewport section
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];
      let currentSection = 'home';
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If section top is above midpoint of viewport, update active section
          if (rect.top <= window.innerHeight * 0.4) {
            currentSection = section;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger initially

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`min-h-screen relative transition-colors duration-500 font-sans ${isDark ? 'bg-[#0B1120] text-slate-100' : 'bg-[#F9FAFB] text-slate-900'}`}>
      
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-100 bg-slate-900/10 dark:bg-slate-50/5">
        <div
          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Decorative Gradient Overlays */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="glow-orb -top-24 -right-24 sm:-top-48 sm:-right-48 opacity-65" />
        <div className="glow-orb top-1/3 -left-24 sm:top-1/4 sm:-left-48 opacity-45" style={{ background: 'radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, rgba(0,0,0,0) 70%)' }} />
        <div className="glow-orb bottom-1/4 -right-24 sm:bottom-1/3 sm:-right-48 opacity-50" style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, rgba(0,0,0,0) 70%)' }} />
      </div>

      {/* Sticky Premium Navbar */}
      <Navbar isDark={isDark} toggleTheme={toggleTheme} activeSection={activeSection} />

      {/* Structured Sections */}
      <main className="relative z-10">
        
        {/* Hero Area */}
        <Hero isDark={isDark} />

        {/* Professional biography */}
        <About isDark={isDark} />

        {/* Numerical high-fidelity stats */}
        <Stats isDark={isDark} />

        {/* Technical categorized skills */}
        <Skills isDark={isDark} />

        {/* Work experience Timeline */}
        <Timeline isDark={isDark} />

        {/* Featured and highlight projects */}
        <Projects isDark={isDark} />

        {/* Core Achievements */}
        <Achievements isDark={isDark} />

        {/* Academics certifications */}
        <Education isDark={isDark} />

        {/* Peer endorsements testimonial slider */}
        <Testimonials isDark={isDark} />

        {/* Contact panel composer */}
        <Contact isDark={isDark} />

      </main>

      {/* Minimal Footer */}
      <Footer isDark={isDark} />
    </div>
  );
}

