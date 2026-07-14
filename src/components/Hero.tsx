import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, ArrowRight, Github, Linkedin, Mail, Phone, Code2 } from 'lucide-react';

interface HeroProps {
  isDark: boolean;
}

export default function Hero({ isDark }: HeroProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = [
    "Full Stack Developer",
    "PHP Developer",
    "Python Developer",
    "Flutter Developer",
    "React Developer",
    "Java Developer",
    "Spring Boot Developer",
    "Software Engineer"
  ];

  const TYPING_SPEED = 100;
  const DELETING_SPEED = 50;
  const DELAY_BETWEEN = 2000;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullTitle = titles[titleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayedText(prev => prev.substring(0, prev.length - 1));
      }, DELETING_SPEED);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(currentFullTitle.substring(0, displayedText.length + 1));
      }, TYPING_SPEED);
    }

    // Handle delete transitions
    if (!isDeleting && displayedText === currentFullTitle) {
      timer = setTimeout(() => setIsDeleting(true), DELAY_BETWEEN);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setTitleIndex(prev => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, titleIndex]);

  // Floating technology badges
  const floatingTech = [
    { name: "Flutter", color: "from-sky-400 to-blue-500", top: "15%", left: "10%", delay: 0 },
    { name: "React", color: "from-blue-400 to-cyan-500", top: "70%", left: "8%", delay: 2 },
    { name: "PHP", color: "from-indigo-400 to-indigo-600", top: "25%", left: "80%", delay: 1.5 },
    { name: "Java", color: "from-red-500 to-orange-500", top: "75%", left: "75%", delay: 3.5 },
    { name: "Spring Boot", color: "from-green-500 to-emerald-500", top: "50%", left: "85%", delay: 2.5 },
    { name: "MySQL", color: "from-cyan-500 to-blue-600", top: "10%", left: "55%", delay: 0.8 },
    { name: "Docker", color: "from-blue-400 to-blue-600", top: "82%", left: "45%", delay: 4 },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
    >
      {/* Background Interactive Lighting Orbs */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className={`absolute top-[20%] left-[10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full filter blur-[100px] sm:blur-[130px] animate-pulse-glow ${
            isDark ? 'bg-blue-600/10' : 'bg-blue-400/5'
          }`}
          style={{ animationDelay: '0s' }}
        />
        <div
          className={`absolute bottom-[15%] right-[5%] w-[250px] sm:w-[450px] h-[250px] sm:h-[450px] rounded-full filter blur-[100px] sm:blur-[130px] animate-pulse-glow ${
            isDark ? 'bg-purple-600/15' : 'bg-purple-400/5'
          }`}
          style={{ animationDelay: '3s' }}
        />
        <div
          className={`absolute top-[60%] left-[50%] -translate-x-1/2 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] rounded-full filter blur-[100px] sm:blur-[130px] animate-pulse-glow ${
            isDark ? 'bg-cyan-600/10' : 'bg-cyan-400/5'
          }`}
          style={{ animationDelay: '6s' }}
        />
        
        {/* Ambient Grid overlay */}
        <div
          className={`absolute inset-0 opacity-[0.03] ${
            isDark ? 'bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)]' : 'bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)]'
          } bg-[size:30px_30px]`}
        />
      </div>

      {/* Floating badgeless design on bigger screens */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none z-10">
        {floatingTech.map((tech, idx) => (
          <motion.div
            key={tech.name}
            style={{ top: tech.top, left: tech.left }}
            initial={{ y: 0 }}
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: tech.delay,
            }}
            className="absolute"
          >
            <div
              className={`px-4.5 py-2.5 rounded-2xl glass-card flex items-center gap-2 border shadow-lg ${
                isDark
                  ? 'bg-slate-900/40 border-slate-800'
                  : 'bg-white/40 border-slate-200'
              }`}
            >
              <div className={`h-2.5 w-2.5 rounded-full bg-gradient-to-r ${tech.color}`} />
              <span className={`font-mono text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                {tech.name}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Hero Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20 flex flex-col items-center">
        {/* Status Chip */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border mb-8 ${
            isDark
              ? 'bg-blue-950/20 border-blue-900/30 text-blue-400'
              : 'bg-blue-50 border-blue-100 text-blue-600'
          }`}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider">
            Available for Enterprise Engineering Roles
          </span>
        </motion.div>

        {/* Introduction */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`font-mono text-sm sm:text-base font-semibold tracking-widest uppercase ${
            isDark ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          Hello, I'm
        </motion.p>

        {/* Hero Name with High-End Gradient */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight mt-3 mb-6 bg-gradient-to-r from-white via-slate-200 to-slate-400 dark:bg-gradient-to-r dark:from-white dark:via-slate-100 dark:to-slate-400 text-transparent bg-clip-text"
          style={{
            backgroundImage: !isDark ? 'linear-gradient(to right, #1E293B, #0F172A, #334155)' : undefined
          }}
        >
          Amruta Jagtap
        </motion.h1>

        {/* Animated Typewriter Sub-header */}
        <div className="h-10 sm:h-12 flex items-center justify-center mb-8">
          <span className="font-display font-extrabold text-xl sm:text-3xl bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 text-transparent bg-clip-text">
            {displayedText}
          </span>
          <span className="w-1 h-6 sm:h-8 bg-blue-500 ml-1.5 animate-pulse" />
        </div>

        {/* Detailed Enterprise Pitch */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={`max-w-2xl text-base sm:text-lg lg:text-xl font-normal leading-relaxed mb-12 ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          I build scalable <span className="font-semibold text-blue-500">enterprise applications</span>, Core Banking Systems, modern web experiences, and cross-platform mobile applications that solve real-world business problems.
        </motion.p>

        {/* Interactive Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md sm:max-w-none px-4"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-sans font-semibold px-8 py-4 rounded-2xl shadow-xl shadow-blue-500/25 hover:shadow-blue-500/35 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span>View My Work</span>
            <ArrowRight size={18} />
          </a>
          <a
            href="#contact"
            className={`w-full sm:w-auto flex items-center justify-center gap-2 font-sans font-semibold px-8 py-4 rounded-2xl border transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer ${
              isDark
                ? 'bg-slate-900/50 hover:bg-slate-900 border-slate-800 hover:border-slate-700 text-white'
                : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800'
            }`}
          >
            <span>Contact Me</span>
          </a>
        </motion.div>

        {/* Social Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex items-center gap-5 mt-16"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full border transition-all duration-300 hover:scale-110 ${
              isDark
                ? 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
            }`}
            aria-label="GitHub Profile"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full border transition-all duration-300 hover:scale-110 ${
              isDark
                ? 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
            }`}
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:amrutajagatap101@gmail.com"
            className={`p-3 rounded-full border transition-all duration-300 hover:scale-110 ${
              isDark
                ? 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
            }`}
            aria-label="Send Email"
          >
            <Mail size={20} />
          </a>
        </motion.div>

        {/* Mouse Bouncing Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none hidden lg:block"
        >
          <div
            className={`w-6 h-10 rounded-full border-2 flex justify-center p-1.5 ${
              isDark ? 'border-slate-700' : 'border-slate-300'
            }`}
          >
            <motion.div
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-1.5 h-1.5 rounded-full bg-blue-500"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
