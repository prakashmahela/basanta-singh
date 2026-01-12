
import React from 'react';
import { BookOpen, Users, Building2, Globe, GraduationCap, Laptop, Award, Rocket, CheckCircle } from 'lucide-react';
import { Initiative, Achievement, NavItem, Milestone, NewsItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Vision', href: '#vision' },
  { label: 'Initiatives', href: '#initiatives' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'News', href: '#news' },
];

export const INITIATIVES: Initiative[] = [
  {
    id: '1',
    title: 'School Fagathansi Mission',
    description: 'A flagship initiative to improve government schools, enhancing infrastructure and quality of education across Manipur.',
    icon: <Building2 className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800',
    accent: '#c5a059' // Gold
  },
  {
    id: '2',
    title: 'Digital Classrooms',
    description: 'Integrating modern technology and smart boards in rural schools to bridge the digital divide.',
    icon: <Laptop className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&q=80&w=800',
    accent: '#10b981' // Emerald
  },
  {
    id: '3',
    title: 'Teacher Empowerment',
    description: 'Regular training programs and performance-based incentives for educators to ensure world-class teaching standards.',
    icon: <Users className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1524178232363-1fb28f74b0cd?auto=format&fit=crop&q=80&w=800',
    accent: '#6366f1' // Indigo
  },
  {
    id: '4',
    title: 'Vocational Training',
    description: 'Introducing skill-based courses in higher secondary schools to prepare students for the modern job market.',
    icon: <GraduationCap className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1523240715632-61014138e05c?auto=format&fit=crop&q=80&w=800',
    accent: '#FF9933' // Saffron
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: '1', label: 'Schools Revitalized', value: '1000', suffix: '+' },
  { id: '2', label: 'Student Enrolment', value: '15', suffix: '%' },
  { id: '3', label: 'Digital Labs', value: '500', suffix: '+' },
  { id: '4', label: 'Teacher Workshops', value: '250', suffix: '+' },
];

export const MILESTONES: Milestone[] = [
  {
    year: '2022',
    title: 'Assumed Office',
    description: 'Appointed as the Education Minister of Manipur, marking the beginning of a new era of reform.',
    icon: <Rocket className="w-5 h-5" />,
  },
  {
    year: '2022 Q3',
    title: 'School Fagathansi 2.0',
    description: 'Launch of the second phase of the flagship school improvement mission across all 60 constituencies.',
    icon: <Building2 className="w-5 h-5" />,
  },
  {
    year: '2023 Q1',
    title: 'NEP 2020 Implementation',
    description: 'Spearheaded the integration of the New Education Policy, modernizing curricula for state schools.',
    icon: <BookOpen className="w-5 h-5" />,
  },
  {
    year: '2023 Q4',
    title: 'Digital Highway Project',
    description: 'Connected 500+ rural schools to high-speed internet and digital learning platforms.',
    icon: <Globe className="w-5 h-5" />,
  },
  {
    year: '2024',
    title: 'Excellence Award',
    description: 'Recognized for outstanding leadership in educational infrastructure development in Northeast India.',
    icon: <Award className="w-5 h-5" />,
  },
];

