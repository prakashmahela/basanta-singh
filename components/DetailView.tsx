
import React, { useState } from 'react';
import { ArrowLeft, Send, Loader2, CheckCircle, Mail, MapPin, Globe, Book, Activity, Globe2, History, Rocket, Scale, Layout, Target, BarChart3, Newspaper, BookOpen, Shield, Heart, Lightbulb, School, TrendingUp, Cpu, Users2, Trophy, Building2, Laptop, Users, GraduationCap, Award } from 'lucide-react';
import { StatDetail } from './Stats';
import { Initiative, Milestone, NewsItem } from '../types';
import { VisionItem } from '../App';

interface DetailViewProps {
  type: 'vision' | 'stat' | 'initiative' | 'journey' | 'news' | 'contact' | 'digital-home' | 'strategic-vision' | 'project-dashboard' | 'global-updates' | 'home-detail' | 'vision-detail' | 'initiatives-detail' | 'timeline-detail' | 'news-detail' | 'connect-detail';
  data: any;
  onBack: () => void;
}

const DetailView: React.FC<DetailViewProps> = ({ type, data, onBack }) => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const recipient = "minister.edu@manipur.gov.in";
    const subject = encodeURIComponent(`Inquiry: ${formState.subject}`);
    const body = encodeURIComponent(
      `Official Inquiry from Sovereign Portal\n\n` +
      `From: ${formState.name}\n` +
      `Reply-To: ${formState.email}\n\n` +
      `Message Details:\n${formState.message}\n\n` +
      `--- Sent via Secretariat Liaison Portal ---`
    );
    
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank');

    await new Promise(resolve => setTimeout(resolve, 1200));
    setIsSubmitting(false);
    setIsSuccess(true);
    
    setTimeout(() => {
      setIsSuccess(false);
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  const BackButton = () => (
    <button onClick={onBack} className="flex items-center space-x-2 text-brand-slate hover:text-brand-gold mb-16 transition-all group">
      <div className="w-5 h-5 rounded-full border border-brand-gold/20 flex items-center justify-center group-hover:bg-brand-gold/10">
        <ArrowLeft className="w-3 h-3" />
      </div>
      <span className="font-black uppercase tracking-[0.2em] text-[10px]">Back</span>
    </button>
  );

  const renderDetailedSubpage = (title: string, subtitle: string, icon: React.ReactNode, sections: { head: string, body: string }[]) => (
    <section className="py-24 bg-brand-black min-h-screen animate-in fade-in slide-in-from-bottom-4 duration-1000 transition-colors duration-1000">
      <div className="max-w-4xl mx-auto px-6">
        <BackButton />
        <header className="mb-24 text-center">
          <div className="flex justify-center mb-8">
            <div className="p-4 bg-brand-gold/5 rounded-full border border-brand-gold/10 text-brand-gold">
              {icon}
            </div>
          </div>
          <div className="text-brand-gold font-black tracking-[0.6em] uppercase text-[10px] mb-6">{subtitle}</div>
          <h1 className="text-6xl md:text-9xl font-bold text-brand-text tracking-tighter leading-[0.85] serif italic transition-colors duration-700">{title}.</h1>
          <div className="h-px w-24 bg-brand-gold/30 mx-auto mt-12"></div>
        </header>

        <div className="space-y-32">
          {sections.map((sec, i) => (
            <article key={i} className="space-y-10 group">
              <div className="flex items-center space-x-6">
                <div className="h-px flex-1 bg-brand-dark/10 group-hover:bg-brand-gold/20 transition-colors"></div>
                <h2 className="text-2xl md:text-4xl font-anton text-brand-text tracking-widest uppercase transition-colors duration-700">
                  {sec.head}
                </h2>
                <div className="h-px flex-1 bg-brand-dark/10 group-hover:bg-brand-gold/20 transition-colors"></div>
              </div>
              <div className="text-brand-slate text-lg md:text-xl leading-relaxed font-light text-justify space-y-10 transition-colors duration-700">
                {sec.body.split('\n\n').map((p, pi) => (
                  <p key={pi} className="first-letter:text-brand-gold first-letter:font-serif first-letter:text-3xl first-letter:mr-1">
                    {p}
                  </p>
                ))}
              </div>
            </article>
          ))}
          
          <footer className="pt-24 border-t border-brand-dark/10 text-center">
            <p className="text-brand-slate text-[10px] font-black uppercase tracking-[0.5em] mb-4">Official Document Archive — Manipur Ministry of Education</p>
            <p className="text-brand-slate/60 text-[8px] uppercase tracking-[0.2em]">All rights reserved. Unauthorized reproduction of strategic directives is strictly prohibited. Generated via Sovereign Administrative Portal.</p>
          </footer>
        </div>
      </div>
    </section>
  );

  // Handle Vision Sub-pages
  if (type === 'vision' && data) {
    const v = data as VisionItem;
    let icon = <BookOpen className="w-10 h-10" />;
    let sections: { head: string, body: string }[] = [];

    if (v.title === 'Inclusivity') {
      icon = <BookOpen className="w-10 h-10" />;
      sections = [
        {
          head: "The Geography of Opportunity",
          body: "Our commitment to inclusivity is not a mere administrative checkbox; it is a foundational reorganization of state resources to ensure 'Sovereign Equity.' Manipur's unique topography, characterized by its vibrant but remote hill districts, has historically faced pedagogical isolation. Under Minister Th. Basanta Singh's directive, we have launched the 'Last Mile Pedagogy' initiative. This program utilizes low-bandwidth edge computing to deliver high-tier curriculum content to schools where standard internet fiber has yet to reach.\n\nBy leveraging localized server nodes, we provide students in the remotest corners of Tamenglong or Chandel with the same digital library access as their peers in Imphal West. This ensures that a child's geographical birthright never dictates their intellectual horizon."
        },
        {
          head: "Linguistic Sovereignty and Native Learning",
          body: "A key pillar of our inclusivity roadmap is the preservation and integration of native dialects into primary education. We believe that cognitive development is most effective when the foundational years are spent learning in one's mother tongue. To this end, we have developed a comprehensive multilingual curriculum that supports over 10 recognized local dialects alongside English and Manipuri.\n\nThis is not just about translation; it is about cultural resonance. Our textbooks are being rewritten to include local folk logic, indigenous mathematical concepts, and historical narratives that reflect the diverse tapestry of our people. By validating a student's cultural identity through their curriculum, we foster a deeper sense of belonging and academic engagement."
        },
        {
          head: "Gender Parity in STEM and Higher Education",
          body: "We have observed a significant gender gap in specialized STEM enrollment at the higher secondary level. Our response is the 'Sovereign Scholar' grant, specifically targeted at female students from underprivileged backgrounds who demonstrate high aptitude in science and mathematics. This grant covers 100% of educational expenses, including specialized coaching and digital hardware.\n\nFurthermore, we are establishing 'Girls' Resource Centers' in every district headquarters, providing safe spaces for collaborative learning and mentorship from successful Manipuri women in global tech and medicine. These centers are equipped with high-speed labs and provide a direct pipeline to national-level university placements."
        },
        {
          head: "Inclusive Infrastructure for Specially-Abled Students",
          body: "True inclusivity requires a physical environment that welcomes all. As part of 'School Fagathansi 2.0,' every renovated school is now mandated to be 100% barrier-free. This includes sensory-friendly classrooms for neurodivergent learners, ergonomic ramps, and specialized digital aids for visually and auditorily impaired students.\n\nOur 'Digital Inclusion Suite' provides AI-driven text-to-speech and sign-language translation tools in all government smart-labs. We are training a specialized cadre of educators who are experts in inclusive pedagogy, ensuring that every child, regardless of their physical or cognitive profile, receives an education that respects their dignity and potential."
        }
      ];
    } else if (v.title === 'Integrity') {
      icon = <Shield className="w-10 h-10" />;
      sections = [
        {
          head: "The Blockchain of Trust",
          body: "Integrity is the bedrock of Minister Th. Basanta Singh's administrative philosophy. To eliminate bureaucratic friction and systemic opacity, the Ministry has pioneered the 'Sovereign Trust Protocol.' This blockchain-backed system hosts the entirety of the state's educational certification records. Every transcript, diploma, and merit award issued is immutable and instantly verifiable globally.\n\nThis system effectively eradicates the possibility of credential fraud and ensures that students' hard-earned achievements are protected from administrative errors or malicious interference. It is a bold step toward a 'Zero-Corruption' governance model that prioritizes the student over the bureaucracy."
        },
        {
          head: "Meritocratic Teacher Recruitment",
          body: "We have completely overhauled the teacher recruitment and placement process to ensure absolute meritocracy. The 'Digital Merit Gateway' utilizes a blind review process for all examinations and interviews, removing all human intervention that could lead to bias or favoritism.\n\nCandidates are now evaluated through a multi-tier system that includes real-time teaching simulations monitored by an independent board of national experts. This rigorous, transparent process ensures that only the most qualified, passionate educators enter our classrooms. Our goal is to restore the prestige of the teaching profession in Manipur, ensuring that our educators are truly the 'Architects of the State’s Intellectual Sovereignty.'"
        },
        {
          head: "Open-Audit Financial Transparency",
          body: "Under the 'Sovereign Transparency Mandate,' every rupee allocated to the education sector is tracked through an open-data portal. Citizens can monitor the utilization of funds at the individual school level, from major infrastructure projects to the procurement of mid-day meal resources.\n\nThis 'Open-Audit' model invites public scrutiny and ensures that resources are utilized with maximum efficiency. We believe that public trust is earned through radical transparency. By making our financial data accessible, we empower local communities and school management committees to act as the primary guardians of educational quality."
        },
        {
          head: "Zero-Tolerance for Examination Malpractice",
          body: "To protect the value of our state certifications, we have implemented the 'Examination Integrity Directive.' This includes the deployment of high-definition surveillance and AI-driven monitoring in all testing centers. However, our focus is primarily on preventative ethics.\n\nWe have introduced mandatory 'Ethics and Integrity' workshops for all students, emphasizing the long-term cognitive and social benefits of honest attainment. By fostering a culture where academic integrity is celebrated as a core character trait, we are preparing a citizenry that will lead the state with honor and reliability on the world stage."
        }
      ];
    } else if (v.title === 'Holistic') {
      icon = <Heart className="w-10 h-10" />;
      sections = [
        {
          head: "Ethical Resilience and Character Building",
          body: "Our vision for holistic education goes beyond traditional academic excellence. We believe that the primary goal of learning is to build 'Ethical Resilience'—the ability to maintain moral clarity and psychological equilibrium in a complex world. To this end, we have integrated a mandatory 'Ethos & Ethics' module for all secondary students.\n\nThis curriculum explores universal moral philosophies through the lens of local Manipuri wisdom and history. It teaches students how to navigate ethical dilemmas, manage stress, and practice empathy. By grounding our students in a strong moral framework, we are ensuring that they graduate not just as skilled workers, but as responsible, compassionate leaders of their communities."
        },
        {
          head: "Cultural Revival: Sagol Kangjei and Beyond",
          body: "Manipur is the birthplace of modern polo (Sagol Kangjei), and our cultural heritage is a vital component of our intellectual identity. We have mandated the inclusion of indigenous sports and traditional arts in the school athletic and vocational programs. This is not about nostalgia; it is about building physical discipline and community pride.\n\nFrom learning the intricate rhythms of Pung Cholom to participating in traditional weaving workshops, our students are encouraged to master their heritage. This cultural grounding provides a powerful psychological anchor, allowing them to engage with global technologies without losing their sense of self. We are building a generation that is as comfortable with a coding terminal as they are on a polo field."
        },
        {
          head: "Environmental Stewardship: The Loktak Mandate",
          body: "As guardians of the unique 'Phumdi' ecosystem of Loktak Lake, our students must be the primary advocates for environmental sustainability. The 'Loktak Mandate' integrates environmental science and local ecology into the heart of the science curriculum.\n\nStudents participate in hands-on conservation projects, learning about biodiversity, waste management, and sustainable agriculture from local experts and global researchers. This 'Green Pedagogy' ensures that our youth are equipped with the knowledge and the commitment to protect Manipur's natural heritage for generations to come. We are teaching them that intellectual growth must be in harmony with the natural world."
        },
        {
          head: "Mental Wellness and Psychological Support",
          body: "In recognition of the psychological pressures faced by modern students, we have established the 'State Student Wellness Node.' This initiative provides every government school with access to trained counselors and mental health resources. We are destigmatizing the conversation around mental health through state-wide awareness campaigns.\n\nOur holistic approach includes regular mindfulness workshops and conflict-resolution training based on indigenous community practices. By prioritizing the mental well-being of our students, we are ensuring that they have the psychological resilience to thrive in competitive academic and professional environments."
        }
      ];
    } else if (v.title === 'Innovation') {
      icon = <Lightbulb className="w-10 h-10" />;
      sections = [
        {
          head: "Digital Horizon: The AI Lab Deployment",
          body: "The 'Digital Horizon' strategy is our blueprint for catapulting Manipur into the vanguard of the Fourth Industrial Revolution. Under the personal leadership of Minister Th. Basanta Singh, we are establishing 'Imphal-AI' labs in every government higher secondary school. These labs are equipped with high-performance workstations and specialized software for coding, data analytics, and robotics.\n\nThis is not merely about learning how to use computers; it is about mastering the languages of the future. Our students are being taught Python, machine learning basics, and digital ethics from an early age, ensuring they are not just consumers of technology but its primary architects and innovators."
        },
        {
          head: "The Digital Highway: Universal Connectivity",
          body: "Technology is only effective if it is accessible. The 'Digital Highway' project is our ambitious mandate to connect every government school, even in the most isolated hill districts, to high-speed VSAT and fiber internet. We have already reached 500+ schools, creating a unified 'Sovereign Learning Network.'\n\nThis network allows for real-time collaborative learning, virtual guest lectures from global experts, and instant access to a centralized digital archive of the world's best educational resources. We are effectively neutralizing the 'Digital Divide,' ensuring that a student's proximity to the capital never limits their access to information."
        },
        {
          head: "Future-Proofing the Curriculum",
          body: "The global economy is evolving at an unprecedented pace, and our curriculum must keep up. We have established the 'State Innovation Council' to continuously review and update our academic modules. This involves integrating emerging subjects like biotechnology, sustainable energy, and complex systems management into the standard secondary curriculum.\n\nWe are moving away from rote memorization toward 'Project-Based Learning,' where students solve real-world community challenges using scientific logic and digital tools. This approach fosters critical thinking and creativity—the most valuable skills in the 21st-century job market. Our students are being trained to be problem-solvers on a global scale."
        },
        {
          head: "Teacher Tech-Literacy and Empowerment",
          body: "Innovation in the classroom starts with the teacher. We have launched an intensive 'Digital Empowerment Program' to retrain 15,000 educators in modern ed-tech pedagogy. This program goes beyond basic computer skills; it teaches educators how to facilitate interactive, student-centered learning using digital platforms.\n\nEvery teacher under this program is provided with a specialized 'Instructional Tablet' and access to a state-wide mentor network. By empowering our educators with the latest tools and techniques, we are ensuring that our digital infrastructure is utilized to its full potential, transforming the learning experience for every child in the state."
        }
      ];
    }

    return renderDetailedSubpage(v.title, v.desc, icon, sections);
  }

  // Handle Stat Sub-pages
  if (type === 'stat' && data) {
    const s = data as StatDetail;
    let icon = <Scale className="w-10 h-10" />;
    let sections: { head: string, body: string }[] = [];

    if (s.id === 'schools') {
      icon = <School className="w-10 h-10" />;
      sections = [
        {
          head: "The Infrastructure Renaissance",
          body: "Phase II of the 'School Fagathansi Mission' (2022-2024) marks the most significant infrastructural investment in Manipur's educational history. We have successfully revitalized over 1,000 schools, transitioning them from basic structures to 'Precision Academic Hubs.' This renaissance involves seismic-resistant structural retrofitting, high-acoustic ceiling installations, and the deployment of ergonomic furniture designed for long-form cognitive engagement.\n\nEvery school under this mission undergoes a rigorous 'Sovereign Quality Audit' before handover. We prioritize the most remote hill districts first, ensuring that geography is never a deficit for physical learning standards."
        },
        {
          head: "Zero-Latency Resource Deployment",
          body: "Beyond bricks and mortar, revitalization includes the deployment of essential academic kits. Over 3,200 new classrooms have been added across the state, each equipped with adaptive lighting and specialized ventilation systems to optimize student alertness. We have also standardized sanitation blocks in every constituency, with specific focus on female student hygiene to ensure zero-dropout rates during secondary years."
        },
        {
          head: "Community-Led Maintenance Ecosystem",
          body: "To ensure the longevity of these revitalized assets, we have established 'School Management Hubs' that involve local community leaders in the daily oversight and maintenance of facilities. This decentralized model ensures that public property is treated with the respect of private heritage. Our budgetary allocation for recurring maintenance has been increased by 25%, verified through real-time digital expenditure logs."
        }
      ];
    } else if (s.id === 'enrolment') {
      icon = <TrendingUp className="w-10 h-10" />;
      sections = [
        {
          head: "Migration Reversal: The Public Trust Index",
          body: "The 15% growth in enrolment represents a historic 'Migration Reversal.' Over 28,000 students have transitioned from private academies to the state government system in the last two academic cycles. This shift is a direct result of the 'Public Trust Index,' where our results and infrastructure now consistently outperform the private sector in both urban centers and rural hamlets.\n\nThis growth is particularly pronounced in the higher secondary level, where our specialized STEM and Vocational tracks are drawing top-tier talent who previously sought education outside the state boundaries."
        },
        {
          head: "Girls' Education: Breaking the Ceiling",
          body: "A critical metric within this growth is the 18% increase in female student enrolment. Through the 'Sovereign Scholar' grant and targeted community outreach, we have successfully addressed historical gender imbalances in the education sector. Our retention rate for female students has hit an all-time high of 96%, supported by safe-transport initiatives and merit-based stipends."
        },
        {
          head: "Retention and Outcome Optimization",
          body: "Enrolment is only the first step; retention is where the legacy is built. Our current retention rate of 94.2% is supported by a 'Early Warning System' that identifies students at risk of dropping out due to socioeconomic pressures. These students are immediately flagged for intervention by the district secretariat, receiving personalized academic and financial support. We are not just enrolling numbers; we are securing futures."
        }
      ];
    } else if (s.id === 'digital') {
      icon = <Cpu className="w-10 h-10" />;
      sections = [
        {
          head: "The Technological Frontier 2025",
          body: "Our 'Digital Labs' project has successfully bypassed traditional infrastructure hurdles by utilizing high-bandwidth VSAT and solar micro-grids. 500+ labs are now operational, providing every child access to a 'Silicon Valley' grade learning environment. Each lab features at least 20 high-performance thin clients connected to the 'Sovereign Learning Cloud.'\n\nThese are not static computer rooms; they are centers of active creation. Students are introduced to 3D modeling, geospatial mapping, and advanced data visualization as early as Class VIII. The curriculum is delivered through interactive smart-boards that support multi-touch collaboration, making learning a collective experience."
        },
        {
          head: "Bridging the Hill-Valley Divide",
          body: "The digital highway is designed to be egalitarian. By prioritizing VSAT deployment in hill districts where fiber optic cables cannot reach, we have ensured that a student in Tamenglong has the same sub-second latency access to educational videos as a student in the capital. This technological parity is the ultimate equalizer in our quest for educational sovereignty."
        },
        {
          head: "Edge Computing and Offline Resilience",
          body: "Recognizing the unique challenges of our terrain, our labs are built with 'Offline Resilience.' Critical curriculum content is cached locally on high-capacity edge servers within the school premises. Even during total network outages, the learning never stops. This architecture ensures 100% uptime for digital modules, allowing for consistent progress regardless of external connectivity status."
        }
      ];
    } else if (s.id === 'teacher') {
      icon = <Users2 className="w-10 h-10" />;
      sections = [
        {
          head: "Pedagogical Excellence and NEP Alignment",
          body: "The teacher is the 'Architect of the State's Intellectual Sovereignty.' Over 250 high-intensity conclaves have been conducted to retrain our 12,500+ educators in the framework of the National Education Policy 2020. These conclaves are led by national-level cognitive scientists and focused on Foundational Literacy and Numeracy (FLN).\n\nWe have moved away from legacy lecture methods to 'Inquiry-Based Facilitation.' Teachers are trained to act as mentors who guide students through the process of discovery, utilizing digital aids to personalize the learning path for every child."
        },
        {
          head: "The Master Mentor Node",
          body: "To sustain this excellence, we have certified a cadre of 450 'Master Mentors.' These elite educators act as the administrative backbone for their respective districts, conducting weekly peer-review sessions and on-site pedagogical audits. This ensures that the high standards established during national conclaves are maintained in every single classroom throughout the academic year."
        },
        {
          head: "Performance-Linked Professional Growth",
          body: "Our professional development program is now linked to a real-time 'Pedagogy Performance Index.' Educators who show exceptional growth in their students' learning outcomes are fast-tracked for international exchange programs and leadership roles within the Ministry. This meritocratic system has reinvigorated the teaching profession, making it the most sought-after administrative career in Manipur."
        }
      ];
    } else if (s.id === 'excellence') {
      icon = <Trophy className="w-10 h-10" />;
      sections = [
        {
          head: "The National Performance Grading Index (PGI)",
          body: "Manipur has achieved 'Level 2' status in the National PGI, making us the highest-ranked state in Northeast India and a top-tier performer nationally. The 'Excellence Hub' status is not just a title; it is a verified certification awarded to schools that meet 50 stringent criteria across infrastructure, equity, and learning outcomes.\n\nOur current compliance rate of 92% across all metrics demonstrates the efficiency of our administrative oversight. We are consistently ranked No. 1 in the North-East for 'Governance and Management' of educational resources, as verified by independent federal audits."
        },
        {
          head: "Sovereign Quality Benchmarking",
          body: "Our 'Excellence Hubs' serve as prototypes for the future of state education. These schools are equipped with specialized research labs, carbon-neutral architecture, and 100% digital integration. By benchmarking our internal standards against the highest global indices, we ensure that a 'Manipur Certified' education is recognized as world-class by universities across the globe."
        },
        {
          head: "The Pathway to Level 1",
          body: "While we celebrate our current achievements, our roadmap targets 'Level 1' (Prachesta-1) status by the 2026 academic cycle. This involve further decentralization of school budgets and the introduction of 'Constituency Excellence Awards' to incentivize local leadership. Our focus remains on the 'Learning Outcomes' metric, where we aim for a 20% increase in national standardized test scores through precision pedagogy."
        }
      ];
    }

    return renderDetailedSubpage(s.label, "Mission Performance Index", icon, sections);
  }

  // Handle Journey/Milestone Sub-pages
  if (type === 'journey' && data) {
    const milestone = data as Milestone;
    let icon = <Rocket className="w-10 h-10" />;
    let sections: { head: string, body: string }[] = [];

    if (milestone.year === '2022') {
      icon = <Rocket className="w-10 h-10" />;
      sections = [
        {
          head: "The Mandate of Transformation",
          body: "In early 2022, Minister Th. Basanta Singh assumed the responsibility of the Education Ministry with a clear directive: to overhaul a system that had long struggled with infrastructure deficits and administrative opacity. The first 100 days were characterized by a high-intensity 'Foundational Audit,' where every government educational asset was mapped and its performance indexed. This was not just a change in leadership; it was a shift in philosophy toward 'Educational Sovereignty.'\n\nDuring this initial period, the Minister established the 'Zero-Friction Secretariat,' a direct liaison protocol that allowed for immediate feedback from district teachers to the central cabinet. This eliminated decades of bureaucratic lag and set the stage for the rapid-response reforms that followed. The assumption of office marked the birth of a data-driven, meritocratic era for Manipur's students."
        },
        {
          head: "The first 100-Day Strategic Blueprint",
          body: "The Blueprint focused on three immediate interventions: School Safety, Teacher Regularization, and Foundational Literacy. By prioritizing the most critical needs first, the administration gained immediate trust from the public. This period also saw the drafting of the 'Manipur Educational Rights Act,' a landmark piece of legislation that would eventually provide the legal framework for all subsequent infrastructure projects."
        }
      ];
    } else if (milestone.year === '2022 Q3') {
      icon = <Building2 className="w-10 h-10" />;
      sections = [
        {
          head: "The Structural Backbone: Fagathansi 2.0",
          body: "Building upon the successes of its predecessor, 'School Fagathansi Mission 2.0' was launched in the third quarter of 2022. This phase targeted the holistic renovation of schools across all 60 constituencies, moving from simple repairs to 'Precision Engineering.' The mission introduced standardized architectural templates that included seismic-safe structures, gender-segregated modern sanitation, and digital-ready classrooms as a mandatory baseline.\n\nEvery school project under 2.0 was assigned a 'Sovereign Quality Auditor,' an independent official responsible for verifying that materials and craftsmanship met national standards. This mission was the catalyst for the 'Migration Reversal' we see today, as government schools began to aesthetically and functionally rival the best private institutions in the state."
        },
        {
          head: "District-Wise Competitive Excellence",
          body: "A key innovation of Fagathansi 2.0 was the 'District Performance League,' where constituencies competed for additional infrastructure grants based on their speed of deployment and quality of maintenance. This healthy competition invigorated local school management committees and ensured that communities took personal pride in their revitalized academic assets."
        }
      ];
    } else if (milestone.year === '2023 Q1') {
      icon = <Book className="w-10 h-10" />;
      sections = [
        {
          head: "The Cognitive Pivot: NEP Implementation",
          body: "The first quarter of 2023 marked the beginning of the most significant curricular shift in Manipur's history—the full-scale implementation of the National Education Policy 2020. Under Minister Singh's leadership, the policy was not just adopted but 'localized.' We integrated indigenous logic systems, Manipuri ethnic history, and local dialects into the foundational learning modules, ensuring that global-standard education remained culturally resonant.\n\nThis period saw the introduction of 'Project-Based Learning' (PBL) across all state schools, replacing rote memorization with active problem-solving. We also launched the 'Teacher Tech-Bridge,' a retraining program that ensured every educator was proficient in using digital tools to facilitate these new, more complex academic frameworks. The NEP was the cognitive blueprint that gave our physical infrastructure its intellectual purpose."
        },
        {
          head: "Bilingualism and Linguistic Heritage",
          body: "A critical pillar of our NEP implementation was the 'Linguistic Sovereignty' mandate. We developed and distributed textbooks in ten recognized local dialects for the primary years, ensuring that children's cognitive development was rooted in their mother tongue. This move was lauded nationally as a model for inclusive pedagogy in multi-ethnic regions."
        }
      ];
    } else if (milestone.year === '2023 Q4') {
      icon = <Globe className="w-10 h-10" />;
      sections = [
        {
          head: "Connecting the Hinterland: The Digital Highway",
          body: "By the end of 2023, the 'Digital Highway Project' achieved its first major milestone—the successful connection of 500 rural schools to high-speed internet. In areas where fiber optic deployment was impossible due to the rugged terrain of the Manipur hills, we utilized advanced VSAT and satellite constellation technology. This was not just about internet access; it was about the 'Universalization of Intelligence.'\n\nFor the first time, a student in a remote village in Tamenglong could access the same live lectures and interactive simulations as their peers in New Delhi or Bangalore. We also deployed the 'Sovereign Learning Management System' (SLMS), a centralized hub that hosts over 4,500 hours of high-definition instructional content, accessible offline through edge-computing servers installed in every school. The Digital Highway effectively neutralized geography as a barrier to education."
        },
        {
          head: "The Solar Micro-Grid Solution",
          body: "To ensure that digital learning was truly resilient, the project integrated solar micro-grids into every connected school. This ensured 100% uptime for digital labs, even during regional power fluctuations. This 'Green Technology' approach made our schools the most technologically advanced and environmentally sustainable hubs in their respective districts."
        }
      ];
    } else if (milestone.year === '2024') {
      icon = <Award className="w-10 h-10" />;
      sections = [
        {
          head: "National Recognition: The Excellence Award",
          body: "2024 brought significant national recognition as Manipur was awarded the 'Excellence in Educational Infrastructure' title among all North-Eastern states. This award was based on a comprehensive audit by federal agencies, which cited the 'Manipur Model'—a combination of radical transparency, rapid infrastructure deployment, and digital inclusion—as a case study for the entire country. Our climb to 'Level 2' in the National Performance Grading Index (PGI) was the primary metric of this success.\n\nMinister Th. Basanta Singh accepted the award not as a final achievement, but as a validation of the administration's trajectory. The recognition has already attracted international academic partners, with three Southeast Asian university consortiums now looking to establish research nodes in Manipur. Our state is no longer just following national standards; it is setting them."
        },
        {
          head: "Benchmarking for the Next Decade",
          body: "The 2024 milestones also included the ratification of the '2030 Human Capital Roadmap.' Having achieved physical and digital stability, the focus is now shifting toward 'Higher-Education Resilience.' We are planning the establishment of specialized 'Innovation Districts' that will act as the engine for our graduates to transition from the classroom to the global high-tech industry. This year marked the transition from building the foundation to architectural heights."
        }
      ];
    }

    return renderDetailedSubpage(milestone.title, `Archival Intelligence — Ref: ${milestone.year}`, icon, sections);
  }

  // Initiative Sub-pages
  if (type === 'initiative' && data) {
    const init = data as Initiative;
    let sections: { head: string, body: string }[] = [];
    let icon = <Activity className="w-10 h-10" />;

    if (init.id === '1') {
      icon = <Building2 className="w-10 h-10" />;
      sections = [
        {
          head: "The Architecture of Reform",
          body: "The 'School Fagathansi Mission' is the cornerstone of Minister Th. Basanta Singh's administrative legacy. Launched with the mandate to transform government schools into centers of excellence, this flagship initiative focuses on the comprehensive physical and pedagogical reconstruction of schools across all 60 constituencies. We have moved beyond basic cosmetic repairs to 'Precision Engineering' for education.\n\nThis involves the implementation of seismic-resistant structural retrofitting, high-acoustic classroom environments, and specialized ventilation systems that optimize cognitive performance. Every facility under this mission is certified for 'Sovereign Quality' before it is handed back to the community, ensuring that public schools are the first choice for parents in every district."
        },
        {
          head: "Holistic Environment Integration",
          body: "The mission also prioritizes the creation of inclusive spaces. Every renovated school is equipped with state-of-the-art sanitation blocks, specifically designed to ensure the dignity and retention of female students. We have integrated sustainable micro-grids and gray-water filtration systems, making our schools environmental prototypes for the region.\n\nBy utilizing local materials and sustainable architectural practices, we are building schools that are not only durable but also culturally resonant. This program ensures that even in the most isolated hill pockets, students have access to facilities that rival urban private institutions, effectively neutralizing the infrastructure divide."
        },
        {
          head: "Strategic Oversight and Accountability",
          body: "To ensure absolute transparency and zero-leakage in the budgetary process, every project milestone is tracked through an AI-driven monitoring system. Satellite imagery and real-time sensor data are used to verify construction progress before payments are disbursed via blockchain-verified smart contracts.\n\nThis level of oversight is unprecedented in state governance and has restored public trust in the state's educational assets. The mission's success is evidenced by the 15% growth in enrolment, as parents witness the tangible transformation of their local schools into world-class academic hubs."
        }
      ];
    } else if (init.id === '2') {
      icon = <Laptop className="w-10 h-10" />;
      sections = [
        {
          head: "The Digital Highway Initiative",
          body: "Our 'Digital Classrooms' project is designed to leapfrog traditional infrastructure hurdles by utilizing high-bandwidth VSAT and solar-powered micro-computing nodes. We are bringing the 'Silicon Valley' experience to the hills of Manipur. This initiative has already connected over 500 rural schools to a unified state-wide learning grid.\n\nEach classroom is equipped with interactive multi-touch smart boards and high-fidelity audio systems, allowing for a fully immersive pedagogical experience. The curriculum is delivered through our proprietary 'Sovereign Learning Cloud,' ensuring that every student has access to the highest-quality instructional videos and simulations in real-time."
        },
        {
          head: "Interactive and Predictive Pedagogy",
          body: "The Digital Classroom is not just a room with hardware; it is a center of data-driven learning. Our platform utilizes predictive analytics to identify learning gaps for individual students, suggesting personalized remedial content automatically. This ensures that the teacher can focus on mentorship while the technology handles the rote delivery of information.\n\nWe have also integrated VR and AR modules that allow students to explore molecular biology or planetary physics in three dimensions. This 'Expeditionary Learning' model has significantly increased student engagement and retention rates, particularly in complex STEM subjects."
        },
        {
          head: "Bridging the Remote Connectivity Gap",
          body: "For schools in terrains where fiber optics cannot reach, we have deployed advanced 'Edge Computing' solutions. These systems cache high-resolution content locally during off-peak hours, ensuring a sub-second response time for student queries during the school day regardless of external internet conditions.\n\nThis architecture ensures that digital learning never stops, even in the event of extreme weather or regional outages. The Digital Highway is more than an infrastructure project; it is a democratic mandate to ensure that information is a shared resource for all children in Manipur."
        }
      ];
    } else if (init.id === '3') {
      icon = <Users className="w-10 h-10" />;
      sections = [
        {
          head: "The Pedagogy of Excellence",
          body: "We believe that the teacher is the primary catalyst for societal transformation. Our 'Teacher Empowerment Directive' has retrained over 15,000 educators in the latest research-backed pedagogical frameworks. This involves a total pivot from legacy lecture methods to 'Inquiry-Based Facilitation' and active student-centric learning.\n\nOur conclaves are led by national-level cognitive scientists and focused on Foundational Literacy and Numeracy (FLN). Teachers are trained to utilize digital diagnostic tools to track individual student progress, allowing for a level of precision in the classroom that was previously impossible."
        },
        {
          head: "The Master Mentor Network",
          body: "To sustain the excellence cultivated during our national conclaves, we have established a decentralized network of 450 'Master Mentors.' These elite educators conduct weekly peer-review sessions and on-site pedagogical audits within their respective districts, providing real-time support to their colleagues.\n\nThis peer-to-peer mentorship model ensures that best practices are shared instantly across the state. Our Master Mentors also act as the primary liaison between the classroom and the Ministry's strategic planners, ensuring that our policies are always grounded in the daily realities of our schools."
        },
        {
          head: "Professional Growth and Global Exposure",
          body: "Our empowerment program is linked to a transparent 'Pedagogy Performance Index.' Educators who demonstrate exceptional growth in their students' learning outcomes are fast-tracked for international exchange programs and leadership roles within the state administration.\n\nThis meritocratic system has reinvigorated the teaching profession in Manipur, attracting high-potential youth back to the noble vocation of education. By investing in the human capital of our educators, we are securing the long-term intellectual sovereignty of our state."
        }
      ];
    } else if (init.id === '4') {
      icon = <GraduationCap className="w-10 h-10" />;
      sections = [
        {
          head: "The Industry-Ready Mandate",
          body: "In a rapidly evolving global economy, traditional academic degrees must be supplemented with specialized, high-demand skills. Our 'Vocational Training Initiative' integrates industry-standard technical labs into higher secondary schools, focusing on sectors where Manipur has a competitive advantage.\n\nFrom drone technology and precision agriculture to digital textile craft and renewable energy systems, our vocational tracks are designed in direct collaboration with national skill councils. This ensures that every certification we issue is recognized by global industry giants, providing our graduates with an immediate pipeline to high-value employment."
        },
        {
          head: "Entrepreneurial Incubators",
          body: "Beyond technical skills, we are fostering a culture of 'Educational Entrepreneurship.' Our vocational labs act as incubators where students can develop prototypes and business models for local challenges. We provide mentorship in intellectual property, financial management, and global supply chain logistics.\n\nThis approach ensures that our youth are not just seeking jobs but creating them. By empowering students to become creators and solution-architects, we are building a state economy that is self-reliant and resilient to external market shifts."
        },
        {
          head: "The Global Skills Bridge",
          body: "Our vocational training programs also include mandatory language proficiency and digital ethics modules, preparing our students for international careers. We have signed MoUs with leading technology firms to provide virtual internships and project-based learning opportunities directly to our rural schools.\n\nThis 'Global Bridge' ensure that a student from a remote village in Manipur can compete for technical roles in the world's leading innovation hubs. Our mission is to ensure that 'Made in Manipur' intelligence is synonymous with global excellence."
        }
      ];
    }

    return renderDetailedSubpage(init.title, "Strategic Project Dossier", icon, sections);
  }

  // Handle individual News items
  if (type === 'news' && data) {
    const news = data as NewsItem & { content?: string };
    return (
      <section className="py-24 bg-brand-black min-h-screen animate-in fade-in slide-in-from-bottom-4 duration-1000 transition-colors duration-1000">
        <div className="max-w-3xl mx-auto px-6">
          <BackButton />
          <article className="space-y-16">
            <header className="space-y-8">
              <div className="flex items-center space-x-6">
                <span className="text-brand-gold font-black text-[9px] uppercase tracking-[0.4em] border border-brand-gold/20 px-3 py-1">
                  OFFICIAL ARCHIVE / {news.tag}
                </span>
                <span className="text-brand-slate text-[9px] font-bold uppercase tracking-[0.4em]">
                  {news.date}
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-brand-text tracking-tighter leading-[0.9] serif italic transition-colors duration-700">
                {news.title}
              </h1>
              <div className="h-px w-20 bg-brand-gold/40"></div>
            </header>
            <div className="prose prose-invert prose-lg max-w-none text-brand-slate space-y-10 leading-relaxed font-light text-justify transition-colors duration-700">
               <div className="text-brand-gold text-xl md:text-2xl italic mb-16 border-l border-brand-gold/30 pl-10 py-2">
                 {news.excerpt}
               </div>
               {news.content?.split('\n\n').map((para, idx) => (
                 <p key={idx} className="text-brand-text">{para}</p>
               ))}
            </div>
          </article>
        </div>
      </section>
    );
  }

  // Other detail implementations
  if (type === 'digital-home') {
    return renderDetailedSubpage(
      "Digital Home",
      "Gateway to Sovereign Learning",
      <Layout className="w-10 h-10" />,
      [
        {
          head: "The Central Intelligence Node",
          body: "The Digital Home serves as the primary interface between the Secretariat and the student body. It is designed as a high-performance ecosystem where administrative transparency meets pedagogical innovation. Through this portal, every child in Manipur accesses a unified curriculum, verified by the state board and enhanced with global standard modules.\n\nOur architecture prioritizes low-latency access, ensuring that even in regions with intermittent connectivity, the Digital Home remains a reliable source of truth. We have integrated edge-computing solutions that allow for offline synchronization of critical resources, effectively neutralizing the digital divide."
        },
        {
          head: "Unified Student Identity (USI)",
          body: "At the core of our Digital Home is the USI—a blockchain-backed identity system that tracks a student's progress from primary to vocational levels. This system ensures that academic records are immutable, portable, and instantly verifiable for future scholarships and global career opportunities. It eliminates traditional bureaucratic delays in transcript processing and merit verification."
        }
      ]
    );
  }

  if (type === 'strategic-vision') {
    return renderDetailedSubpage(
      "Strategic Vision",
      "The Cognitive Renaissance Roadmap",
      <Target className="w-10 h-10" />,
      [
        {
          head: "Architecting Intellectual Sovereignty",
          body: "The Strategic Vision of Minister Th. Basanta Singh is rooted in the concept of 'Intellectual Sovereignty.' We believe that for Manipur to thrive, it must transition from a resource-dependent economy to a knowledge-first state. This roadmap defines our trajectory for the next decade, focusing on three core pillars: Precision Pedagogy, Infrastructure Resilience, and Meritocratic Governance.\n\nOur vision transcends mere literacy. We are building an ecosystem where logic, computational thinking, and ethical leadership are taught as foundational skills. This ensures that the youth of Manipur are not just participants in the global economy but its primary architects."
        },
        {
          head: "The 2030 Human Capital Mandate",
          body: "By 2030, our mandate aims for 100% digital fluency across all demographics. This includes a state-wide retraining program for educators and the establishment of 'Innovation Hubs' in every district. These hubs act as incubators for local talent, bridging the gap between classroom theory and real-world industrial application."
        }
      ]
    );
  }

  if (type === 'project-dashboard') {
    return renderDetailedSubpage(
      "Project Dashboard",
      "Live Mission Performance Metrics",
      <BarChart3 className="w-10 h-10" />,
      [
        {
          head: "Real-Time Administrative Oversight",
          body: "The Project Dashboard is our commitment to radical transparency. It provides a live view into the status of the 'School Fagathansi Mission' and other key infrastructure projects. Every rupee spent and every brick laid is logged within this system, allowing the public to monitor progress in real-time.\n\nWe utilize satellite imagery and on-ground sensor data to verify project milestones. This data-driven approach allows the Ministry to identify bottlenecks before they impact delivery timelines, ensuring that our ambitious goals are met with military-grade precision."
        },
        {
          head: "Infrastructure Quality Index (IQI)",
          body: "Every school renovation project is measured against the IQI—a comprehensive set of 50 benchmarks including seismic safety, digital readiness, and environmental sustainability. This dashboard displays the current IQI ranking for every district, fostering a healthy competition for excellence between local administrative zones."
        }
      ]
    );
  }

  if (type === 'global-updates') {
    return renderDetailedSubpage(
      "Global Updates",
      "Manipur on the International Stage",
      <Newspaper className="w-10 h-10" />,
      [
        {
          head: "Diplomatic Academic Partnerships",
          body: "Manipur is no longer isolated in its educational pursuits. The Global Updates portal tracks our growing list of international collaborations. We have established research exchange programs with leading universities in Southeast Asia and Europe, ensuring our curriculum remains at the absolute frontier of modern knowledge.\n\nThese updates cover international academic conclaves attended by the Minister and the successful placement of Manipuri scholars in global research institutions. We are positioning our state as a key intellectual partner in the 'Act East' policy framework."
        },
        {
          head: "Global Recognition & Benchmarking",
          body: "Our reforms have attracted the attention of international educational observers. This section archives reports from global agencies that highlight the 'Manipur Model' as a successful case study for rapid educational transformation in challenging terrains. We continue to benchmark our progress against the highest global standards."
        }
      ]
    );
  }

  if (type === 'connect-detail') {
    return (
      <section className="py-24 bg-brand-black min-h-screen animate-in fade-in slide-in-from-bottom-4 duration-1000 transition-colors duration-1000">
        <div className="max-w-4xl mx-auto px-6">
          <BackButton />
          <header className="mb-20 text-center">
            <div className="flex justify-center mb-8">
              <div className="p-4 bg-brand-gold/5 rounded-full border border-brand-gold/10 text-brand-gold">
                <Send className="w-10 h-10" />
              </div>
            </div>
            <div className="text-brand-gold font-black tracking-[0.6em] uppercase text-[10px] mb-6">Sovereign Inquiry Portal</div>
            <h1 className="text-6xl md:text-8xl font-bold text-brand-text tracking-tighter leading-[0.85] serif italic transition-colors duration-700">Send Enquiries.</h1>
            <p className="text-brand-slate mt-8 text-lg md:text-xl font-light max-w-2xl mx-auto transition-colors duration-700">
              Direct access to the Secretariat of Education. Your communication is routed directly to <span className="text-brand-gold font-bold">minister.edu@manipur.gov.in</span> via Gmail in a new tab.
            </p>
            <div className="h-px w-24 bg-brand-gold/30 mx-auto mt-12"></div>
          </header>

          <div className="mt-20">
            {isSuccess ? (
              <div className="bg-brand-dark/20 border border-brand-gold/20 rounded-[3rem] p-16 md:p-24 text-center space-y-8 animate-in zoom-in-95 duration-700 transition-colors">
                <div className="w-20 h-20 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-10 h-10 text-brand-gold" />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-brand-text tracking-tight transition-colors">Initialising Gmail...</h3>
                <p className="text-brand-slate text-lg max-w-md mx-auto transition-colors">Gmail has been opened in a new tab for you to finalize and send your official enquiry.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="bg-brand-dark/20 border border-brand-dark/10 rounded-[3rem] p-8 md:p-16 shadow-2xl space-y-12 transition-colors">
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-brand-gold uppercase tracking-[0.3em]">Full Name</label>
                    <input 
                      required
                      type="text" 
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      className="w-full bg-transparent border-b border-brand-dark/20 py-4 text-brand-text focus:outline-none focus:border-brand-gold transition-colors font-medium placeholder:text-brand-slate/40"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-brand-gold uppercase tracking-[0.3em]">Official Email</label>
                    <input 
                      required
                      type="email" 
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      className="w-full bg-transparent border-b border-brand-dark/20 py-4 text-brand-text focus:outline-none focus:border-brand-gold transition-colors font-medium placeholder:text-brand-slate/40"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black text-brand-gold uppercase tracking-[0.3em]">Subject of Matter</label>
                  <input 
                    required
                    type="text" 
                    value={formState.subject}
                    onChange={(e) => setFormState({...formState, subject: e.target.value})}
                    className="w-full bg-transparent border-b border-brand-dark/20 py-4 text-brand-text focus:outline-none focus:border-brand-gold transition-colors font-medium placeholder:text-brand-slate/40"
                    placeholder="Brief subject of your enquiry"
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black text-brand-gold uppercase tracking-[0.3em]">Enquiry Details</label>
                  <textarea 
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    className="w-full bg-transparent border-b border-brand-dark/20 py-4 text-brand-text focus:outline-none focus:border-brand-gold transition-colors font-medium resize-none placeholder:text-brand-slate/40"
                    placeholder="Please provide comprehensive details regarding your query..."
                  ></textarea>
                </div>

                <div className="pt-6">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full group relative overflow-hidden flex items-center justify-center space-x-6 py-6 md:py-8 bg-brand-gold text-brand-black font-black text-[10px] md:text-xs uppercase tracking-[0.5em] transition-all hover:bg-brand-text hover:text-brand-black active:scale-95 disabled:opacity-50 rounded-2xl"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Opening Gmail...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Enquiry</span>
                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[8px] text-center text-brand-slate font-bold uppercase tracking-[0.3em] leading-relaxed transition-colors">
                  Submitting will open Gmail in a new tab to send the inquiry to <span className="text-brand-text">minister.edu@manipur.gov.in</span>.
                </p>
              </form>
            )}
            
            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center border-t border-brand-dark/10 pt-16 transition-colors">
              <a 
                href="https://maps.app.goo.gl/n7wgkuGYM4t2PCcb7" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="space-y-3 group"
              >
                <MapPin className="w-6 h-6 text-brand-gold mx-auto group-hover:scale-110 transition-transform" />
                <p className="text-[10px] font-black text-brand-gold uppercase tracking-widest">Secretariat</p>
                <p className="text-brand-text text-sm group-hover:text-brand-gold transition-colors">Complex A, Imphal, Manipur</p>
              </a>
              <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=minister.edu@manipur.gov.in" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="space-y-3 group"
              >
                <Mail className="w-6 h-6 text-brand-gold mx-auto group-hover:scale-110 transition-transform" />
                <p className="text-[10px] font-black text-brand-gold uppercase tracking-widest">Official Email</p>
                <p className="text-brand-text text-sm group-hover:text-brand-gold transition-colors">minister.edu@manipur.gov.in</p>
              </a>
              <a 
                href="https://education.manipur.gov.in" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="space-y-3 group"
              >
                <Globe className="w-6 h-6 text-brand-gold mx-auto group-hover:scale-110 transition-transform" />
                <p className="text-[10px] font-black text-brand-gold uppercase tracking-widest">Portal</p>
                <p className="text-brand-text text-sm group-hover:text-brand-gold transition-colors">education.manipur.gov.in</p>
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return null;
};

export default DetailView;
