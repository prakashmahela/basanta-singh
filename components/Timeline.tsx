import React from 'react';
import { MILESTONES } from '../constants';
import { Milestone } from '../types';

interface TimelineProps {
  onSelect: (milestone: Milestone) => void;
}

const JOURNEY_PALETTE = [
  { 
    accent: '#D4AF37',
    textColor: '!text-white',
    subTextColor: '!text-white/90',
    iconBg: 'rgba(255,255,255,0.15)',
    arrowBg: 'rgba(255,255,255,0.1)',
  },
  { 
    accent: '#38BDF8',
    textColor: '!text-white',
    subTextColor: '!text-white/90',
    iconBg: 'rgba(255,255,255,0.15)',
    arrowBg: 'rgba(255,255,255,0.1)',
  },
  { 
    accent: '#10B981',
    textColor: '!text-white',
    subTextColor: '!text-white/90',
    iconBg: 'rgba(255,255,255,0.15)',
    arrowBg: 'rgba(255,255,255,0.1)',
  },
  { 
    accent: '#8B5CF6',
    textColor: '!text-white',
    subTextColor: '!text-white/90',
    iconBg: 'rgba(255,255,255,0.15)',
    arrowBg: 'rgba(255,255,255,0.1)',
  },
  { 
    accent: '#F43F5E',
    textColor: '!text-white',
    subTextColor: '!text-white/90',
    iconBg: 'rgba(255,255,255,0.15)',
    arrowBg: 'rgba(255,255,255,0.1)',
  },
];

const Timeline: React.FC<TimelineProps> = ({ onSelect }) => {
  return (
    <section id="timeline" className="section-timeline bg-grain py-24 md:py-32 bg-brand-black relative overflow-hidden transition-all duration-1000">
      {/* Dynamic Background Mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[60%] h-[60%] bg-brand-gold/5 rounded-full blur-[150px] opacity-20"></div>
        <div className="absolute bottom-0 right-0 w-[40%] h-[40%] bg-brand-gold/5 rounded-full blur-[120px] opacity-10"></div>
        
        {/* Parallax Background Marker */}
        <div className="absolute top-0 left-10 text-[20vw] font-serif italic opacity-[0.02] text-brand-text select-none parallax-element">
          History
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24 md:mb-32">
          <div className="text-brand-gold font-black tracking-[1em] uppercase text-[9px] mb-6 animate-pulse">Historical Directives</div>
          <h3 className="text-6xl md:text-[8rem] font-bold text-brand-text tracking-tighter leading-none transition-colors duration-700">
            The <span className="serif text-brand-gold font-light">Journey.</span>
          </h3>
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent mx-auto mt-12"></div>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-gold/0 via-brand-gold/20 to-brand-gold/0 hidden md:block"></div>

          <div className="space-y-4 md:space-y-4">
            {MILESTONES.map((milestone, index) => {
              const palette = JOURNEY_PALETTE[index % JOURNEY_PALETTE.length];
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={index} 
                  className={`flex flex-col md:flex-row items-center justify-between group relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  } animate-in fade-in slide-in-from-bottom-12 duration-1000`}
                  style={{ animationDelay: `${index * 200}ms`, animationFillMode: 'both' }}
                >
                  <div 
                    onClick={() => onSelect(milestone)}
                    className={`w-full md:w-[32%] animated-border-wrapper rounded-[1.5rem] md:rounded-[2rem] transform transition-all duration-1000 hover:-translate-y-4 cursor-pointer premium-hover-lift shadow-2xl shadow-black/40`}
                    style={{ '--accent-color': palette.accent } as React.CSSProperties}
                  >
                    <div 
                      className="animated-border-content relative p-6 md:p-8 overflow-hidden rounded-[1.5rem] md:rounded-[2rem] transition-all duration-1000 border-none"
                      style={{ backgroundColor: palette.accent }}
                    >
                      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000 bg-gradient-to-br from-white/20 via-transparent to-black/10"></div>
                      <div className="relative z-10">
                        <div className="flex items-start justify-between mb-6">
                          <div>
                            <span className={`font-anton text-2xl md:text-4xl tracking-widest leading-none block mb-1 ${palette.textColor} transition-colors duration-700`}>
                              {milestone.year}
                            </span>
                            <div className="h-0.5 w-8 group-hover:w-16 transition-all duration-1000 bg-current opacity-40"></div>
                          </div>
                          <div 
                            className="p-3 rounded-xl border border-current shadow-xl group-hover:rotate-12 group-hover:scale-110 transition-all duration-700"
                            style={{ backgroundColor: palette.iconBg }}
                          >
                            {React.cloneElement(milestone.icon as React.ReactElement<any>, { className: `w-4 h-4 ${palette.textColor}` })}
                          </div>
                        </div>
                        <h4 className={`text-lg md:text-xl font-bold mb-3 tracking-tighter uppercase ${palette.textColor}`}>
                          {milestone.title}
                        </h4>
                        <p className={`text-[10px] md:text-xs leading-relaxed font-light mb-6 ${palette.subTextColor}`}>
                          {milestone.description}
                        </p>
                        <div className="pt-4 border-t border-current/10 flex items-center justify-between">
                           <span className={`text-[8px] font-black uppercase tracking-[0.5em] opacity-60 ${palette.textColor}`}>Repository</span>
                           <div className={`w-8 h-8 rounded-full border border-current/20 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-white/20 ${palette.textColor}`} style={{ backgroundColor: palette.arrowBg }}>
                             <span className="text-base">→</span>
                           </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative flex items-center justify-center h-16 w-16 md:h-20 md:w-20 z-20 my-4 md:my-0">
                    <div className="absolute inset-0 bg-brand-gold/10 rounded-full blur-2xl animate-pulse"></div>
                    <div className="w-2 h-2 md:w-3 md:h-3 rounded-full z-30 shadow-[0_0_30px_rgba(212,175,55,0.8)] transition-all duration-1000 group-hover:scale-150" style={{ backgroundColor: palette.accent }}></div>
                    <div className="absolute w-10 h-10 md:w-14 md:h-14 border border-brand-gold/20 rounded-full animate-pulse-slow" style={{ borderColor: `${palette.accent}30` }}></div>
                    <div className="absolute w-16 h-16 md:w-24 md:h-24 border border-brand-gold/5 rounded-full" style={{ borderColor: `${palette.accent}10` }}></div>
                  </div>
                  <div className="hidden md:block w-[32%]"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;