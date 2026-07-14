import React, { useEffect, useState } from 'react';
import { Target, Zap, Award, CheckCircle2 } from 'lucide-react';

interface StatsProps {
  isDark: boolean;
}

export default function Stats({ isDark }: StatsProps) {
  // Counters state
  const [experience, setExperience] = useState(0);
  const [projects, setProjects] = useState(0);
  const [techs, setTechs] = useState(0);
  const [dedication, setDedication] = useState(0);

  useEffect(() => {
    // Simple fast interval counters that fire on mount
    const expTarget = 2;
    const projTarget = 15;
    const techTarget = 20;
    const dedicationTarget = 100;

    let expVal = 0;
    let projVal = 0;
    let techVal = 0;
    let dedVal = 0;

    const timer = setInterval(() => {
      let updated = false;

      if (expVal < expTarget) {
        expVal += 1;
        setExperience(expVal);
        updated = true;
      }
      if (projVal < projTarget) {
        projVal += 1;
        setProjects(projVal);
        updated = true;
      }
      if (techVal < techTarget) {
        techVal += 1;
        setTechs(techVal);
        updated = true;
      }
      if (dedVal < dedicationTarget) {
        dedVal += 5;
        setDedication(Math.min(dedVal, dedicationTarget));
        updated = true;
      }

      if (!updated) {
        clearInterval(timer);
      }
    }, 45);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      value: `${experience}+`,
      label: "Years Professional Experience",
      detail: "Full Stack & Enterprise Roles",
      icon: Award,
      color: "from-blue-500 to-indigo-500"
    },
    {
      value: `${projects}+`,
      label: "Enterprise & Web Projects",
      detail: "Shipped Production Builds",
      icon: Target,
      color: "from-purple-500 to-pink-500"
    },
    {
      value: `${techs}+`,
      label: "Technologies Mastered",
      detail: "Backend, Mobile & Frontend",
      icon: Zap,
      color: "from-cyan-500 to-blue-500"
    },
    {
      value: `${dedication}%`,
      label: "Operational Dedication",
      detail: "Agile Sprints & Delivery",
      icon: CheckCircle2,
      color: "from-emerald-500 to-teal-500"
    }
  ];

  return (
    <section className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`rounded-3xl p-8 sm:p-12 border ${
            isDark
              ? 'bg-slate-950/40 border-slate-900/80 backdrop-blur-md'
              : 'bg-white border-slate-100 shadow-xl shadow-slate-100/40 backdrop-blur-md'
          }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x dark:divide-slate-900 divide-slate-100">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center text-center p-4 ${
                  idx > 0 ? 'sm:pl-8' : ''
                }`}
              >
                <div className="mb-4">
                  <stat.icon size={28} className="text-blue-500/80 animate-pulse-slow" />
                </div>
                <div className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 text-transparent bg-clip-text mb-2">
                  {stat.value}
                </div>
                <div className="font-sans font-bold text-sm mb-1">{stat.label}</div>
                <div className={`font-sans text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="font-mono text-xs text-slate-500 uppercase tracking-widest">
              thousands of lines of clean, secure production code written
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
