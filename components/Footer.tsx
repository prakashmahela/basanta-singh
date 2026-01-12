import React from 'react';
import { Twitter, Facebook, Instagram, Mail, MapPin, GraduationCap } from 'lucide-react';

interface FooterProps {
  onContactClick: () => void;
  onViewChange?: (view: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onContactClick, onViewChange }) => {
  return (
    <footer id="contact" className="bg-brand-dark text-brand-text pt-16 pb-12 border-t border-white/5 transition-colors duration-1000">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 md:gap-20 mb-16">
          <div className="lg:col-span-5">
            <div className="flex items-center space-x-4 mb-8">
              <div className="bg-brand-gold p-2.5 rounded-xl">
                < GraduationCap className="w-6 h-6 text-brand-black" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-brand-text transition-colors">BASANTA <span className="text-brand-gold">SINGH</span></span>
            </div>
            <p className="text-brand-slate text-base md:text-lg mb-8 leading-relaxed font-medium transition-colors">
              Architecting a resilient and globally competitive education system for the students of Manipur. Committed to progress, transparency, and excellence.
            </p>
            <div className="flex space-x-4 md:space-x-6">
              {[Twitter, Facebook, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 md:w-14 md:h-14 bg-brand-black/5 border border-brand-gold/10 rounded-xl md:rounded-2xl flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-all group">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-brand-slate group-hover:text-brand-black transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-brand-gold font-black tracking-[0.3em] uppercase text-[10px] mb-8">Directory</h4>
            <ul className="space-y-4 md:space-y-6 text-base md:text-lg font-bold">
              <li>
                <button onClick={() => onViewChange?.('digital-home')} className="text-brand-slate hover:text-brand-gold transition-colors text-left w-full">
                  Digital Home
                </button>
              </li>
              <li>
                <button onClick={() => onViewChange?.('strategic-vision')} className="text-brand-slate hover:text-brand-gold transition-colors text-left w-full">
                  Strategic Vision
                </button>
              </li>
              <li>
                <button onClick={() => onViewChange?.('project-dashboard')} className="text-brand-slate hover:text-brand-gold transition-colors text-left w-full">
                  Project Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => onViewChange?.('global-updates')} className="text-brand-slate hover:text-brand-gold transition-colors text-left w-full">
                  Global Updates
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-brand-gold font-black tracking-[0.3em] uppercase text-[10px] mb-8">HQ Contacts</h4>
            <ul className="space-y-6 md:space-y-8">
              <li>
                <a 
                  href="https://maps.app.goo.gl/n7wgkuGYM4t2PCcb7" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-start space-x-4 group"
                >
                  <MapPin className="w-5 h-5 text-brand-gold mt-1 shrink-0" />
                  <span className="text-brand-slate font-medium text-sm md:text-base group-hover:text-brand-text transition-colors">
                    Secretariat Complex, Block A, Imphal, Manipur - 795001
                  </span>
                </a>
              </li>
              <li>
                <a 
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=minister.edu@manipur.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 group"
                >
                  <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                  <span className="text-brand-slate font-medium text-sm md:text-base group-hover:text-brand-text transition-colors">minister.edu@manipur.gov.in</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-brand-gold/10 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-widest text-brand-slate text-center md:text-left">
          <p>© {new Date().getFullYear()} TH. BASANTA SINGH OFFICIAL. LEGAL NOTICE.</p>
          <div className="flex space-x-6 md:space-x-10 mt-4 md:mt-0">
             <a href="#" className="hover:text-brand-gold transition-colors">PRIVACY POLICY</a>
             <a href="#" className="hover:text-brand-gold transition-colors">TERMS OF SERVICE</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;