import type {
  CertificationItem,
  CommunityItem,
  CompetencyGroup,
  EducationItem,
  ExperienceItem,
  ProfileInfo,
  ProjectItem,
  ResearchItem,
} from '../types/portfolio';

export const profileData: ProfileInfo = {
  name: 'Feriyan Eka Nanda',
  monogram: 'FEN',
  roleLine: 'Data Entry | Software Developer | AI & Machine Learning',
  headline: 'Building web systems, applied ML pipelines, and reliable data workflows.',
  location: 'Depok, Indonesia',
  summary: [
    'Undergraduate Informatics student at Universitas Gunadarma with experience in software development, data entry, data analysis, artificial intelligence, and cybersecurity. Experienced in developing web applications, REST APIs, database-driven systems, and authentication mechanisms using various programming languages and frameworks.',
    'Experienced in data processing, machine learning, classification, regression, and natural language processing. Conducted research on Transformer-based Indonesian hoax detection using IndoBERT, machine learning classifiers, GPT-3.5 Turbo, and domain credibility analysis.',
    'Currently focusing on Artificial Intelligence, Machine Learning, Data Analytics, Software Engineering, and Cybersecurity.',
  ],
  socialLinks: {
    github: 'https://github.com/feriyanwyn',
    linkedin: 'https://linkedin.com/in/feriyan-eka-nanda',
    email: 'feriyanekananda@gmail.com',
    portfolio: 'https://portfolio-feriyan.vercel.app',
    whatsapp: '+62 821-2449-7842',
    whatsappUrl: 'https://wa.me/6282124497842',
  },
  cvUrl: '/Feriyan_Eka_Nanda_CV.pdf',
};

export const competenciesData: CompetencyGroup[] = [
  {
    id: 'software-dev',
    title: 'Software Development',
    items: [
      'Web Application Development',
      'Full-Stack Development',
      'REST API Development',
      'Backend Development',
      'Frontend Development',
      'Database Management',
      'Authentication & Authorization',
      'Object-Oriented Programming',
    ],
  },
  {
    id: 'data-ai',
    title: 'Data & Artificial Intelligence',
    items: [
      'Data Analysis',
      'Data Preprocessing',
      'Machine Learning',
      'Natural Language Processing',
      'Classification',
      'Regression',
      'Transformer Models',
      'Large Language Models (LLMs)',
      'Data Visualization',
    ],
  },
  {
    id: 'technologies',
    title: 'Technologies',
    items: [
      'Python',
      'JavaScript',
      'Go',
      'PHP',
      'C#',
      'React.js',
      'Next.js',
      'Node.js',
      'Express.js',
      'Tailwind CSS',
      'PostgreSQL',
      'MySQL',
      'Redis',
      'Docker',
      'Socket.io',
      'Git',
    ],
  },
];

export const technicalInterestsData: string[] = [
  'Artificial Intelligence',
  'Machine Learning',
  'Data Analytics',
  'Natural Language Processing',
  'Software Engineering',
  'Web Development',
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'staycazion',
    role: 'Programmer',
    organization: 'Staycazion',
    period: 'Oct 2026 - Nov 2026',
    responsibilities: [
      'Built Staycazion, a hotel booking web application, with Go (backend), Next.js and Tailwind CSS (frontend), and PostgreSQL, containerized with Docker.',
      'Integrated the Nuitee third-party API and two payment gateways (Midtrans and Stripe) into the booking flow.',
      'Implemented real-time communication with Socket.io, Redis, and an OpenAI-powered chatbot for customers.',
      'Wrote unit tests to support code quality and reliable releases.',
    ],
    stack: ['Go', 'Next.js', 'Tailwind CSS', 'PostgreSQL', 'Docker', 'Redis', 'Socket.io', 'Midtrans', 'Stripe'],
  },
  {
    id: 'wordpress-intern',
    role: 'Intern, Full-Stack WordPress Developer',
    organization: 'Internship',
    period: 'Jan 2026 - Mar 2026',
    responsibilities: [
      'Managed and customized WordPress themes and plugins for company websites.',
    ],
    stack: ['WordPress', 'PHP', 'HTML', 'CSS'],
  },
  {
    id: 'satpol-pp',
    role: 'Data Entry Technician',
    organization: 'SATPOL PP Jakarta Pusat',
    period: 'Sep 2023 - Aug 2026',
    responsibilities: [
      'Managed and entered administrative data accurately according to operational requirements.',
      'Verified and updated records to maintain data accuracy and consistency.',
      'Organized and maintained data-related documents and administrative records.',
      'Utilized computer applications and digital tools to support daily data management processes.',
    ],
  },
  {
    id: 'cnc-operator',
    role: 'Computer Numerical Control Operator',
    organization: 'PT Argatama Multi Agung',
    period: 'Jun 2021 - Sep 2021',
    responsibilities: [
      'Operated CNC machines in accordance with established work procedures.',
      'Assisted in the production process and ensured all tasks complied with technical instructions.',
      'Inspected work results and maintained accuracy throughout the production process.',
      'Followed safety procedures and maintained work discipline in an industrial environment.',
    ],
  },
];