export const NEWS_UPDATES: (NewsItem & { content?: string })[] = [
  {
    id: 'n1',
    date: 'Oct 24, 2024',
    title: 'Inauguration of New Science Block at Thoubal',
    excerpt: 'Minister Th. Basanta Singh inaugurated a state-of-the-art science block to foster STEM education.',
    tag: 'Infrastructure',
    accent: '#c5a059',
    content: "The recent inauguration of the state-of-the-art Science Block in Thoubal marks a decisive advancement in our mission to bring frontier scientific infrastructure to the heart of rural Manipur. This multi-level facility represents the zenith of contemporary laboratory design, strictly adhering to international safety protocols and academic standards. Under the personal oversight of Minister Th. Basanta Singh, the project was fast-tracked to ensure that students from underserved districts no longer face a deficit in exploratory resources.\n\nThe pedagogical strategy integrated within this block transcends conventional rote learning. We have installed specialized laboratories for Applied Physics, Chemical Synthesis, and advanced Molecular Biology. These labs are equipped with high-precision instruments—including digital spectrophotometers and signal generators—that were previously inaccessible to school-level pupils in the state. By democratizing access to high-tier equipment, we are effectively lowering the intellectual barrier for students aspiring toward careers in medicine, engineering, and aerospace.\n\nFurthermore, the structural design of the Thoubal Science Block serves as a prototype for future green-infrastructure deployments. It incorporates passive cooling systems, specialized gray-water filtration for laboratory discharge, and a distributed solar array that ensures 100% uptime for digital simulation modules. This 'Sovereign Technical Hub' is expected to cater to over 1,500 students annually, fostering a generation of thinkers who are as grounded in environmental ethics as they are in scientific rigour. This landmark deployment is a core pillar of our broader state-wide revitalization strategy."
  },
  {
    id: 'n2',
    date: 'Oct 15, 2024',
    title: 'Merit Scholarships for 5,000 Students Announced',
    excerpt: 'The Ministry has launched a new scholarship scheme for high-achieving students from underprivileged backgrounds.',
    tag: 'Policy',
    accent: '#FF9933',
    content: "In an unprecedented move to bridge the socioeconomic divide in academic attainment, Minister Th. Basanta Singh has officially ratified the 'Manipur Sovereign Merit & Equity Directive' for the 2024-2025 academic session. This comprehensive policy sanctions a full-spectrum financial grant for 5,000 students who have demonstrated exceptional intellectual capacity during the last state-wide standardized assessments. The primary objective is to ensure that cognitive excellence is never curtailed by financial austerity.\n\nThe administrative architecture of this program is revolutionary in its transparency. Utilizing a blockchain-verified merit list, the Ministry has eliminated all forms of human intervention in the selection process, ensuring that the grants are awarded purely on documented merit. This ‘Zero-Touch Governance’ model is the first of its kind in the region, serving as a benchmark for integrity in public service. The grant covers not only core tuition and specialized research materials but also includes a monthly allowance for extracurricular leadership training and digital literacy workshops.\n\nMinister Th. Basanta Singh emphasized during the policy briefing that these 5,000 scholars are being prepared for international competition. We have established a dedicated ‘Scholarship Support Node’ within the Secretariat to provide these students with direct access to mentorship from global industry leaders. This initiative is not merely a subsidy; it is a strategic investment in the intellectual capital of Manipur. By securing the futures of our brightest minds, we are securing the long-term prosperity and administrative resilience of our state."
  },
  {
    id: 'n3',
    date: 'Oct 02, 2024',
    title: 'Teacher Training Conclave in Imphal',
    excerpt: 'A three-day intensive workshop for primary school educators focused on foundational literacy and numeracy.',
    tag: 'Events',
    accent: '#10b981',
    content: "The 'Foundational Excellence Conclave,' a three-day intensive pedagogical summit held at the City Convention Centre in Imphal, has successfully concluded with the certification of over 2,500 primary educators. This assembly, led by the Ministry, represents a critical shift toward the 'Evidence-Based Classroom' model. The training specifically targeted Foundational Literacy and Numeracy (FLN) gaps identified during the 2023 State Education Audit, aligning local teaching methods with the National Education Policy 2020 framework.\n\nThe conclave featured masterclasses from renowned cognitive scientists and curriculum specialists who introduced the ‘Localized Inquiry Module.’ This method integrates indigenous Manipuri knowledge systems—including local geometry and folk linguistics—into the standard primary curriculum, making complex concepts more accessible and culturally resonant for young learners. Minister Th. Basanta Singh stated that the teacher is the ‘Architect of the State’s Intellectual Sovereignty,’ and as such, their professional well-being and expertise remain a high-priority cabinet mandate.\n\nTo ensure the findings of the conclave translate directly to improved student outcomes, the Ministry has deployed a real-time 'Pedagogy Monitoring App.' This tool allows teachers to log classroom challenges and receive immediate guidance from a centralized board of master-mentors. This feedback loop ensures that the excellence cultivated during the conclave is sustained throughout the academic year. The conclave has fostered a renewed sense of mission among our educators, positioning them as the frontline catalysts for the state's educational transformation."
  }
];
