import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, Download, Shield } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
  activeSection: string;
}

export default function Navbar({ isDark, toggleTheme, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleDownloadResume = () => {
    // Generate a beautiful, clean professional text-based CV dynamically
    const resumeContent = `AMRUTA JAGTAP
Full Stack Developer | Python Developer
Email: amrutajagatap101@gmail.com
Phone: +91 98765 43210
Location: Pune, India
LinkedIn: linkedin.com/in/amruta-jagtap
GitHub: github.com/amrutajagtap

SUMMARY:
A highly accomplished Senior Full Stack Software Engineer with over 2 years of proven enterprise systems experience, specializing in Core Banking Software, scalable web services, and high-performance cross-platform mobile apps. Proficient in PHP, Java, Spring Boot, Flutter, MySQL, and modern frontends like React.

WORK EXPERIENCE:
1. Software Engineer | Real Time Application Center (2025 - Present)
   - Developed enterprise Core Banking System modules supporting customer memberships, accounts, deposits, loan schedules, field transactions, and custom reporting.
   - Built robust RESTful APIs in PHP and optimized MySQL databases, leading to a 60% increase in analytical calculation speeds.
   - Developed high-performance Flutter app companions for field-banking collectors.

2. Software Developer | Pcube Technologies (2022 - 2023)
   - Created robust database architectures for agricultural ERP services and logistics transport monitors.
   - Created responsive dashboard frontends using React and optimized backend PHP REST endpoints.

TECHNICAL SKILLS:
- Backend: PHP, Java, Spring Boot, Laravel, REST APIs, JSP, Servlets
- Frontend & Mobile: React, Flutter, JavaScript, HTML, CSS, Bootstrap, Tailwind CSS
- Databases: MySQL, PostgreSQL, SQL Server, HeidiSQL
- DevOps & Tools: Git, GitHub, SVN, Docker, Jenkins, AWS, JIRA, Android Studio

EDUCATION:
- B.Tech in Computer Science & Engineering (2025)
  Savitribai Phule Pune University | First Class with Distinction
- Diploma in Computer Engineering (2021)
  Maharashtra State Board of Technical Education | First Class
`;

    const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Amruta_Jagtap_Resume.txt');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? isDark
            ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-900 shadow-xl'
            : 'bg-white/85 backdrop-blur-md border-b border-slate-100 shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2.5">
            <a href="#home" className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 via-purple-600 to-cyan-500 flex items-center justify-center text-white font-display font-extrabold shadow-lg shadow-blue-500/20">
                AJ
              </div>
              <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
                Amruta<span className="text-blue-500">.</span>J
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              const active = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`font-sans font-medium text-sm tracking-wide transition-colors relative py-2 ${
                    active
                      ? isDark
                        ? 'text-white font-semibold'
                        : 'text-slate-900 font-semibold'
                      : isDark
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Call to Actions & Theme toggle */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl transition-all duration-200 border cursor-pointer ${
                isDark
                  ? 'bg-slate-900/50 hover:bg-slate-800/80 border-slate-800 text-amber-400 hover:text-amber-300'
                  : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700 hover:text-slate-950'
              }`}
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={handleDownloadResume}
              className="flex items-center gap-2 cursor-pointer bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-sans font-semibold text-sm px-4.5 py-2.5 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all duration-300"
            >
              <Download size={15} />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile menu button & theme toggler */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl transition-all duration-200 border cursor-pointer ${
                isDark
                  ? 'bg-slate-900/50 border-slate-800 text-amber-400'
                  : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2.5 rounded-xl border cursor-pointer ${
                isDark
                  ? 'bg-slate-900/50 border-slate-800 text-white'
                  : 'bg-slate-100 border-slate-200 text-slate-900'
              }`}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden border-t overflow-hidden ${
              isDark
                ? 'bg-slate-950 border-slate-900 text-white'
                : 'bg-white border-slate-100 text-slate-900'
            }`}
          >
            <div className="px-4 pt-2 pb-6 space-y-1.5 shadow-inner">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-xl font-sans font-medium text-base transition-colors ${
                    activeSection === item.href.slice(1)
                      ? 'bg-gradient-to-r from-blue-500/15 to-purple-500/15 text-blue-500'
                      : isDark
                      ? 'hover:bg-slate-900/60 text-slate-300'
                      : 'hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 px-4 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    handleDownloadResume();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-sans font-semibold py-3 rounded-xl shadow-lg shadow-blue-500/10 cursor-pointer"
                >
                  <Download size={16} />
                  <span>Download Resume</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
