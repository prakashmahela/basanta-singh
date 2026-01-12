import React from 'react';
import { INITIATIVES } from '../constants';
import { ArrowUpRight } from 'lucide-react';
import { Initiative } from '../types';

interface InitiativesProps {
  onSelect: (initiative: Initiative) => void;
}

const getRichInitiativeBg = (accent: string) => {
  const darkBgMap: Record<string, string> = {
    '#c5a059': 'linear-gradient(165deg, #1a160f 0%, #04080f 100%)',
    '#10b981': 'linear-gradient(165deg, #061a14 0%, #04080f 100%)',
    '#6366f1': 'linear-gradient(165deg, #0f102a 0%, #04080f 100%)',
    '#FF9933': 'linear-gradient(165deg, #1a0f06 0%, #04080f 100%)',
  };
  return darkBgMap[accent] || `linear-gradient(165deg, ${accent}20 0%, #04080f 100%)`;
};

const Initiatives: React.FC<InitiativesProps> = ({ onSelect }) => {
  return (
    <section id="initiatives" className="section-initiatives bg-grain py-24 bg-brand-black border-t border-brand-dark/10 transition-all duration-1000 relative overflow-hidden">
      {/* Decorative Floating Symbols */}
      <div className="absolute top-10 right-20 text-8xl font-serif opacity-[0.02] text-brand-gold select-none parallax-element">
        &loz;
      </div>
      <div className="absolute bottom-20 left-10 text-8xl font-serif opacity-[0.02] text-brand-gold select-none parallax-element">
        &dagger;
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-start items-start mb-24 space-y-8 md:space-y-0 gap-12 md:gap-32">
          <div className="max-w-2xl text-left">
            <div className="text-brand-gold font-black tracking-[0.6em] uppercase text-[10px] mb-6 animate-pulse">Strategic Initiatives</div>
            <h3 className="text-5xl md:text-7xl font-extrabold text-brand-text leading-[0.8] tracking-tighter transition-colors">
              Operational <span className="text-brand-gold font-light">Directives.</span>
            </h3>
          </div>
          <div className="flex flex-col items-start">
            <p className="text-brand-slate max-w-sm text-lg md:text-xl font-light leading-relaxed border-l-2 border-brand-gold pl-8 transition-colors text-left">
              "Catalyzing structural change through <span className="text-brand-text font-bold">sovereign infrastructure</span> across the frontier districts."
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 perspective-2000">
          {INITIATIVES.map((item, i) => (
            <div 
              key={item.id} 
              onClick={() => onSelect(item)}
              className="group relative cursor-pointer"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div 
                className="absolute inset-0 rounded-[1.5rem] md:rounded-[2rem] transition-all duration-700 opacity-0 group-hover:opacity-100 blur-3xl -z-10 translate-y-8"
                style={{ backgroundColor: `${item.accent}20` }}
              ></div>

              <div 
                className="initiative-premium-surface relative h-full flex flex-col rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border border-white/[0.05] transition-all duration-1000 group-hover:border-white/20"
                style={{ 
                  '--accent-color': item.accent || '#c5a059',
                  background: getRichInitiativeBg(item.accent || '#c5a059'),
                  transformStyle: 'preserve-3d',
                } as React.CSSProperties}
              >
                <div className="absolute inset-0 pointer-events-none z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 overflow-hidden">
                  <div className="absolute -inset-[100%] bg-[linear-gradient(110deg,transparent_40%,rgba(255,255,255,0.08)_50%,transparent_60%)] group-hover:animate-specular-flow"></div>
                </div>

                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-1000 pointer-events-none overflow-hidden">
                  <img src={item.image} alt="" className="w-full h-full object-cover scale-125 group-hover:scale-100 transition-transform duration-[1500ms] ease-out" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                </div>

                <div className="p-6 md:p-8 flex flex-col justify-between h-full min-h-[240px] md:min-h-[280px] relative z-30" style={{ transform: 'translateZ(20px)' }}>
                  <div 
                    className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 transition-all duration-700 bg-black/50 border backdrop-blur-3xl group-hover:scale-110 group-hover:shadow-[0_15px_40px_-10px_var(--accent-color)]"
                    style={{ 
                      color: item.accent,
                      borderColor: `${item.accent}30`,
                      '--accent-color': `${item.accent}50`,
                      transform: 'translateZ(60px)'
                    } as React.CSSProperties}
                  >
                    {/* Fixed line 86: Added type cast to React.ReactElement<any> to satisfy TypeScript for className injection */}
                    {React.cloneElement(item.icon as React.ReactElement<any>, { className: 'w-5 h-5 md:w-6 md:h-6' })}
                  </div>
                  
                  <div style={{ transform: 'translateZ(40px)' }}>
                    <h4 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-4 tracking-tighter leading-tight group-hover:text-brand-gold transition-colors duration-500">
                      {item.title}
                    </h4>
                    <p className="text-white/60 text-[10px] md:text-xs leading-relaxed font-light mb-0 transition-colors duration-700 group-hover:text-white/90">
                      {item.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 md:pt-6 border-t border-white/[0.08] mt-4 md:mt-6" style={{ transform: 'translateZ(30px)' }}>
                    <div className="flex flex-col">
                      <span className="text-[7px] md:text-[8px] font-black text-brand-gold/80 group-hover:text-brand-gold uppercase tracking-[0.4em] mb-1 transition-colors">Sovereign Node</span>
                      <div className="flex items-center space-x-1.5 md:space-x-2">
                         <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-brand-gold shadow-[0_0_10px_var(--brand-gold)]"></div>
                         <span className="text-[8px] md:text-[9px] font-bold text-white/70 uppercase tracking-widest">In-Deployment</span>
                      </div>
                    </div>
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/[0.02] backdrop-blur-sm group-hover:bg-brand-gold group-hover:border-brand-gold group-hover:text-brand-black transition-all duration-700 transform group-hover:rotate-[315deg] group-hover:scale-110">
                      <ArrowUpRight className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-1000"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .perspective-2000 { perspective: 2000px; }
        .initiative-premium-surface { transition: transform 0.8s cubic-bezier(0.15, 0.83, 0.66, 1), box-shadow 0.8s cubic-bezier(0.15, 0.83, 0.66, 1), border-color 0.5s ease; }
        .group:hover .initiative-premium-surface { transform: perspective(2000px) translateY(-15px); box-shadow: 20px 40px 80px -20px rgba(0, 0, 0, 0.8), -10px -10px 30px rgba(255, 255, 255, 0.02); }
        @keyframes specular-flow { 0% { transform: translateX(-100%) translateY(-100%); } 100% { transform: translateX(100%) translateY(100%); } }
        .animate-specular-flow { animation: specular-flow 3s cubic-bezier(0.19, 1, 0.22, 1) infinite; }
        .initiative-premium-surface::before { content: ''; position: absolute; inset: 0; padding: 1px; border-radius: inherit; background: linear-gradient(135deg, transparent 40%, var(--accent-color) 50%, transparent 60%); background-size: 300% 300%; -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude; opacity: 0.1; transition: opacity 0.7s ease; pointer-events: none; }
        .group:hover .initiative-premium-surface::before { opacity: 1; animation: border-glimmer 4s linear infinite; }
        @keyframes border-glimmer { 0% { background-position: 0% 0%; } 100% { background-position: 100% 100%; } }
      `}</style>
    </section>
  );
};

export default Initiatives;