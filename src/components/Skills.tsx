import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data';
import Icon from './Icon';
import { Sparkles, Check } from 'lucide-react';

interface SkillsProps {
  isDark: boolean;
}

export default function Skills({ isDark }: SkillsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...SKILL_CATEGORIES.map(cat => cat.title)];

  const filteredCategories = activeCategory === 'All'
    ? SKILL_CATEGORIES
    : SKILL_CATEGORIES.filter(cat => cat.title === activeCategory);

  return (
    <section id="skills" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background flare */}
      <div className="absolute top-[30%] right-[10%] w-[350px] h-[350px] rounded-full bg-purple-600/5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-purple-500/20 bg-purple-500/5 text-purple-500 mb-4">
            <Sparkles size={14} />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Acquired Competence</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-6">
            My <span className="text-gradient bg-gradient-to-r from-purple-500 to-blue-500">Technical Arsenal</span>
          </h2>
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            A comprehensive overview of backend engines, database schemas, modern frameworks, and engineering utilities.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4.5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/15 scale-[1.03]'
                  : isDark
                  ? 'bg-slate-900/40 border border-slate-850 hover:bg-slate-900/80 text-slate-400 hover:text-white'
                  : 'bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-slate-900 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredCategories.map((category) => (
            <div
              key={category.title}
              className="glass p-8 relative overflow-hidden transition-all duration-300 hover:border-slate-700/50"
            >
              <h3 className="font-display font-bold text-xl mb-8 flex items-center gap-2.5 border-b border-slate-800/10 dark:border-slate-800/50 pb-4">
                <span className="h-2 w-2 rounded-full bg-blue-500" />
                {category.title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-4 rounded-2xl bg-slate-950/5 dark:bg-slate-950/25 border border-transparent hover:border-slate-800/10 dark:hover:border-slate-800/40 transition-all duration-300 group hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${skill.color} text-white`}>
                          <Icon name={skill.icon} size={16} />
                        </div>
                        <span className="font-sans font-semibold text-sm tracking-wide">
                          {skill.name}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-500">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Animated Progress bar */}
                    <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-900 overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Summary checkmarks banner */}
        <div
          className={`rounded-3xl p-6 border mt-12 flex flex-col md:flex-row items-center justify-between gap-6 ${
            isDark
              ? 'bg-slate-900/10 border-slate-850'
              : 'bg-slate-50/50 border-slate-150'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
              <Check size={20} />
            </div>
            <div>
              <p className="font-sans font-semibold text-sm">System Audit Standard Match</p>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Highly optimized algorithms across core banking modules.</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <span className={`px-3.5 py-1.5 rounded-full text-xs font-mono border ${isDark ? 'bg-slate-900/40 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-600'}`}>
              🛡️ ACID Transactions
            </span>
            <span className={`px-3.5 py-1.5 rounded-full text-xs font-mono border ${isDark ? 'bg-slate-900/40 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-600'}`}>
              🚀 Sub-Second Latency
            </span>
            <span className={`px-3.5 py-1.5 rounded-full text-xs font-mono border ${isDark ? 'bg-slate-900/40 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-600'}`}>
              🔗 Standard RESTful Design
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
