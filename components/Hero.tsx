import React from 'react';
import { Play } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-brand-black pt-32 pb-12 overflow-hidden transition-colors duration-1000">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-brand-gold/5 rounded-full blur-[180px] opacity-40"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[30%] bg-brand-gold/5 rounded-full blur-[150px] opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
        <div className="flex flex-col items-center text-center space-y-10 md:space-y-14">
          {/* Ministerial Badge */}
          <div className="flex items-center space-x-4 animate-in slide-in-from-top-4 duration-700">
            <div className="h-px w-6 md:w-16 bg-brand-gold/40"></div>
            <span className="text-[9px] md:text-[10px] font-bold tracking-[0.5em] uppercase text-brand-gold">
              The Office of Honorable Minister
            </span>
            <div className="h-px w-6 md:w-16 bg-brand-gold/40"></div>
          </div>
          
          {/* Headline */}
          <h1 className="flex flex-col items-center leading-[0.85] tracking-tighter animate-in slide-in-from-bottom-12 duration-1000 w-full overflow-hidden">
            <span className="font-anton text-flag-shaping text-6xl md:text-8xl lg:text-9xl xl:text-[10rem] mb-4 md:mb-6 uppercase not-italic font-bold">
              SHAPING
            </span>
            <span className="text-shine text-[7.5vw] xs:text-5xl md:text-7xl lg:text-7xl xl:text-8xl font-black pb-4 whitespace-nowrap">
              Sovereign Intellect.
            </span>
          </h1>
          
          <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-8 duration-1000 delay-200">
            <p className="text-base md:text-xl text-brand-slate font-light leading-relaxed tracking-wide mb-12 md:mb-16 transition-colors duration-700">
              Architecting a resilient educational infrastructure for Manipur through <span className="text-brand-text font-medium">meritocratic governance</span> and <span className="text-brand-text font-medium serif">digital enlightenment.</span>
            </p>

            {/* Hero Image Card */}
            <div className="relative group mb-12 md:mb-16 max-w-[260px] md:max-w-[320px] mx-auto">
              <div 
                className="animated-border-wrapper rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] dark:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] transition-all duration-700 hover:scale-[1.02] hover:shadow-brand-gold/20"
                style={{ '--accent-color': '#c5a059' } as React.CSSProperties}
              >
                <div className="animated-border-content aspect-[3/4] relative overflow-hidden">
                  <img 
                    src="https://i.ibb.co/fVHzQC9g/Whats-App-Image-2026-01-10-at-11-07-46-AM-1.jpg" 
                    alt="Educational Hub Manipur" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                </div>
              </div>
            </div>
            
            {/* CTA Container */}
            <div className="flex justify-center items-center">
              <a 
                href="https://www.youtube.com/live/aPOQS7WUwYw?si=wbZzqkTwlHoQfh9K"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group w-fit flex justify-center active:scale-95 transition-transform"
              >
                <div className="animated-border-wrapper rounded-full">
                  <div className="animated-border-content px-6 py-3 sm:px-10 sm:py-4.5 rounded-full flex items-center bg-brand-gold text-brand-black hover:bg-white transition-colors duration-500 shadow-xl shadow-brand-gold/20">
                    <div className="w-7 h-7 sm:w-10 sm:h-10 border border-brand-black/10 rounded-full flex items-center justify-center mr-2 sm:mr-4 bg-brand-black/5">
                      <Play className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-brand-black fill-current transition-colors" />
                    </div>
                    <span className="text-brand-black font-black text-[8px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.4em] transition-colors">Watch Vision</span>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;