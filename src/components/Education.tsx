import React from 'react';
import { EDUCATION } from '../data';
import Icon from './Icon';
import { GraduationCap, Award, Calendar, Sparkles } from 'lucide-react';

interface EducationProps {
  isDark: boolean;
}

export default function Education({ isDark }: EducationProps) {
  return (
    <section className="py-24 sm:py-32 relative">
      {/* Background decoration */}
      <div className="absolute top-[20%] right-[5%] w-[250px] h-[250px] bg-cyan-600/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-500 mb-4">
            <Sparkles size={14} />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Academic Foundation</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-6">
            Educational <span className="text-gradient bg-gradient-to-r from-cyan-500 to-blue-500">Qualifications</span>
          </h2>
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            My structured technical degrees covering Computer Science, software foundations, and architectural theories.
          </p>
        </div>

        {/* Education Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {EDUCATION.map((edu) => (
            <div
              key={edu.id}
              className="glass p-8 relative overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:border-slate-700/50"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full filter blur-3xl pointer-events-none" />

              <div className="flex items-start gap-4 mb-6 border-b border-slate-800/10 dark:border-slate-800/50 pb-5">
                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg">
                  <Icon name={edu.icon} size={22} />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl tracking-tight leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="font-sans font-bold text-sm text-blue-500 mt-1">
                    {edu.institution}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2.5 font-mono text-xs sm:text-sm">
                  <Calendar size={15} className="text-purple-500" />
                  <span className={`${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Duration:</span>
                  <span className="font-bold">{edu.period}</span>
                </div>

                {edu.grade && (
                  <div className="flex items-center gap-2.5 font-mono text-xs sm:text-sm">
                    <Award size={15} className="text-emerald-500" />
                    <span className={`${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Performance:</span>
                    <span className="font-bold text-emerald-500">{edu.grade}</span>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
