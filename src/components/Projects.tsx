import React, { useState } from 'react';
import { PROJECTS } from '../data';
import Icon from './Icon';
import { ExternalLink, Github, Sparkles, Check, Play, RefreshCw, Calculator, Landmark, ShieldCheck } from 'lucide-react';

interface ProjectsProps {
  isDark: boolean;
}

export default function Projects({ isDark }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  // Playground state for Core Banking simulator
  const [playgroundTab, setPlaygroundTab] = useState<'loan' | 'collector' | 'audit'>('loan');
  const [loanAmount, setLoanAmount] = useState<number>(100000);
  const [loanTenure, setLoanTenure] = useState<number>(12);
  const [loanInterest, setLoanInterest] = useState<number>(9.5);
  
  const [collectingState, setCollectingState] = useState<'idle' | 'collecting' | 'success'>('idle');
  const [collectingLogs, setCollectingLogs] = useState<string[]>([]);
  
  const [auditState, setAuditState] = useState<'idle' | 'auditing' | 'complete'>('idle');
  const [auditReport, setAuditReport] = useState<{ balanced: boolean; totalMembers: number; accountsBalanced: number; status: string } | null>(null);

  // Filter project lists
  const categories = ['All', 'Enterprise', 'Backend', 'Frontend', 'Mobile', 'IoT'];
  
  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(proj => proj.category.toLowerCase() === activeCategory.toLowerCase());

  // Calculations for playground
  const calculateEMI = () => {
    const P = loanAmount;
    const r = (loanInterest / 12) / 100;
    const n = loanTenure;
    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - P;
    return {
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment)
    };
  };

  const runFieldCollectionSimulator = () => {
    if (collectingState === 'collecting') return;
    setCollectingState('collecting');
    setCollectingLogs([
      "Initializing Field agent session...",
      "Syncing offline cached reports..."
    ]);

    setTimeout(() => {
      setCollectingLogs(prev => [...prev, "Querying client metadata: Suresh Patel (#M4821)..."]);
    }, 600);

    setTimeout(() => {
      setCollectingLogs(prev => [...prev, "Dispatching REST POST `/api/v1/collections/collect`..."]);
    }, 1200);

    setTimeout(() => {
      setCollectingLogs(prev => [...prev, "Server authenticated Suresh Patel balance validation..."]);
    }, 1800);

    setTimeout(() => {
      setCollectingLogs(prev => [...prev, "Ledger Entry balanced: DEBIT Suresh Patel | CREDIT Deposit Ledger."]);
    }, 2400);

    setTimeout(() => {
      setCollectingLogs(prev => [...prev, "SMS transactional invoice dispatched successfully."]);
      setCollectingState('success');
    }, 3000);
  };

  const runAuditLedgerSimulator = () => {
    if (auditState === 'auditing') return;
    setAuditState('auditing');
    setAuditReport(null);

    setTimeout(() => {
      setAuditState('complete');
      setAuditReport({
        balanced: true,
        totalMembers: 14205,
        accountsBalanced: 14205,
        status: "ACID Ledger balance verified with zero deviations."
      });
    }, 1800);
  };

  const emiData = calculateEMI();

  return (
    <section id="projects" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Dynamic glow decor */}
      <div className="absolute top-[10%] left-[-10%] w-[400px] h-[400px] bg-blue-600/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-500 mb-4">
            <Sparkles size={14} />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Showcase Portfolios</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-6">
            Featured <span className="text-gradient bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500">Creations</span>
          </h2>
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            A selection of production-grade platforms, accounting pipelines, and smart IoT structures.
          </p>
        </div>

        {/* Flagship Hero Project Area */}
        <div className="mb-24">
          <div className="mb-8 flex items-center gap-2">
            <div className="h-2 w-8 rounded-full bg-blue-500" />
            <span className="font-mono text-xs font-bold text-blue-500 uppercase tracking-widest">Flagship Software</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Flagship Info */}
            <div className="lg:col-span-5 glass p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full filter blur-2xl" />
              
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/10 font-mono text-xs font-bold uppercase mb-6">
                  <Landmark size={12} />
                  <span>Enterprise Banking Solution</span>
                </div>
                
                <h3 className="font-display font-extrabold text-3xl tracking-tight mb-4">
                  🏦 Core Banking System
                </h3>
                
                <p className={`text-sm sm:text-base leading-relaxed mb-6 font-normal ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  Designed for co-operatives and microfinance centers, this ledger balances accounts, memberships, loan amortization indices, and field agent transactional coordinates. Shipped with fully offline-first companion mobile applications.
                </p>

                <div className="space-y-3.5 mb-8">
                  <h4 className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Key Accomplishments</h4>
                  <div className="flex items-start gap-2.5">
                    <div className="h-5 w-5 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} />
                    </div>
                    <span className={`text-xs sm:text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>Double-entry ledger with automated balance sheets</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="h-5 w-5 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} />
                    </div>
                    <span className={`text-xs sm:text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>Flexible dynamic loan scheduler with customized interest rates</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="h-5 w-5 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} />
                    </div>
                    <span className={`text-xs sm:text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>Flutter mobile companion syncing offline queue collection logs</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold text-slate-500 uppercase tracking-widest mb-3.5">Deployment Stack</h4>
                <div className="flex flex-wrap gap-1.5">
                  {["PHP", "Flutter", "MySQL", "REST APIs", "Laravel", "Bootstrap", "JavaScript"].map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1 rounded-lg font-mono text-xs font-semibold ${
                        isDark ? 'bg-slate-950/60 text-slate-300 border border-slate-900/80' : 'bg-slate-50 text-slate-600 border border-slate-200'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Flagship Dynamic Interactive Playground */}
            <div className="lg:col-span-7 glass flex flex-col overflow-hidden">
              
              {/* Play tab controls */}
              <div className="flex border-b border-slate-800/10 dark:border-slate-850 bg-slate-100/50 dark:bg-slate-950/40 p-2.5 gap-2">
                <button
                  onClick={() => setPlaygroundTab('loan')}
                  className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-sans text-xs font-bold tracking-wide transition-all cursor-pointer ${
                    playgroundTab === 'loan'
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/15'
                      : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Calculator size={14} />
                  <span className="hidden sm:inline">Loan Calculator</span>
                </button>
                <button
                  onClick={() => setPlaygroundTab('collector')}
                  className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-sans text-xs font-bold tracking-wide transition-all cursor-pointer ${
                    playgroundTab === 'collector'
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/15'
                      : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Play size={14} />
                  <span className="hidden sm:inline">Field Collector Simulator</span>
                </button>
                <button
                  onClick={() => setPlaygroundTab('audit')}
                  className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-sans text-xs font-bold tracking-wide transition-all cursor-pointer ${
                    playgroundTab === 'audit'
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/15'
                      : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <RefreshCw size={14} />
                  <span className="hidden sm:inline">ACID Ledger Audit</span>
                </button>
              </div>

              {/* Tab Workspace content */}
              <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between">
                
                {/* 1. Loan Calculator */}
                {playgroundTab === 'loan' && (
                  <div className="space-y-6 flex-1">
                    <div>
                      <h4 className="font-display font-bold text-lg mb-1.5">Interactive Loan Planner Core</h4>
                      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Simulating backend interest calculation algorithms based on amortization formulas.</p>
                    </div>

                    <div className="space-y-5">
                      <div>
                        <div className="flex justify-between font-mono text-xs font-bold mb-1.5">
                          <span>Principal Amount</span>
                          <span className="text-blue-500">₹{loanAmount.toLocaleString('en-IN')}</span>
                        </div>
                        <input
                          type="range"
                          min="10000"
                          max="500000"
                          step="10000"
                          value={loanAmount}
                          onChange={(e) => setLoanAmount(Number(e.target.value))}
                          className="w-full accent-blue-500 h-2 rounded-lg bg-slate-200 dark:bg-slate-900 cursor-pointer"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <div className="flex justify-between font-mono text-xs font-bold mb-1.5">
                            <span>Tenure (Months)</span>
                            <span className="text-purple-500">{loanTenure} Months</span>
                          </div>
                          <input
                            type="range"
                            min="6"
                            max="60"
                            step="6"
                            value={loanTenure}
                            onChange={(e) => setLoanTenure(Number(e.target.value))}
                            className="w-full accent-purple-500 h-2 rounded-lg bg-slate-200 dark:bg-slate-900 cursor-pointer"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between font-mono text-xs font-bold mb-1.5">
                            <span>Interest Rate (%)</span>
                            <span className="text-cyan-500">{loanInterest}% p.a.</span>
                          </div>
                          <input
                            type="range"
                            min="5"
                            max="20"
                            step="0.5"
                            value={loanInterest}
                            onChange={(e) => setLoanInterest(Number(e.target.value))}
                            className="w-full accent-cyan-500 h-2 rounded-lg bg-slate-200 dark:bg-slate-900 cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Results Box */}
                    <div className={`p-5 rounded-2xl border ${isDark ? 'bg-slate-950/80 border-slate-900' : 'bg-white border-slate-200'} grid grid-cols-3 gap-4 text-center`}>
                      <div>
                        <p className={`text-[10px] font-mono uppercase tracking-widest ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Monthly EMI</p>
                        <p className="font-display font-extrabold text-base sm:text-xl text-blue-500 mt-1">₹{emiData.emi.toLocaleString('en-IN')}</p>
                      </div>
                      <div>
                        <p className={`text-[10px] font-mono uppercase tracking-widest ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Interest Cost</p>
                        <p className="font-display font-extrabold text-base sm:text-xl text-purple-500 mt-1">₹{emiData.totalInterest.toLocaleString('en-IN')}</p>
                      </div>
                      <div>
                        <p className={`text-[10px] font-mono uppercase tracking-widest ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Total Flow</p>
                        <p className="font-display font-extrabold text-base sm:text-xl text-cyan-500 mt-1">₹{emiData.totalPayment.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Field Collector Simulator */}
                {playgroundTab === 'collector' && (
                  <div className="space-y-5 flex-1">
                    <div>
                      <h4 className="font-display font-bold text-lg mb-1.5">Flutter companion Field Collection Simulation</h4>
                      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Mimicking dynamic field database synchronization pipeline.</p>
                    </div>

                    {/* Terminal Window */}
                    <div className="rounded-2xl bg-black text-emerald-400 p-5 font-mono text-xs h-44 overflow-y-auto border border-slate-900 flex flex-col gap-1.5 scrollbar-thin shadow-inner">
                      {collectingLogs.length === 0 ? (
                        <p className="text-slate-500 italic">Waiting to dispatch mock transaction...</p>
                      ) : (
                        collectingLogs.map((log, idx) => (
                          <div key={idx} className="flex gap-2">
                            <span className="text-slate-600 font-bold">&gt;</span>
                            <span>{log}</span>
                          </div>
                        ))
                      )}
                    </div>

                    <button
                      onClick={runFieldCollectionSimulator}
                      disabled={collectingState === 'collecting'}
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-sans font-bold py-3 px-5 rounded-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <Play size={14} />
                      <span>{collectingState === 'collecting' ? 'Executing API Post...' : 'Initiate Field Collection Entry'}</span>
                    </button>
                  </div>
                )}

                {/* 3. ACID Ledger Audit */}
                {playgroundTab === 'audit' && (
                  <div className="space-y-6 flex-1">
                    <div>
                      <h4 className="font-display font-bold text-lg mb-1.5">Automated Double-Entry Audit Verification</h4>
                      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Initiating verification algorithms to audit and match overall ledger sheets.</p>
                    </div>

                    {auditState === 'idle' && (
                      <div className="text-center py-6">
                        <p className={`text-sm mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Click below to trigger a complete verification of all members and active accounting charts.</p>
                        <button
                          onClick={runAuditLedgerSimulator}
                          className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-white font-mono text-xs font-bold px-5 py-3 rounded-xl cursor-pointer hover:-translate-y-0.5 transition-all"
                        >
                          <RefreshCw size={13} className="animate-spin-slow" />
                          <span>Run Complete Ledger Audit</span>
                        </button>
                      </div>
                    )}

                    {auditState === 'auditing' && (
                      <div className="flex flex-col items-center justify-center py-8 gap-4">
                        <RefreshCw size={36} className="animate-spin text-blue-500" />
                        <span className="font-mono text-xs text-blue-500 animate-pulse">Hashing general ledgers & comparing offsets...</span>
                      </div>
                    )}

                    {auditState === 'complete' && auditReport && (
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 w-fit">
                          <ShieldCheck size={16} />
                          <span className="font-mono text-xs font-extrabold uppercase">Audit Balanced Successfully</span>
                        </div>
                        <div className={`p-4 rounded-xl border ${isDark ? 'bg-slate-950/40 border-slate-900' : 'bg-white border-slate-150'} grid grid-cols-2 gap-4 font-mono text-xs`}>
                          <div>
                            <span className="text-slate-400">Database Records:</span>
                            <p className="font-bold font-sans text-base text-white mt-1">{auditReport.totalMembers} Members</p>
                          </div>
                          <div>
                            <span className="text-slate-400">Accounts Audited:</span>
                            <p className="font-bold font-sans text-base text-white mt-1">{auditReport.accountsBalanced} Balanced</p>
                          </div>
                        </div>
                        <p className="font-mono text-[10px] text-slate-500 tracking-wide text-center">{auditReport.status}</p>
                      </div>
                    )}
                  </div>
                )}

                <div className="border-t border-slate-800/10 dark:border-slate-850 pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">Interactive API Gateway Sandbox</span>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>

        {/* Categories filters for secondary projects */}
        <div className="mb-12">
          <div className="mb-8 flex items-center gap-2">
            <div className="h-2 w-8 rounded-full bg-purple-500" />
            <span className="font-mono text-xs font-bold text-purple-500 uppercase tracking-widest">Other Project Collections</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl font-sans text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                    : isDark
                    ? 'bg-slate-900/40 border border-slate-850 text-slate-400 hover:text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-950 shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Secondary Project Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj) => {
            // Skip Core Banking here since it's already highlighted
            if (proj.isHero) return null;
            return (
              <div
                key={proj.id}
                className="glass p-6 sm:p-8 flex flex-col justify-between group transition-all duration-300 hover:scale-[1.02] hover:border-slate-700/50"
              >
                <div>
                  {/* Category chip & top icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-bold uppercase border ${
                      isDark ? 'bg-slate-950/60 border-slate-900 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}>
                      {proj.category}
                    </span>
                    <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500">
                      <Icon name={proj.icon} size={18} />
                    </div>
                  </div>

                  <h4 className="font-display font-extrabold text-lg sm:text-xl tracking-tight mb-2 group-hover:text-blue-500 transition-colors">
                    {proj.title}
                  </h4>
                  <p className={`font-sans text-xs font-semibold text-blue-500 mb-3.5`}>
                    {proj.subtitle}
                  </p>
                  <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {proj.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {proj.techStack.map((tech) => (
                      <span
                        key={tech}
                        className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-semibold ${
                          isDark ? 'bg-slate-950/50 text-slate-400' : 'bg-slate-50 text-slate-600 border border-slate-200'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Features popup list */}
                  <div className="border-t border-slate-800/10 dark:border-slate-850 pt-4 flex flex-col gap-1.5 mb-5">
                    {proj.features.slice(0, 3).map((feat, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Check size={11} className="text-emerald-500 shrink-0" />
                        <span className={`text-[11px] truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