export const researchData: ResearchItem = {
  id: 'hoax-detection-research',
  institution: 'Gunadarma University',
  level: 'Undergraduate Research',
  title: 'Implementation of Transformer-Based Indonesian Hoax News Detection Using IndoBERT, Machine Learning, and Large Language Models (LLM)',
  highlights: [
    'Researched the implementation of Transformer-based models for Indonesian hoax news detection.',
    'Developed a multi-layer detection framework integrating IndoBERT, machine learning classifiers, GPT-3.5 Turbo, and domain credibility analysis.',
    'Processed and analyzed 5,040 Indonesian news articles for factual and hoax classification.',
    'Evaluated SVM, Random Forest, and Naive Bayes models using IndoBERT-based 768-dimensional semantic embeddings.',
  ],
  metrics: [
    { label: 'Dataset Size', value: '5,040 articles' },
    { label: 'Embedding Dim', value: '768-D IndoBERT' },
    { label: 'Linear SVM Accuracy', value: '99.80%' },
    { label: 'Weighted F1-Score', value: '0.9980' },
  ],
  technologies: ['IndoBERT', 'SVM', 'Random Forest', 'Naive Bayes', 'GPT-3.5 Turbo', 'NLP', 'Domain Credibility Analysis'],
};

export const projectsData: ProjectItem[] = [
  {
    id: 'staycazion-platform',
    title: 'Staycazion Hotel Booking Platform',
    category: 'Full-Stack',
    kind: 'Experience Build',
    year: '2026',
    featured: true,
    summary: 'Full-stack hotel booking web application built with Go, Next.js, Tailwind CSS, PostgreSQL, and Docker, integrating Nuitee, Midtrans, Stripe, Socket.io, Redis, and an OpenAI customer chatbot.',
    overview: 'End-to-end hotel reservation platform engineered with a Go backend service, Next.js and Tailwind CSS frontend, and PostgreSQL database packaged in Docker containers. Supports third-party hotel inventory via Nuitee, dual payment processing with Midtrans and Stripe, real-time messaging backed by Socket.io and Redis, an OpenAI customer support assistant, and unit test coverage.',
    highlights: [
      'Go REST backend paired with Next.js and Tailwind CSS frontend',
      'Nuitee third-party hotel API integration in the booking workflow',
      'Dual payment gateway support: Midtrans and Stripe',
      'Real-time communication using Socket.io, Redis, and an OpenAI customer chatbot',
      'Containerized deployment setup with Docker and PostgreSQL',
    ],
    technologies: ['Go', 'Next.js', 'Tailwind CSS', 'PostgreSQL', 'Docker', 'Redis', 'Socket.io', 'Midtrans', 'Stripe'],
  },
  {
    id: 'ai-content-assistant',
    title: 'AI Content Assistant',
    category: 'AI & CV',
    kind: 'Project',
    summary: 'Web-based AI content assistant that provides content recommendations based on current trends and relevance.',
    overview: 'A web-based tool that applies AI analysis to surface relevant content ideas based on current trends, supporting content planning and decision-making.',
    highlights: [
      'Trend and relevance analysis for content ideation',
      'AI-based recommendation workflow',
      'Web interface built for planning and decision support',
    ],
    technologies: ['Python', 'JavaScript', 'AI / ML'],
  },
  {
    id: 'chicken-detection-tracking',
    title: 'Chicken Detection and Tracking',
    category: 'AI & CV',
    kind: 'Project',
    summary: 'Computer vision system for detecting and tracking chickens from video or image input while maintaining object identities.',
    overview: 'A computer vision pipeline that detects chickens in video frames and images, applying multi-object tracking to monitor movement and preserve individual identities across frames.',
    highlights: [
      'Object detection across video and image inputs',
      'Multi-object tracking with identity persistence',
      'Movement monitoring across consecutive frames',
    ],
    technologies: ['Python', 'Computer Vision', 'Object Detection', 'Object Tracking'],
  },
  {
    id: 'social-media-hoax-detection',
    title: 'Social Media Hoax Detection',
    category: 'AI & CV',
    kind: 'Project',
    summary: 'System for detecting potential hoax news distributed through the social media platform X using text processing and machine learning.',
    overview: 'An NLP and machine learning pipeline designed to process, classify, and analyze posts shared on platform X to flag potential hoax news.',
    highlights: [
      'Text preprocessing for social media posts from platform X',
      'Machine learning classification pipeline',
      'Automated analysis of factual versus hoax indicators',
    ],
    technologies: ['Python', 'Machine Learning', 'NLP', 'Text Processing'],
  },
  {
    id: 'web-based-voting-system',
    title: 'Web-Based Voting System',
    category: 'Full-Stack',
    kind: 'Project',
    summary: 'Web-based voting platform managing user authentication, voting workflows, database records, and result processing.',
    overview: 'A database-driven web voting platform handling user authentication, vote casting, record persistence, and automated result tabulation.',
    highlights: [
      'User authentication and participation management',
      'Database-backed vote recording and validation',
      'Automated voting result processing',
    ],
    technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'unity-3d-adventure-game',
    title: 'Unity 3D Adventure Game',
    category: 'Games',
    kind: 'Project',
    summary: '3D adventure game built in Unity featuring player movement, camera control, character animation, and interactive gameplay.',
    overview: 'A 3D adventure game developed using C# and Unity built-in physics and animation systems, covering player locomotion, camera rigging, and interactive world elements.',
    highlights: [
      'Player movement and third-person camera control',
      'Character animation state integration',
      'Gameplay mechanics powered by C# and Unity physics',
    ],
    technologies: ['Unity', 'C#', '3D Physics'],
  },
  {
    id: 'roblox-game',
    title: 'Roblox Game',
    category: 'Games',
    kind: 'Project',
    summary: 'Interactive game built with Roblox Studio and Lua scripting, implementing gameplay mechanics and player interactions.',
    overview: 'An interactive Roblox experience featuring custom gameplay mechanics, player interaction flows, and in-game systems scripted in Lua.',
    highlights: [
      'Custom gameplay mechanics in Lua',
      'Player interaction and in-game event systems',
      'Environment assembly in Roblox Studio',
    ],
    technologies: ['Roblox Studio', 'Lua'],
  },
];

