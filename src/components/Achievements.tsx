import React from 'react';
import { ACHIEVEMENTS } from '../data';
import Icon from './Icon';
import { Award, Sparkles } from 'lucide-react';

interface AchievementsProps {
  isDark: boolean;
}

export default function Achievements({ isDark }: AchievementsProps) {
  return (
    <section className="py-24 sm:py-32 relative">
      {/* Background radial highlight */}
      <div className="absolute top-[40%] left-[5%] w-[300px] h-[300px] bg-purple-600/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-500 mb-4">
            <Sparkles size={14} />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Validated Success</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-6">
            Core <span className="text-gradient bg-gradient-to-r from-blue-500 to-purple-500">Achievements</span>
          </h2>
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Areas of proven technical expertise and critical operational accomplishments.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.id}
              className="glass p-6 flex flex-col justify-between relative overflow-hidden group transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-slate-700/50"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3.5 rounded-xl bg-blue-500/10 text-blue-500 group-hover:scale-105 transition-transform duration-300">
                    <Icon name={ach.icon} size={20} />
                  </div>
                  {ach.badge && (
                    <span className={`px-2.5 py-1 rounded-lg font-mono text-[9px] font-bold uppercase ${
                      isDark ? 'bg-slate-950/60 text-slate-400' : 'bg-slate-50 text-slate-500 border border-slate-200'
                    }`}>
                      {ach.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-lg mb-2 group-hover:text-blue-500 transition-colors">
                  {ach.title}
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {ach.description}
                </p>
              </div>

              <div className="border-t border-slate-800/10 dark:border-slate-850/60 pt-4 mt-5">
                <span className="font-mono text-[10px] text-blue-500 uppercase font-semibold">
                  production verified ✓
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
