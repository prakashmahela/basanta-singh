import React, { useState, useEffect } from 'react';
import { Menu, X, Landmark, Sun, Moon } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

interface NavbarProps {
  onContactClick: () => void;
  onViewChange: (view: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onContactClick, onViewChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('light');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleNavClick = (viewLabel: string) => {
    setIsOpen(false);
    const viewMap: Record<string, string> = {
      'Home': 'home',
      'Vision': 'vision-detail',
      'Initiatives': 'initiatives-detail',
      'Timeline': 'timeline-detail',
      'News': 'news-detail',
      'Connect': 'connect-detail'
    };
    onViewChange(viewMap[viewLabel]);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-1000 ${scrolled ? 'py-3 md:py-6' : 'py-8 md:py-12'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className={`flex justify-between items-center transition-all duration-1000 ${scrolled ? 'bg-brand-black/80 backdrop-blur-3xl px-6 md:px-12 py-2 md:py-4 rounded-full border border-brand-gold/20 shadow-2xl' : 'bg-transparent'}`}>
          <div className="flex items-center space-x-4 md:space-x-6">
            <div className={`transition-all duration-700 ${scrolled ? 'text-brand-gold scale-75 md:scale-90' : 'text-brand-gold'}`}>
              <Landmark className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div className="flex flex-col cursor-pointer" onClick={() => onViewChange('home')}>
              <span className={`font-bold tracking-tighter text-brand-text leading-none serif transition-all duration-700 ${scrolled ? 'text-base md:text-xl' : 'text-xl'}`}>
                BASANTA <span className="text-brand-gold">SINGH</span>
              </span>
              <span className={`font-black text-brand-slate uppercase tracking-[0.5em] mt-1 transition-all duration-700 ${scrolled ? 'text-[6px] md:text-[8px]' : 'text-[8px]'}`}>Education Ministry</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-12">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.label)}
                className="text-[9px] font-black tracking-[0.5em] uppercase transition-all text-brand-slate hover:text-brand-gold"
              >
                {item.label}
              </button>
            ))}
            
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-3 rounded-full border border-brand-gold/20 hover:bg-brand-gold/10 transition-all group"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-brand-gold group-hover:rotate-45 transition-transform" />
              ) : (
                <Moon className="w-4 h-4 text-brand-gold group-hover:-rotate-12 transition-transform" />
              )}
            </button>

            <button
              onClick={() => handleNavClick('Connect')}
              className="bg-brand-gold text-brand-black px-10 py-3.5 rounded-full text-[9px] font-black uppercase tracking-[0.5em] transition-all hover:bg-white hover:scale-105 shadow-lg shadow-brand-gold/20"
            >
              Contact
            </button>
          </div>

          <div className="lg:hidden flex items-center space-x-2 md:space-x-4">
            <button 
              onClick={toggleTheme}
              className="p-2 text-brand-gold"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 md:w-5 md:h-5" /> : <Moon className="w-4 h-4 md:w-5 md:h-5" />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-brand-gold p-2">
              {isOpen ? <X className="w-5 h-5 md:w-6 md:h-6" /> : <Menu className="w-5 h-5 md:w-6 md:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Luxury Mobile Drawer */}
      <div className={`lg:hidden absolute top-full left-6 right-6 bg-brand-black/95 backdrop-blur-3xl rounded-[2rem] md:rounded-[3rem] border border-brand-gold/10 shadow-2xl transition-all duration-1000 overflow-hidden ${isOpen ? 'max-h-[600px] py-10 px-8 mt-4' : 'max-h-0'}`}>
        <div className="flex flex-col space-y-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.label)}
              className="text-2xl font-bold text-white text-left tracking-tighter serif hover:text-brand-gold transition-colors"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('Connect')}
            className="bg-brand-gold text-brand-black text-center py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.5em] shadow-lg shadow-brand-gold/20"
          >
            Direct Inquiry
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;