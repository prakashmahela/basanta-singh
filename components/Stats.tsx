import React from 'react';

export interface StatDetail {
  id: string;
  value: string;
  suffix: string;
  label: string;
  accent: string;
  mission: string;
  dataPoints: { label: string; value: string; trend: string }[];
  breakdown: { district: string; count: string; status: string }[];
  summary: string;
}

export const STATS_DATA: StatDetail[] = [
  { 
    id: 'schools',
    value: '1K', 
    suffix: '+', 
    label: 'Schools Revitalized', 
    accent: '#FFD700', // Vibrant Gold
    mission: "Phase II of School Fagathansi Mission (2022-2024)",
    summary: "The primary directive focuses on the physical and pedagogical reconstruction of government schools. This includes seismic-resistant structural upgrades, modern sanitation blocks, and ergonomic furniture sets delivered to the most remote hill districts.",
    dataPoints: [
      { label: "Budget Utilized", value: "₹450 Cr", trend: "+12%" },
      { label: "New Classrooms", value: "3,200", trend: "+45%" },
      { label: "Primary Coverage", value: "98%", trend: "+5%" }
    ],
    breakdown: [
      { district: "Imphal West", count: "215 Schools", status: "Certified" },
      { district: "Churachandpur", count: "185 Schools", status: "Active" },
      { district: "Thoubal", count: "160 Schools", status: "Certified" },
      { district: "Ukhrul", count: "120 Schools", status: "In-Progress" }
    ]
  },
  { 
    id: 'enrolment',
    value: '15', 
    suffix: '%', 
    label: 'Enrolment Growth', 
    accent: '#FF8C00', // Deep Saffron
    mission: "Public Trust & Migration Reversal Initiative",
    summary: "A significant shift has been observed as students move from private to government institutions. This 15% growth represents over 28,000 new students entering the state system, driven by improved results and free resource accessibility.",
    dataPoints: [
      { label: "Girls Enrolment", value: "18%", trend: "Upward" },
      { label: "Retention Rate", value: "94.2%", trend: "+8%" },
      { label: "Private-to-Gov Shift", value: "12,400", trend: "Record" }
    ],
    breakdown: [
      { district: "Bishnupur", count: "+18.2%", status: "Peak" },
      { district: "Senapati", count: "+14.5%", status: "Rising" },
      { district: "Chandel", count: "+12.1%", status: "Stable" },
      { district: "Kakching", count: "+16.8%", status: "Target" }
    ]
  },
  { 
    id: 'digital',
    value: '500', 
    suffix: '+', 
    label: 'Digital Labs', 
    accent: '#00E676', // Vibrant Emerald
    mission: "Technological Frontier Roadmap 2025",
    summary: "Bridging the digital divide through high-speed connectivity and edge computing labs. Each lab is equipped with 20+ thin clients, interactive smart boards, and high-bandwidth VSAT for hilly terrains lacking fiber infrastructure.",
    dataPoints: [
      { label: "Internet Uptime", value: "99.9%", trend: "SLA Met" },
      { label: "Student-PC Ratio", value: "4:1", trend: "-60%" },
      { label: "Digital Content", value: "4,500 Hrs", trend: "Live" }
    ],
    breakdown: [
      { district: "Jiribam", count: "45 Labs", status: "VSAT Active" },
      { district: "Kangpokpi", count: "78 Labs", status: "Fiber" },
      { district: "Tamenglong", count: "52 Labs", status: "Solar Powered" },
      { district: "Kamjong", count: "35 Labs", status: "Active" }
    ]
  },
  { 
    id: 'teacher',
    value: '250', 
    suffix: '+', 
    label: 'Teacher Conclaves', 
    accent: '#536DFE', // Electric Indigo
    mission: "Pedagogical Excellence & NEP Alignment",
    summary: "Our professional development program ensures that educators are equipped with the latest Foundational Literacy & Numeracy (FLN) techniques. Training is conducted by national-level experts and state resource groups.",
    dataPoints: [
      { label: "Teachers Trained", value: "12,500", trend: "Annual" },
      { label: "Skill Scores", value: "+34%", trend: "Post-Train" },
      { label: "Master Mentors", value: "450", trend: "Certified" }
    ],
    breakdown: [
      { district: "Statewide", count: "85 Sessions", status: "Completed" },
      { district: "Regional", count: "110 Sessions", status: "Active" },
      { district: "Specialist", count: "55 Sessions", status: "NEP Focus" },
      { district: "Leadership", count: "25 Sessions", status: "Senior Staff" }
    ]
  },
  { 
    id: 'excellence',
    value: 'EXC', 
    suffix: ' Hub', 
    label: 'Official Ranking', 
    accent: '#FFFFFF', // Pure Metallic
    mission: "National Performance Grading Index (PGI)",
    summary: "Manipur has achieved unprecedented ranks in the School Education Quality Index (SEQI). The 'Excellence Hub' status is awarded to schools that meet 50 stringent criteria ranging from infrastructure to learning outcomes.",
    dataPoints: [
      { label: "NE Region Rank", value: "No. 1", trend: "Consistent" },
      { label: "National PGI", value: "Level 2", trend: "+2 Levels" },
      { label: "Compliance Rate", value: "92%", trend: "Verified" }
    ],
    breakdown: [
      { district: "Infrastructure", count: "9.2/10", status: "Elite" },
      { district: "Equity", count: "9.5/10", status: "Highest" },
      { district: "Governance", count: "8.8/10", status: "Optimized" },
      { district: "Learning", count: "8.5/10", status: "Growing" }
    ]
  },
];

