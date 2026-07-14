import React, { useEffect, useState } from 'react';
import { ArrowUp, Github, Linkedin, Mail, ShieldAlert } from 'lucide-react';

interface FooterProps {
  isDark: boolean;
}

export default function Footer({ isDark }: FooterProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`border-t py-12 relative ${
        isDark ? 'bg-slate-950 border-slate-900 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        
        {/* Brand identity */}
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-display font-black text-xs">
            AJ
          </div>
          <span className={`font-display font-bold text-sm tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Amruta Jagtap<span className="text-blue-500">.</span>
          </span>
        </div>

        {/* Legal credentials */}
        <p className="font-sans text-xs tracking-wide">
          &copy; {new Date().getFullYear()} &bull; Designed and Developed with premium craft by Amruta Jagtap.
        </p>

        {/* Social channels */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors"
            aria-label="GitHub Link"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors"
            aria-label="LinkedIn Link"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:amrutajagatap101@gmail.com"
            className="hover:text-blue-500 transition-colors"
            aria-label="Email Link"
          >
            <Mail size={18} />
          </a>
        </div>

      </div>

      {/* Sticky Back To Top floating button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-500/20 cursor-pointer z-50 transition-all duration-300 transform hover:-translate-y-1"
          aria-label="Scroll to Top"
        >
          <ArrowUp size={16} />
        </button>
      )}
    </footer>
  );
}
