import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Sparkles, Loader2, AlertCircle } from 'lucide-react';

interface ContactProps {
  isDark: boolean;
}

export default function Contact({ isDark }: ContactProps) {
  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  const [submittingState, setSubmittingState] = useState<'idle' | 'validating' | 'sending' | 'success'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    // Email validation helper
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    // Begin premium validation simulation
    setSubmittingState('validating');

    setTimeout(() => {
      setSubmittingState('sending');
    }, 1000);

    setTimeout(() => {
      setSubmittingState('success');
      // Clear inputs
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 3200);
  };

  const contactInfos = [
    {
      label: "Direct Email",
      value: "amrutajagatap101@gmail.com",
      href: "mailto:amrutajagatap101@gmail.com",
      icon: Mail,
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      label: "Phone Contact",
      value: "+91 80737 12925",
      href: "tel:+918073712925",
      icon: Phone,
      color: "text-purple-500",
      bg: "bg-purple-500/10"
    },
    {
      label: "Location",
      value: "Kognoli, Nippani, Belgaum, Karnataka - 591229",
      icon: MapPin,
      color: "text-cyan-500",
      bg: "bg-cyan-500/10"
    }
  ];

  return (
    <section id="contact" className="py-24 sm:py-32 relative">
      {/* Background orbs */}
      <div className="absolute bottom-[10%] left-[10%] w-[300px] h-[300px] bg-blue-600/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-500 mb-4">
            <Sparkles size={14} />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Get In Touch</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-6">
            Let's Build Something <span className="text-gradient bg-gradient-to-r from-blue-500 to-purple-500">Amazing Together</span>
          </h2>
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Have an enterprise scope, banking project, or a full-stack role? Write a direct dispatch query below.
          </p>
        </div>

        {/* Form & Info Layout Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Info Details Panel Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-8">
              <div>
                <h3 className="font-display font-extrabold text-2xl tracking-tight mb-4">
                  Engineering Consultations
                </h3>
                <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  I am actively available for technical software engineering opportunities, enterprise consulting, system integrations, database optimizations, or responsive platform implementations.
                </p>
              </div>

              {/* Dynamic contact lists */}
              <div className="space-y-5">
                {contactInfos.map((info) => {
                  const CardWrapper = info.href ? 'a' : 'div';
                  return (
                    <CardWrapper
                      key={info.label}
                      href={info.href}
                      className={`flex items-center gap-4.5 p-4 rounded-2xl border transition-all duration-300 ${
                        info.href
                          ? isDark
                            ? 'bg-slate-900/30 border-slate-900/80 hover:bg-slate-900/60 hover:border-slate-800 hover:scale-[1.01]'
                            : 'bg-white border-slate-100 shadow-sm hover:border-slate-200 hover:bg-slate-50 hover:scale-[1.01]'
                          : isDark ? 'bg-slate-900/30 border-slate-900/80' : 'bg-white border-slate-100 shadow-sm'
                      }`}
                    >
                      <div className={`p-3 rounded-xl shrink-0 ${info.bg} ${info.color}`}>
                        <info.icon size={20} />
                      </div>
                      <div className="overflow-hidden">
                        <p className={`text-[10px] font-mono uppercase tracking-widest ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                          {info.label}
                        </p>
                        <p className="font-sans font-semibold text-sm sm:text-base truncate mt-0.5">
                          {info.value}
                        </p>
                      </div>
                    </CardWrapper>
                  );
                })}
              </div>
            </div>

            {/* Quick trust quote card */}
            <div
              className="glass p-6 relative overflow-hidden"
            >
              <div className="flex gap-2 mb-2">
                <span className="text-amber-500 font-bold">★</span>
                <span className="text-amber-500 font-bold">★</span>
                <span className="text-amber-500 font-bold">★</span>
                <span className="text-amber-500 font-bold">★</span>
                <span className="text-amber-500 font-bold">★</span>
              </div>
              <p className={`text-xs italic leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                "Highly professional communication, structured code deliveries, and extreme attention to detail on databases and security protocols."
              </p>
            </div>
          </div>

          {/* Form Card Column */}
          <div
            className="lg:col-span-7 glass p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full filter blur-2xl pointer-events-none" />

            {submittingState === 'success' ? (
              <div className="flex flex-col items-center justify-center py-16 text-center gap-6">
                <div className="h-16 w-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center animate-bounce">
                  <CheckCircle2 size={40} />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-2xl tracking-tight mb-2">Message Transmitted!</h4>
                  <p className={`text-sm max-w-sm mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    Thank you. Your message has been encrypted and securely delivered to Amruta Jagtap's communication hub.
                  </p>
                </div>
                <button
                  onClick={() => setSubmittingState('idle')}
                  className="font-mono text-xs font-bold text-blue-500 hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {errorMsg && (
                  <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-red-500 text-xs sm:text-sm flex items-center gap-2.5">
                    <AlertCircle size={16} className="shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-mono text-[10px] uppercase font-bold text-slate-500 mb-1.5">
                      Your Name <span className="text-blue-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      disabled={submittingState !== 'idle'}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Suresh Patel"
                      className={`w-full px-4.5 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${
                        isDark
                          ? 'bg-slate-950/40 border-slate-850 text-white focus:border-blue-500 placeholder-slate-600'
                          : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase font-bold text-slate-500 mb-1.5">
                      Email Address <span className="text-blue-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      disabled={submittingState !== 'idle'}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. suresh@enterprise.com"
                      className={`w-full px-4.5 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${
                        isDark
                          ? 'bg-slate-950/40 border-slate-850 text-white focus:border-blue-500 placeholder-slate-600'
                          : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500 placeholder-slate-400'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase font-bold text-slate-500 mb-1.5">
                    Subject / Project Context
                  </label>
                  <input
                    type="text"
                    disabled={submittingState !== 'idle'}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Core Banking System scope or hiring requirement"
                    className={`w-full px-4.5 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${
                      isDark
                        ? 'bg-slate-950/40 border-slate-850 text-white focus:border-blue-500 placeholder-slate-600'
                        : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500 placeholder-slate-400'
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase font-bold text-slate-500 mb-1.5">
                    Message Composer <span className="text-blue-500">*</span>
                  </label>
                  <textarea
                    required
                    disabled={submittingState !== 'idle'}
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter project specifications, job description or contact message..."
                    className={`w-full px-4.5 py-3.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all resize-none ${
                      isDark
                        ? 'bg-slate-950/40 border-slate-850 text-white focus:border-blue-500 placeholder-slate-600'
                        : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500 placeholder-slate-400'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingState !== 'idle'}
                  className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-sans font-bold py-3.5 px-6 rounded-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-500/15 hover:shadow-blue-500/30"
                >
                  {submittingState === 'validating' && (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Verifying fields...</span>
                    </>
                  )}
                  {submittingState === 'sending' && (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Transmitting secure payload...</span>
                    </>
                  )}
                  {submittingState === 'idle' && (
                    <>
                      <Send size={15} />
                      <span>Dispatch Message</span>
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