const getVibrantBackground = (accent: string, isExcellence: boolean) => {
  if (isExcellence) {
    return 'linear-gradient(135deg, #221a00 0%, #080600 100%)';
  }
  const colorMap: Record<string, string> = {
    '#FFD700': 'linear-gradient(135deg, #1a1500 0%, #080600 100%)', 
    '#FF8C00': 'linear-gradient(135deg, #1a0d00 0%, #080400 100%)', 
    '#00E676': 'linear-gradient(135deg, #001a0a 0%, #000803 100%)', 
    '#536DFE': 'linear-gradient(135deg, #00081a 0%, #000408 100%)', 
  };
  return colorMap[accent] || `linear-gradient(135deg, ${accent}10 0%, #04080f 100%)`;
};

interface StatsProps {
  onSelect: (stat: StatDetail) => void;
}

const Stats: React.FC<StatsProps> = ({ onSelect }) => {
  return (
    <section id="impact" className="py-24 bg-brand-black relative overflow-hidden transition-colors duration-1000">
      <div className="max-w-7xl mx-auto px-6">
        {/* Left Aligned Section Header */}
        <div className="mb-16 text-left">
          <div className="text-brand-gold font-black tracking-[0.6em] uppercase text-[10px] mb-4 animate-pulse">Statewide Performance</div>
          <h3 className="text-5xl md:text-7xl font-extrabold text-brand-text tracking-tighter leading-[0.85] transition-colors">
            Active <span className="text-brand-gold font-light">Deployment.</span>
          </h3>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 items-stretch">
          {STATS_DATA.map((stat, i) => {
            const isExcellence = i === 4;
            return (
              <div 
                key={i} 
                onClick={() => onSelect(stat)}
                className={`transition-all duration-700 cursor-pointer group premium-hover-lift h-full
                  ${isExcellence ? 'excellence-hub-card' : 'animated-border-wrapper'}
                  rounded-[1.2rem] md:rounded-[2rem]
                  ${i === 4 ? 'col-span-2 lg:col-span-1' : ''}`}
                style={{ 
                  '--accent-color': stat.accent,
                } as React.CSSProperties}
              >
                <div 
                  className={`flex flex-col items-center justify-center text-center h-full min-h-[140px] md:min-h-[240px] transition-all duration-1000 relative overflow-hidden stat-card-cozy-pulse
                    ${isExcellence ? 'excellence-hub-content' : 'animated-border-content p-4 md:p-8'}`}
                  style={{
                    background: getVibrantBackground(stat.accent, isExcellence),
                    borderRadius: 'inherit',
                    border: isExcellence ? 'none' : `1px solid ${stat.accent}15`,
                    animationDelay: `${i * 0.2}s`
                  }}
                >
                  <div 
                    className="absolute inset-0 opacity-10 group-hover:opacity-30 transition-opacity duration-1000"
                    style={{ background: `radial-gradient(circle at center, ${stat.accent}20 0%, transparent 70%)` }}
                  ></div>

                  <div 
                    className={`text-2xl md:text-5xl font-black tracking-tighter mb-2 transition-all duration-700 group-hover:scale-105 relative z-10
                      ${isExcellence ? 'text-shine-gold' : ''}`}
                    style={{ 
                      color: isExcellence ? undefined : stat.accent,
                    }}
                  >
                    {stat.value}<span className="text-white font-light serif text-xl md:text-3xl">{stat.suffix}</span>
                  </div>
                  
                  <div 
                    className="h-[1px] w-8 md:w-10 mb-3 md:mb-5 relative z-10"
                    style={{ background: `linear-gradient(to right, transparent, ${stat.accent}, transparent)` }}
                  ></div>
                  
                  <div className={`text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] leading-relaxed max-w-[120px] transition-colors duration-700 relative z-10 text-white/90`}>
                    {stat.label}
                  </div>
                  
                  <div className="mt-4 md:mt-6 opacity-100 text-[7px] md:text-[8px] font-black uppercase tracking-[0.4em] flex items-center relative z-10 transition-all duration-700 group-hover:translate-x-1"
                    style={{ color: stat.accent }}>
                    Intelligence <span className="ml-1.5 md:ml-2">→</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .text-shine-gold {
          background: linear-gradient(
            to bottom,
            #FFF 0%,
            #FFD700 50%,
            #CCAC00 100%
          );
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        @keyframes formal-cozy-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(0.99); }
        }
        .stat-card-cozy-pulse {
          animation: formal-cozy-pulse 5s ease-in-out infinite;
        }

        .excellence-hub-card {
          position: relative;
          padding: 1.5px;
          background: #000;
          overflow: hidden;
        }

        .excellence-hub-card::before {
          content: '';
          position: absolute;
          inset: -150%;
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            #FFD700 90deg,
            #FFF 180deg,
            #FFD700 270deg,
            transparent 360deg
          );
          animation: liquid-aura 8s linear infinite;
        }

        .excellence-hub-content {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          background: #080600 !important;
        }

        @keyframes liquid-aura {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Stats;