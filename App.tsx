import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Initiatives from './components/Initiatives';
import Timeline from './components/Timeline';
import News from './components/News';
import ContactPortal from './components/ContactPortal';
import Footer from './components/Footer';
import DetailView from './components/DetailView';
import ImageGallery from './components/ImageGallery';
import { BookOpen, Shield, Heart, Lightbulb } from 'lucide-react';

export interface VisionItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
  content: string;
  tag: string;
  accent: string;
  textColor: string;
  subTextColor: string;
  objectives: string[];
  impact: string;
}

const VISION_DATA: VisionItem[] = [
  { 
    icon: <BookOpen className="w-5 h-5" />, 
    title: 'Inclusivity', 
    desc: 'Sovereign Equity.', 
    tag: 'Community',
    accent: '#FF9933', // Deep Saffron
    textColor: 'text-zinc-950',
    subTextColor: 'text-zinc-950/70',
    content: "Our inclusivity program bridges the gap between urban and rural educational resources. By leveraging low-bandwidth digital tools, we ensure that students in the remotest districts receive the highest level of pedagogy.",
    impact: "Over 45,000 students in hill districts now have access to centralized digital libraries and recorded lectures from the state's top educators, ensuring that geography is no longer a barrier to genius.",
    objectives: [
      "Zero-dropout policy implementation in remote border zones.",
      "Provision of localized textbooks in native dialects.",
      "Universal access to digital learning platforms via offline synchronization.",
      "Subsidized transport for students in high-altitude terrains."
    ]
  },
  { 
    icon: <Shield className="w-5 h-5" />, 
    title: 'Integrity', 
    desc: 'Meritocratic Order.', 
    tag: 'Governance',
    accent: '#1D4ED8', // Royal Sapphire
    textColor: 'text-white',
    subTextColor: 'text-white/80',
    content: "Integrity is the bedrock of the Manipur Education Council. We have digitized the recruitment process to ensure absolute transparency, restoring public trust in state institutions.",
    impact: "The introduction of the Blockchain-verified teacher certification system has eliminated 98% of administrative delays and ensured that only the most qualified candidates reach the classroom.",
    objectives: [
      "End-to-end encryption of examination and evaluation cycles.",
      "Real-time monitoring of fund utilization at the school level.",
      "Open-data portal for public auditing of education department expenditures.",
      "Performance-linked appraisal systems for administrative staff."
    ]
  },
  { 
    icon: <Heart className="w-5 h-5" />, 
    title: 'Holistic', 
    desc: 'Ethical Resilience.', 
    tag: 'Ethos',
    accent: '#059669', // Emerald Green
    textColor: 'text-white',
    subTextColor: 'text-white/80',
    content: "We integrate traditional arts and local identity into the core curriculum. This fosters physical resilience and a deep connection to cultural roots, preparing citizens for the global stage.",
    impact: "By introducing mandatory vocational arts and sports modules, school attendance has increased by 22%, with students reporting higher levels of mental well-being and community pride.",
    objectives: [
      "Revival of indigenous sports (Sagol Kangjei) in school athletic programs.",
      "Mandatory 'Ethos and Ethics' module for secondary education.",
      "Environmental stewardship programs focused on Loktak Lake conservation.",
      "Integration of traditional weaving and craft into vocational training."
    ]
  },
  { 
    icon: <Lightbulb className="w-5 h-5" />, 
    title: 'Innovation', 
    desc: 'Digital Horizon.', 
    tag: 'Future-Tech',
    accent: '#D4AF37', // Pure Gold
    textColor: 'text-zinc-950',
    subTextColor: 'text-zinc-950/70',
    content: "The Digital Highway Project transforms schools into tech hubs. We install high-speed connectivity and provide tools for autonomous learning in every rural zone.",
    impact: "The launch of 'Imphal-AI' labs in government schools has led to Manipur being ranked 1st in the North-East for digital literacy among secondary school students.",
    objectives: [
      "Establishment of 500+ High-Performance Computer Labs by 2025.",
      "Integration of AI and Machine Learning basics in standard IX curricula.",
      "Teacher training programs for advanced digital classroom management.",
      "Smart-board installation in every government primary school."
    ]
  },
];

type ViewType = 'home' | 'vision' | 'stat' | 'initiative' | 'journey' | 'news' | 'contact' | 'digital-home' | 'strategic-vision' | 'project-dashboard' | 'global-updates' | 'home-detail' | 'vision-detail' | 'initiatives-detail' | 'timeline-detail' | 'news-detail' | 'connect-detail';

