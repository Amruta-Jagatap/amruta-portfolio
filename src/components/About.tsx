import React from 'react';
import { ShieldCheck, Database, Award, Layers, Sparkles } from 'lucide-react';

interface AboutProps {
  isDark: boolean;
}

export default function About({ isDark }: AboutProps) {
  const highlightCards = [
    {
      title: "Enterprise Solutions",
      description: "Proven expertise designing mission-critical architectures for banks and cooperatives, ensuring zero data discrepancies.",
      icon: ShieldCheck,
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      title: "Scalable Databases",
      description: "Skilled in schema indexing, transaction safeguards, and general performance Tuning in high-throughput database ecosystems.",
      icon: Database,
      color: "text-cyan-500",
      bg: "bg-cyan-500/10"
    },
    {
      title: "Full-Stack Versatility",
      description: "Seamless transitions between robust Java/PHP APIs, fluid React client hubs, and cross-platform Flutter engines.",
      icon: Layers,
      color: "text-purple-500",
      bg: "bg-purple-500/10"
    },
    {
      title: "Clean Code Standard",
      description: "Strict adherence to DRY principles, modular TypeScript definitions, secure OAuth integrations, and automated pipelines.",
      icon: Award,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10"
    }
  ];

  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-500 mb-4">
            <Sparkles size={14} className="animate-pulse" />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Expertise & Vision</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-6">
            Engineering Secure, Scalable <span className="text-gradient bg-gradient-to-r from-blue-500 to-purple-500">Enterprise Applications</span>
          </h2>
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            I bridge the gap between complex banking ledger requirements and intuitive, lightning-fast digital interfaces.
          </p>
        </div>

        {/* Story Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Main Professional Bio Card */}
          <div
            className="lg:col-span-7 glass p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between"
          >
            {/* Visual background noise */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full filter blur-3xl pointer-events-none" />
            
            <div className="space-y-6">
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight">
                Empowering Business Operations via Technology
              </h3>
              <p className={`text-sm sm:text-base leading-relaxed font-normal ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                As a software engineer specializing in core financial services and enterprise solutions, my mission is to deliver bulletproof software structures. I focus on developing codebases that handle heavy computational burdens gracefully, whether that means managing microfinance client accounts, inventory logistics for agriculture cooperatives, or transaction-routing REST APIs.
              </p>
              <p className={`text-sm sm:text-base leading-relaxed font-normal ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Having engineered the core backbones of a comprehensive Core Banking System, I understand that software is more than lines of code—it represents business trust, transactional integrity, and visual accessibility. I maintain rigorous standards across git flows, schema optimizations, and cross-platform UI architectures.
              </p>
            </div>

            <div className="pt-8 flex flex-wrap gap-4 items-center border-t border-slate-800/10 dark:border-slate-850 mt-8">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-500 animate-ping" />
                <span className={`text-xs font-mono font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  Specialization: Core Banking, ERP, APIs, Mobile
                </span>
              </div>
            </div>
          </div>

          {/* Quick Fact Banner Column */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            <div
              className="glass p-8 flex-1 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full filter blur-2xl pointer-events-none" />
              <h4 className="font-display font-bold text-lg mb-3">Enterprise Ledger Accuracy</h4>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Developed calculations for accounts, savings plans, loan amortizations, and audits. Designed structures mapping complex real-world cooperative processes into reliable backend services.
              </p>
            </div>

            <div
              className="glass p-8 flex-1 relative overflow-hidden"
            >
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/5 rounded-full filter blur-2xl pointer-events-none" />
              <h4 className="font-display font-bold text-lg mb-3">Cross-Platform Synchronization</h4>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Created secure mobile companions for field agents to execute and compile audits. Implemented local caches and background syncing techniques to withstand unstable field networks.
              </p>
            </div>
          </div>
        </div>

        {/* Highlighting Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlightCards.map((card, idx) => (
            <div
              key={card.title}
              className="glass p-6 flex flex-col gap-4 group transition-all duration-300 hover:scale-[1.02] hover:border-slate-700/50"
            >
              <div className={`p-3.5 rounded-xl w-fit ${card.bg} ${card.color} transition-transform duration-300 group-hover:scale-115`}>
                <card.icon size={22} />
              </div>
              <div>
                <h4 className="font-display font-bold text-base mb-1.5">{card.title}</h4>
                <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