export const educationData: EducationItem[] = [
  {
    id: 'gunadarma',
    institution: 'Gunadarma University',
    degree: 'Bachelor of Informatics',
    period: '2023 - Present',
    gpa: '3.78',
    location: 'Depok, Indonesia',
  },
  {
    id: 'smk-pgri-2',
    institution: 'SMK PGRI 2 Cibinong',
    degree: 'Computer and Network Engineering',
    period: '2020 - 2023',
    location: 'Bogor, Indonesia',
  },
];

export const communityData: CommunityItem[] = [
  {
    id: 'hut-ri-secretary',
    role: 'Secretary',
    organization: 'HUT RI Celebration Committee',
    period: '2025 & 2026',
    responsibilities: [
      'Managed administrative tasks and event documentation throughout the committee activities.',
      'Assisted in preparing schedules, coordination materials, and event documentation.',
      'Supported coordination between committee members during event preparation and execution.',
    ],
  },
  {
    id: 'rekrut-04',
    role: 'Documentation Team',
    organization: 'Rekrut 04',
    period: '2023 - 2026',
    responsibilities: [
      'Handled photo and video documentation for organizational activities and events.',
      'Organized event documentation for archival and publication purposes.',
      'Participated in organizational activities, community programs, and tournaments.',
    ],
  },
  {
    id: 'semak',
    role: 'Documentation Team',
    organization: 'SEMAK (Sedekah Maksimal)',
    period: '2026',
    responsibilities: [
      'Handled photo and video documentation during community activities.',
      'Organized and maintained event documentation for archival and publication purposes.',
      'Supported the documentation needs of the event team throughout the activities.',
    ],
  },
  {
    id: 'entrepreneurship-secretary',
    role: 'Secretary',
    organization: 'Entrepreneurship Division, Student Association',
    period: '2026',
    responsibilities: [
      'Managed administrative activities and documentation for the Entrepreneurship Division.',
      'Assisted in planning and executing fundraising and business activities.',
      'Coordinated with division members to support organizational programs and activities.',
    ],
  },
];

export const certificationsData: CertificationItem[] = [
  {
    id: 'dicoding-financial-2026',
    title: 'Introduction to Financial Literacy',
    issuer: 'Dicoding Indonesia',
    year: '2026',
  },
  {
    id: 'dicoding-ai-2026',
    title: 'Belajar Dasar AI',
    issuer: 'Dicoding Indonesia',
    year: '2026',
  },
  {
    id: 'vmlepkom-db-2025',
    title: 'Database for Beginner',
    issuer: 'VMLepKom Gunadarma University',
    year: '2025',
  },
  {
    id: 'vmlepkom-dbms-2024',
    title: 'Fundamental DBMS',
    issuer: 'VMLepKom Gunadarma University',
    year: '2024',
  },
  {
    id: 'vmlepkom-web-2024',
    title: 'Web Programming',
    issuer: 'VMLepKom Gunadarma University',
    year: '2024',
  },
  {
    id: 'vmlepkom-web-beg-2024',
    title: 'Web Programming for Beginner',
    issuer: 'VMLepKom Gunadarma University',
    year: '2024',
  },
  {
    id: 'tkj-2023',
    title: 'Kompetensi Keahlian Teknik Komputer & Jaringan',
    issuer: 'Vocational Competency Certification',
    year: '2023',
  },
  {
    id: 'data-entry-2023',
    title: 'Data Entry Operator',
    issuer: 'Certification',
    year: '2023',
  },
  {
    id: 'english-2023',
    title: 'English Language Proficiency Test',
    issuer: 'Language Assessment',
    year: '2023',
  },
];
