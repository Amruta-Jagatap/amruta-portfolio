import React, { useState } from 'react';
import { TESTIMONIALS } from '../data';
import { ChevronLeft, ChevronRight, Quote, Sparkles, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TestimonialsProps {
  isDark: boolean;
}

export default function Testimonials({ isDark }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const activeTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-[40%] right-[-10%] w-[350px] h-[350px] bg-purple-600/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-500 mb-4">
            <Sparkles size={14} />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Trusted Results</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-6">
            Executive <span className="text-gradient bg-gradient-to-r from-blue-500 to-purple-500">Endorsements</span>
          </h2>
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Direct feedback from product directors, architects, and CTOs validating my project excellence.
          </p>
        </div>

        {/* Carousel Slider */}
        <div className="relative">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="glass p-8 sm:p-12 relative overflow-hidden flex flex-col justify-between"
            >
              {/* Massive back quote icon */}
              <div className="absolute -top-4 -right-4 opacity-[0.03] dark:opacity-[0.06] text-blue-500 pointer-events-none">
                <Quote size={200} />
              </div>

              <div>
                <Quote size={32} className="text-blue-500 mb-6 shrink-0" />
                <p className={`text-sm sm:text-base lg:text-lg leading-relaxed font-normal italic mb-8 relative z-10 ${
                  isDark ? 'text-slate-200' : 'text-slate-700'
                }`}>
                  "{activeTestimonial.feedback}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-slate-800/10 dark:border-slate-800/60 pt-6">
                <div className="flex items-center gap-4">
                  {activeTestimonial.avatar ? (
                    <img
                      src={activeTestimonial.avatar}
                      alt={activeTestimonial.name}
                      className="h-14 w-14 rounded-full border border-blue-500/35 object-cover shadow-md"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="h-14 w-14 rounded-full border border-blue-500/35 bg-blue-500/10 flex items-center justify-center shadow-md shrink-0">
                      <User size={22} className="text-blue-500" />
                    </div>
                  )}
                  <div>
                    <h4 className="font-display font-extrabold text-base sm:text-lg tracking-tight">
                      {activeTestimonial.name}
                    </h4>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mt-0.5`}>
                      {activeTestimonial.role} &mdash; <span className="text-blue-500 font-semibold">{activeTestimonial.company}</span>
                    </p>
                  </div>
                </div>

                {/* Manual indicators */}
                {TESTIMONIALS.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrev}
                      className={`p-2.5 rounded-xl border cursor-pointer transition-all ${
                        isDark
                          ? 'bg-slate-900/40 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                      }`}
                      aria-label="Previous Testimonial"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    
                    <div className="flex gap-1.5 px-3">
                      {TESTIMONIALS.map((t, idx) => (
                        <span
                          key={t.id}
                          onClick={() => setCurrentIndex(idx)}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            currentIndex === idx ? 'w-6 bg-blue-500' : 'w-1.5 bg-slate-400/30'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      onClick={handleNext}
                      className={`p-2.5 rounded-xl border cursor-pointer transition-all ${
                        isDark
                          ? 'bg-slate-900/40 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                      }`}
                      aria-label="Next Testimonial"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </div>

            </motion.div>
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
