import React from 'react';
import { EXPERIENCES } from '../data';
import { Briefcase, Calendar, MapPin, Award, Sparkles } from 'lucide-react';

interface TimelineProps {
  isDark: boolean;
}

export default function Timeline({ isDark }: TimelineProps) {
  return (
    <section id="experience" className="py-24 sm:py-32 relative">
      {/* Background decoration */}
      <div className="absolute bottom-[20%] left-[5%] w-[300px] h-[300px] bg-blue-600/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-500 mb-4">
            <Sparkles size={14} />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Career Journey</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-6">
            Professional <span className="text-gradient bg-gradient-to-r from-blue-500 to-cyan-500">Milestones</span>
          </h2>
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            A chronological timeline of my technical contributions across production-grade application systems.
          </p>
        </div>

        {/* Timeline Path Container */}
        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 sm:ml-8 lg:ml-12 pl-6 sm:pl-10 lg:pl-16 space-y-16 py-4">
          
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="relative group">
              
              {/* Floating Timeline Bullet */}
              <div className="absolute -left-[31px] sm:-left-[47px] lg:-left-[63px] top-1.5 h-10 w-10 sm:h-12 sm:w-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/15 group-hover:scale-110 transition-transform duration-300">
                <Briefcase size={18} />
              </div>

              {/* Experience Info Box */}
              <div
                className="glass p-6 sm:p-8 transition-all duration-300 hover:scale-[1.01] hover:border-slate-700/50"
              >
                {/* Meta details Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800/10 dark:border-slate-800/50 pb-5">
                  <div>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="font-sans font-bold text-base text-blue-500 mt-1">
                      {exp.company}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono font-medium ${
                      isDark ? 'bg-slate-900/50 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}>
                      <Calendar size={13} className="text-blue-500" />
                      <span>{exp.period}</span>
                    </div>

                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono font-medium ${
                      isDark ? 'bg-slate-900/50 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}>
                      <MapPin size={13} className="text-purple-500" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Bullets List */}
                <div className="space-y-4 mb-8">
                  {exp.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="h-5 w-5 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center mt-0.5 shrink-0">
                        <Award size={12} />
                      </div>
                      <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        {highlight}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Tech Stack used */}
                <div>
                  <h4 className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest mb-3.5">
                    Technologies Deployed
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1.5 rounded-xl font-mono text-xs font-semibold ${
                          isDark
                            ? 'bg-slate-950/60 text-slate-300 hover:text-white border border-slate-900/80 hover:border-slate-800'
                            : 'bg-slate-50 text-slate-700 hover:text-slate-950 border border-slate-200/60 hover:border-slate-300 shadow-sm'
                        } transition-colors duration-200`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
