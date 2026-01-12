import React from 'react';
import { NEWS_UPDATES } from '../constants';
import { Calendar, ArrowUpRight } from 'lucide-react';
import { NewsItem } from '../types';

interface NewsProps {
  onSelect: (news: NewsItem) => void;
}

const News: React.FC<NewsProps> = ({ onSelect }) => {
  return (
    <section id="news" className="section-news bg-grain py-24 bg-brand-black border-t border-brand-dark/10 transition-all duration-1000 relative overflow-hidden">
      {/* Editorial Parallax Overlay */}
      <div className="absolute bottom-0 left-0 text-[15vw] font-anton opacity-[0.02] text-brand-text select-none parallax-element leading-none -mb-10">
        ARCHIVES • ARCHIVES • ARCHIVES
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-6 md:space-y-0">
          <div className="max-w-xl">
            <div className="text-brand-gold font-black tracking-[0.3em] uppercase text-[10px] mb-4">Live Intelligence</div>
            <h3 className="text-5xl md:text-7xl font-extrabold text-brand-text tracking-tighter leading-[0.85] transition-colors">Journal & <br /><span className="text-brand-slate">Updates</span></h3>
            <p className="mt-6 text-brand-slate text-lg font-light leading-relaxed transition-colors">Monitoring the pulse of educational progress across every district in the state hamlets.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {NEWS_UPDATES.map((news) => (
            <div 
              key={news.id} 
              onClick={() => onSelect(news)}
              className="group animated-border-wrapper rounded-[2rem] md:rounded-[2.5rem] overflow-hidden transition-all duration-1000 hover:-translate-y-2 cursor-pointer"
              style={{ '--accent-color': news.accent || '#c5a059' } as React.CSSProperties}
            >
              <div className="animated-border-content flex flex-col h-full bg-brand-card dark:bg-brand-black/95 p-6 md:p-10 transition-colors">
                <div className="flex justify-between items-start mb-6 md:mb-8">
                  <span 
                    className="px-3 py-1 text-[8px] font-black rounded-full uppercase tracking-widest border"
                    style={{ 
                      backgroundColor: `${news.accent}20`, 
                      color: news.accent,
                      borderColor: `${news.accent}40`
                    }}
                  >
                    {news.tag}
                  </span>
                  <div className="flex items-center text-brand-slate text-[9px] font-bold uppercase tracking-widest transition-colors">
                    <Calendar className="w-3 h-3 mr-1.5 text-brand-gold" />
                    {news.date}
                  </div>
                </div>
                
                <h4 className="text-xl md:text-2xl font-black text-brand-text mb-4 md:mb-6 group-hover:text-brand-gold transition-colors leading-tight tracking-tighter">
                  {news.title}
                </h4>
                
                <p className="text-brand-slate text-[11px] md:text-sm leading-relaxed mb-8 flex-1 font-light transition-colors">
                  "{news.excerpt}"
                </p>
                
                <button className="inline-flex items-center font-black text-[8px] text-brand-text uppercase tracking-[0.3em] group-hover:text-brand-gold transition-all">
                  Read Full Report
                  <div className="ml-3 w-8 h-8 rounded-full bg-brand-dark/10 dark:bg-brand-dark/5 border border-brand-dark/20 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-brand-black transition-all">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;