const App: React.FC = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [activeView, setActiveView] = useState<{ type: ViewType, data: any }>({ type: 'home', data: null });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView.type]);

  const handleViewChange = (type: string) => {
    setActiveView({ type: type as ViewType, data: null });
  };

  if (activeView.type !== 'home') {
    return (
      <div className="min-h-screen bg-brand-black selection:bg-brand-gold selection:text-brand-black">
        <DetailView 
          type={activeView.type} 
          data={activeView.data} 
          onBack={() => setActiveView({ type: 'home', data: null })} 
        />
        <ContactPortal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-black selection:bg-brand-gold selection:text-brand-black transition-colors duration-1000">
      <Navbar onContactClick={() => setIsContactOpen(true)} onViewChange={handleViewChange} />
      <main>
        <Hero />
        
        <section id="vision" className="section-vision py-24 md:py-32 bg-brand-black relative transition-all duration-1000 overflow-hidden">
          {/* Parallax Background Ornament */}
          <div className="absolute -right-20 top-20 text-[30vw] font-serif italic opacity-[0.03] text-brand-text select-none parallax-element">
            Vision
          </div>
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              <div>
                <div className="text-brand-gold font-black tracking-[0.8em] uppercase text-[9px] md:text-[10px] mb-8 animate-in fade-in slide-in-from-left-4 duration-1000">Strategic Philosophy</div>
                <h3 className="text-5xl md:text-7xl lg:text-[6rem] font-bold text-brand-text mb-10 leading-[0.85] tracking-tighter">
                  Defining <br /><span className="serif text-brand-gold font-black">Legacy.</span>
                </h3>
                <p className="text-brand-slate text-base md:text-lg mb-12 leading-relaxed font-light tracking-wide max-w-xl transition-colors duration-700">
                  Education is the ultimate engine of societal transformation. We aren't merely building school structures; we are curating <span className="text-brand-gold font-medium">Sovereign Centers of Excellence.</span>
                </p>
                <div className="h-px w-24 bg-brand-gold/40 mb-12"></div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 md:gap-6">
                {VISION_DATA.map((v, i) => (
                  <div 
                    key={i} 
                    onClick={() => setActiveView({ type: 'vision', data: v })}
                    className="cursor-pointer transition-all duration-700 relative vision-card-cozy-pulse"
                    style={{ animationDelay: `${i * 0.8}s` }}
                  >
                    {/* Solid Background Card - Even and Formal with Cozy Animation */}
                    <div 
                      className="p-4 md:p-8 rounded-[1.2rem] md:rounded-[2rem] flex flex-col items-start space-y-4 md:space-y-6 overflow-hidden relative shadow-[0_20px_40px_rgba(0,0,0,0.4)] border-none h-full"
                      style={{ 
                        backgroundColor: v.accent,
                      }}
                    >
                      {/* Sub-surface Silk Texture Texture */}
                      <div className="absolute inset-0 opacity-[0.08] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/silk.png')]"></div>

                      {/* Subtle Glow Overlay */}
                      <div className="absolute inset-0 bg-white/5 opacity-0 animate-pulse duration-[4000ms] pointer-events-none"></div>

                      {/* Icon Container with Refined Solid Theme */}
                      <div 
                        className={`w-8 h-8 md:w-12 md:h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg md:rounded-2xl flex items-center justify-center shadow-lg relative z-30`}
                      >
                        <div className={`${v.textColor} scale-75 md:scale-90`}>
                          {v.icon}
                        </div>
                      </div>

                      <div className="relative z-30">
                        <h4 className={`font-bold ${v.textColor} text-sm md:text-xl tracking-tighter mb-0.5 md:mb-1 uppercase tracking-[0.05em]`}>
                            {v.title}
                        </h4>
                        <p className={`text-[6px] md:text-[8px] ${v.subTextColor} font-black uppercase tracking-[0.2em] md:tracking-[0.4em]`}>
                            {v.desc}
                        </p>
                      </div>

                      <div 
                        className={`w-full pt-3 md:pt-4 border-t border-current/10 flex justify-between items-center opacity-70 ${v.textColor} relative z-30`}
                      >
                        <span className="text-[6px] md:text-[7px] font-black uppercase tracking-widest truncate max-w-[70%]">Intel Dossier</span>
                        <div className={`w-5 h-5 md:w-7 md:h-7 rounded-full border border-current/20 flex items-center justify-center`}>
                            <span className="text-[8px] md:text-[9px]">→</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <style>{`
            @keyframes formal-cozy-pulse {
              0%, 100% { transform: scale(1); opacity: 1; }
              50% { transform: scale(0.985); opacity: 0.95; }
            }
            .vision-card-cozy-pulse {
              animation: formal-cozy-pulse 6s ease-in-out infinite;
            }
          `}</style>
        </section>

        <Stats onSelect={(stat) => setActiveView({ type: 'stat', data: stat })} />
        <Initiatives onSelect={(initiative) => setActiveView({ type: 'initiative', data: initiative })} />
        <ImageGallery />
        <Timeline onSelect={(milestone) => setActiveView({ type: 'journey', data: milestone })} />
        <News onSelect={(news) => setActiveView({ type: 'news', data: news })} />
        
        <section className="py-40 bg-brand-black relative text-center transition-colors duration-1000 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent"></div>
          {/* Background element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03)_0%,transparent_70%)] pointer-events-none"></div>
          
          <div className="max-w-5xl mx-auto px-6 relative z-10">
            <h2 className="text-6xl md:text-[9rem] font-bold text-brand-text mb-16 tracking-tighter leading-[0.8] animate-in slide-in-from-bottom-12 duration-1000">
              Architecting <br /><span className="serif text-brand-gold font-light">Tomorrow.</span>
            </h2>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-10">
              <button 
                onClick={() => handleViewChange('connect-detail')}
                className="bg-brand-gold hover:bg-white text-brand-black font-black text-[9px] sm:text-[11px] uppercase tracking-[0.4em] sm:tracking-[0.7em] px-10 py-5 sm:px-20 sm:py-8 rounded-2xl shadow-[0_20px_60px_rgba(212,175,55,0.4)] transition-all active:scale-95 premium-hover-lift"
              >
                Direct Liaison
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer 
        onContactClick={() => setIsContactOpen(true)} 
        onViewChange={handleViewChange}
      />
      <ContactPortal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
};

export default App;