export type LangCode = 'en' | 'de' | 'hi';

export interface ProjectItem {
  id: string;
  image: string;
  imageBg?: string;
  title: string;
  shortDesc: string;
  challenge: string;
  architecture: string;
  impact: string[];
  tech: string[];
  category: string;
  badge: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  clients: string;
  domain: string;
  location: string;
  period: string;
  points: string[];
  tech: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: string;
  skills: { name: string; level: number; highlight?: boolean }[];
}

export interface PortfolioTranslation {
  nav: {
    brand: string;
    home: string;
    skills: string;
    projects: string;
    experience: string;
    jobMatch: string;
    about: string;
    contact: string;
  };
  hero: {
    greeting: string;
    name: string;
    roles: string[];
    techLine: string;
    backendStatus: string;
    online: string;
    offline: string;
    chancenkarteBadge: string;
    availabilityBadge: string;
    locationBadge: string;
    description: string;
    btnProjects: string;
    btnResume: string;
    btnMatcher: string;
    btnPrint: string;
    stats: {
      yearsLabel: string;
      latencyLabel: string;
      uptimeLabel: string;
      apisLabel: string;
    };
  };
  skillsSection: {
    title: string;
    subtitle: string;
    filterAll: string;
    groups: SkillGroup[];
  };
  projectsSection: {
    title: string;
    subtitle: string;
    viewDetails: string;
    modalChallenge: string;
    modalArchitecture: string;
    modalImpact: string;
    modalTech: string;
    modalClose: string;
    items: ProjectItem[];
  };
  experienceSection: {
    title: string;
    subtitle: string;
    clientsLabel: string;
    items: ExperienceItem[];
  };
  aboutSection: {
    title: string;
    paragraphs: string[];
    educationTitle: string;
    degree: string;
    university: string;
    period: string;
    anabin: string;
    cgpa: string;
    iotTitle: string;
    iotDesc: string;
    certsTitle: string;
    certs: string[];
    languagesTitle: string;
    languages: { name: string; level: string }[];
  };
  architecture: {
    title: string;
    subtitle: string;
    legacyBtn: string;
    optimizedBtn: string;
    latencyLabel: string;
    throughputLabel: string;
    uptimeLabel: string;
    legacySummary: string;
    optimizedSummary: string;
    clickHint: string;
    steps: {
      id: string;
      title: string;
      icon: string;
      legacyMetric: string;
      optimizedMetric: string;
      legacyDetail: string;
      optimizedDetail: string;
    }[];
  };
  matcher: {
    title: string;
    subtitle: string;
    placeholder: string;
    analyzeBtn: string;
    clearBtn: string;
    sampleLabel: string;
    samples: { label: string; text: string }[];
    scoreLabel: string;
    chancenkarteNote: string;
    matchedTitle: string;
    additionalTitle: string;
    proofTitle: string;
    emptyWarning: string;
  };
  githubSection: {
    title: string;
    subtitle: string;
    viewRepo: string;
    profileBtn: string;
    stars: string;
    updated: string;
  };
  contactSection: {
    title: string;
    getInTouch: string;
    intro: string;
    locationValue: string;
    workAuthValue: string;
    copyEmail: string;
    copiedEmail: string;
    revealPhone: string;
    nameLabel: string;
    namePlaceholder: string;
    nameRequired: string;
    nameMinLength: string;
    nameMaxLength: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailRequired: string;
    emailInvalid: string;
    messageLabel: string;
    messagePlaceholder: string;
    messageRequired: string;
    messageMinLength: string;
    messageMaxLength: string;
    sendBtn: string;
    sendingBtn: string;
    successMsg: string;
    savedNoEmailMsg: string;
    unexpectedMsg: string;
    rateLimitMsg: string;
    apiOfflineMsg: string;
    errorMsg: string;
    fixFormWarning: string;
  };
  footer: {
    aboutTitle: string;
    aboutText: string;
    linksTitle: string;
    followTitle: string;
    rights: string;
    visitorsLabel: string;
    visitorsByCountryTitle: string;
    noCountryData: string;
  };
}

export const TRANSLATIONS: Record<LangCode, PortfolioTranslation> = {
  en: {
    nav: {
      brand: 'AMAR SHARMA',
      home: 'Home',
      skills: 'Skills',
      projects: 'Projects',
      experience: 'Experience',
      jobMatch: 'Job Match',
      about: 'About',
      contact: 'Contact'
    },
    hero: {
      greeting: "Hi, I'm",
      name: 'Amar Sharma',
      roles: [
        'Full Stack .NET Developer',
        'C# & ASP.NET Core Specialist',
        'Angular & TypeScript Engineer',
        'Azure & SQL Server Architect'
      ],
      techLine: 'C# • ASP.NET Core • Angular 14+ • SQL Server • Microsoft Azure',
      backendStatus: 'Live .NET 10 API:',
      online: 'ONLINE',
      offline: 'OFFLINE',
      chancenkarteBadge: 'German Chancenkarte (Full Work Rights • 2-Week Trial Allowed)',
      availabilityBadge: 'Available Immediately',
      locationBadge: '13407 Berlin, Germany',
      description:
        'Full Stack Software Engineer with 3.5+ years of experience building reliable enterprise systems across Swiss industrial IoT (Sulzer) and banking domains. Re-architected RESTful APIs and microservices to cut latency by 75% while maintaining 99.9% cloud pipeline uptime.',
      btnProjects: 'Explore Projects',
      btnResume: 'Download CV (PDF)',
      btnMatcher: 'Recruiter Job-Fit Check',
      btnPrint: 'Print CV Summary',
      stats: {
        yearsLabel: 'Years Experience',
        latencyLabel: 'API Latency Cut',
        uptimeLabel: 'Cloud Uptime',
        apisLabel: 'REST APIs Built'
      }
    },
    skillsSection: {
      title: 'Core Technical Skills',
      subtitle: 'Enterprise .NET, Angular, Cloud & DevOps stack verified across industrial IoT and FinTech systems',
      filterAll: 'All Categories',
      groups: [
        {
          id: 'backend',
          title: 'Backend & Architecture',
          icon: 'fas fa-server',
          skills: [
            { name: 'C# / ASP.NET Core / Web API', level: 94, highlight: true },
            { name: 'ASP.NET MVC / LINQ / ADO.NET', level: 90 },
            { name: 'Entity Framework Core & Dapper', level: 90, highlight: true },
            { name: 'Microservices / Clean Architecture / SOLID', level: 88 },
            { name: 'CQRS / Design Patterns / Dependency Injection', level: 86 },
            { name: 'Swagger / OpenAPI', level: 90 }
          ]
        },
        {
          id: 'frontend',
          title: 'Frontend Development',
          icon: 'fas fa-code',
          skills: [
            { name: 'Angular (14+) & TypeScript', level: 88, highlight: true },
            { name: 'JavaScript (ES6+) / HTML5 / CSS3 / SCSS', level: 88 },
            { name: 'RxJS / NgRx State Management', level: 82 },
            { name: 'Bootstrap & Responsive UI', level: 90 },
            { name: 'Lazy Loading & REST API Integration', level: 88 }
          ]
        },
        {
          id: 'cloud',
          title: 'Database, Cloud & DevOps',
          icon: 'fas fa-cloud',
          skills: [
            { name: 'Microsoft SQL Server & T-SQL Tuning', level: 90, highlight: true },
            { name: 'Microsoft Azure (App Services, Blob, Containers, Azure SQL)', level: 84, highlight: true },
            { name: 'Docker & Kubernetes (K8s basics)', level: 80 },
            { name: 'CI/CD (GitHub Actions, Jenkins, Azure DevOps)', level: 82 },
            { name: 'Git / IIS / SFTP Ingestion Pipelines', level: 86 }
          ]
        },
        {
          id: 'testing',
          title: 'Testing, Security & AI',
          icon: 'fas fa-shield-alt',
          skills: [
            { name: 'OAuth 2.0 & JWT Role Authorization', level: 88, highlight: true },
            { name: 'Unit & Integration Testing (xUnit, NUnit, Moq)', level: 84 },
            { name: 'Postman / API Contract Testing', level: 90 },
            { name: 'AI Tooling (GitHub Copilot, ChatGPT, Claude)', level: 90 },
            { name: 'Agile / Scrum / Jira / Confluence', level: 88 }
          ]
        }
      ]
    },
    projectsSection: {
      title: 'Featured Enterprise Projects',
      subtitle: 'Production systems across Swiss Industrial IoT, FinTech Document Management, and Healthcare ERP',
      viewDetails: 'View Architecture & Impact',
      modalChallenge: 'Context & Challenge',
      modalArchitecture: 'Architecture & Engineering',
      modalImpact: 'Measurable Impact',
      modalTech: 'Tech Stack',
      modalClose: 'Close',
      items: [
        {
          id: 'sulzer-bluebox',
          image: 'assets/Sulzer.png',
          imageBg: '#FFFFFF',
          badge: 'Industrial IoT • Switzerland',
          category: 'IoT & Cloud',
          title: 'Sulzer BlueBox Industrial Analytics Suite',
          shortDesc:
            'Telemetry modules, live Angular 14+ analytics dashboards, and high-availability Azure/Docker backend pipelines for Swiss industrial IoT.',
          challenge:
            'Legacy REST endpoints and distributed cloud ingestion pipelines experienced high latency and occasional transaction drops across Azure Container Instances and SFTP endpoints.',
          architecture:
            'Re-engineered C# / ASP.NET Core REST APIs and payload serialization, refactored SQL Server clustered indexes & execution plans, and isolated distributed failures across Docker and Azure Blob/Container pipelines.',
          impact: [
            'Cut end-to-end API execution latency by nearly 75% across test and production.',
            'Maintained 99.9% cloud pipeline uptime across Azure Container Instances and SFTP feeds.',
            'Increased SQL Server application data throughput by 25%.'
          ],
          tech: ['C#', 'ASP.NET Core', 'Angular 14+', 'SQL Server', 'Azure', 'Docker']
        },
        {
          id: 'icici-fintech',
          image: 'assets/ICICI_Bank.png',
          imageBg: 'linear-gradient(180deg, #EA761C 0%, #C8381A 100%)',
          badge: 'FinTech • Banking Compliance',
          category: 'FinTech',
          title: 'ICICI Bank Core FinTech & Compliance Pipelines',
          shortDesc:
            'High-reliability core banking transaction pipelines engineered under strict banking data privacy and zero-AI proprietary protection rules.',
          challenge:
            'Mission-critical banking workflows required deterministic reliability, strict regulatory compliance, and zero external AI exposure of proprietary financial logic.',
          architecture:
            'Built and maintained C# / ASP.NET Core backend transaction services and optimized SQL Server stored procedures with strict security controls and root-cause observability.',
          impact: [
            'Maintained strict compliance with banking data privacy and zero-AI proprietary protection rules.',
            'Improved SQL Server data throughput by 25% and reduced production incidents.'
          ],
          tech: ['C#', '.NET', 'ASP.NET Core', 'SQL Server', 'Banking Security']
        },
        {
          id: 'lt-dart',
          image: 'assets/L&T_Finance.jpg',
          badge: 'FinTech • Document Management',
          category: 'FinTech',
          title: 'L&T Dart Financial System',
          shortDesc:
            'End-to-end financial Document Management Application with 40+ secure RESTful Web APIs, OAuth 2.0, JWT authorization, and Angular UI.',
          challenge:
            'Deliver a secure, role-restricted enterprise document workflow platform for high-volume financial operations on an aggressive schedule.',
          architecture:
            'Designed 40+ modular ASP.NET Core Web APIs protected by OAuth 2.0 and JWT role-based access control, paired with responsive Angular components and rapid schema validation.',
          impact: [
            'Delivered end-to-end system on schedule with 40+ production REST endpoints.',
            'Accelerated feature delivery by 25% via structured API scaffolding and validation.'
          ],
          tech: ['ASP.NET Core', 'Web API', 'Angular', 'OAuth 2.0', 'JWT', 'SQL Server']
        },
        {
          id: 'async-pdf-scheduler',
          image: 'assets/Chola_Bank.png',
          badge: 'FinTech • Automation',
          category: 'Backend',
          title: 'Asynchronous PDF Report Scheduler',
          shortDesc:
            'Automated asynchronous PDF report generation & splitting scheduler service eliminating user-facing request timeouts.',
          challenge:
            'Synchronous heavy PDF batch generation caused UI timeouts and blocked high-frequency financial workflows.',
          architecture:
            'Built an asynchronous C# / .NET background scheduler service decoupling report generation and agreement-based PDF splitting from HTTP request threads.',
          impact: [
            'Increased document batch throughput by 30%.',
            'Eliminated user-facing browser timeouts during peak batch runs.'
          ],
          tech: ['C#', '.NET', 'Background Services', 'Async Processing', 'SQL Server']
        },
        {
          id: 'hdfc-dms',
          image: 'assets/HDFC_Dart.webp',
          badge: 'Banking • High Frequency',
          category: 'FinTech',
          title: 'HDFC DMS Workflow Stabilization',
          shortDesc:
            'High-frequency Document Management System (DMS) integrations stabilized for reliable PAN-India banking file transactions.',
          challenge:
            'High-frequency banking document transactions suffered intermittent integration instability under peak load.',
          architecture:
            'Hardened API error handling, optimized SQL Server queries, and improved Angular-to-.NET integration resilience.',
          impact: [
            'Stabilized high-frequency banking file transactions reliably across production servers.',
            'Reduced production integration failures and improved operator responsiveness.'
          ],
          tech: ['Angular', '.NET', 'REST API', 'SQL Server']
        },
        {
          id: 'crown-worldwide',
          image: 'assets/Crown_Worldwide.png',
          imageBg: '#CC0001',
          badge: 'Enterprise Records • PAN India',
          category: 'Document Management',
          title: 'Crown Worldwide Group — Record Management',
          shortDesc:
            'Enterprise Document & Records Management platform enhancements deployed across PAN-India production servers.',
          challenge:
            'Multi-region enterprise record operations required dependable synchronization, fast search retrieval, and zero-downtime rollouts.',
          architecture:
            'Delivered .NET backend enhancements, REST API integrations, and Angular UI workflows across Crown Record Management production instances.',
          impact: [
            'Successfully deployed and stabilized enterprise record workflows on PAN-India servers.',
            'Improved operational reliability for large-scale corporate document tracking.'
          ],
          tech: ['.NET', 'Angular', 'REST API', 'SQL Server']
        },
        {
          id: 'enterprise-erp',
          image: 'assets/ERP_Project.png',
          imageBg: '#FFFFFF',
          badge: 'Enhanced Software Solutions • ERP',
          category: 'Enterprise ERP',
          title: 'In-House Enterprise ERP System',
          shortDesc:
            'Automated business approval workflows, master data synchronization, and OutSystems/C# backend modules for enterprise ERP.',
          challenge:
            'Manual business approvals and unindexed master data synchronization slowed onboarding and internal operations.',
          architecture:
            'Built core C# business logic layers, integrated OutSystems modules with encrypted key generation, and tuned SQL Server stored procedures.',
          impact: [
            'Improved user onboarding efficiency and transaction throughput by 20%.',
            'Protected data consistency across enterprise approval and master data routines.'
          ],
          tech: ['C#', 'SQL Server', 'OutSystems', 'Angular']
        },
        {
          id: 'abbott-portal',
          image: 'assets/Abbott.png',
          imageBg: '#FFFFFF',
          badge: 'Healthcare • Customer Portal',
          category: 'Healthcare',
          title: 'Abbott Customer Web Portal',
          shortDesc:
            'Responsive healthcare customer portals built with C#, ASP.NET MVC, SQL Server, HTML5/CSS3, and cryptographic token security.',
          challenge:
            'Customer-facing healthcare portals needed responsive UI, strict data integrity, and secure API token authentication.',
          architecture:
            'Developed C# / ASP.NET MVC web portals implementing cryptographic token generation for secure API calls and optimized SQL Server queries.',
          impact: [
            'Delivered responsive customer portals with hardened API authentication.',
            'Improved SQL query efficiency and reliability for enterprise database operations.'
          ],
          tech: ['C#', 'ASP.NET MVC', 'SQL Server', 'HTML5/CSS3']
        },
        {
          id: 'covid-shield',
          image: 'assets/Covid_Shield.jpg',
          badge: 'Graduation IoT Project • Award Winner',
          category: 'IoT & Hardware',
          title: 'Covid Shield — Social Distancing Alert System',
          shortDesc:
            'Graduation college IoT project (Arduino Uno, C++ & ultrasonic sensors) selected and showcased at the State-Level Avishkar Convention.',
          challenge:
            'Create a low-cost, reliable real-time physical proximity alert wearable/device during pandemic safety initiatives.',
          architecture:
            'Programmed Arduino Uno ultrasonic distance sensing and real-time alert thresholds in C++ with low-power response tuning.',
          impact: [
            'Selected & showcased at the prestigious State-Level Avishkar Convention.',
            'Recognized with State Level Avishkar Convention Award.'
          ],
          tech: ['Arduino Uno', 'C++', 'Ultrasonic Sensors', 'Embedded IoT']
        }
      ]
    },
    experienceSection: {
      title: 'Professional Experience',
      subtitle: '3.5+ years delivering enterprise .NET, Angular, SQL Server & Azure systems across DACH and FinTech clients',
      clientsLabel: 'Clients & Domain:',
      items: [
        {
          role: 'Software Developer',
          company: 'Wipro',
          clients: 'Sulzer (Switzerland) & ICICI Bank',
          domain: 'Industrial IoT & FinTech',
          location: 'Navi Mumbai, India',
          period: 'Dec 2024 – Oct 2026',
          points: [
            "Developed and deployed telemetry modules and live analytics dashboards for Sulzer's BlueBox industrial analytics suite using C#, ASP.NET Core, Angular 14+, Azure and GitHub Copilot.",
            'Followed strict banking data privacy and compliance protocols for ICICI Bank systems, adhering to zero-AI proprietary data protection rules while building core transaction pipelines.',
            'Re-engineered legacy RESTful API endpoints and payload serialization pipelines, cutting end-to-end API execution latency by nearly 75% across test and production environments.',
            'Led root-cause investigations isolating distributed transaction failures across Azure Container Instances, Docker containers, SFTP ingestion endpoints and backend data pipelines to maintain 99.9% uptime.',
            'Refactored complex T-SQL stored procedures, execution plans and clustered indexes on Microsoft SQL Server, increasing application data throughput by 25% and reducing production incidents.',
            'Collaborated in cross-border Agile/Scrum ceremonies with 10+ Swiss and Indian stakeholders, following Swiss enterprise coding and security standards.'
          ],
          tech: ['C#', 'ASP.NET Core', 'Angular 14+', 'Azure', 'Docker', 'SQL Server']
        },
        {
          role: 'Full Stack Engineer',
          company: 'Stridemex (OPC)',
          clients: 'L&T Finance, HDFC Bank',
          domain: 'Document Management Systems',
          location: 'Navi Mumbai, India',
          period: 'Feb 2024 – Oct 2024',
          points: [
            'L&T Dart Financial System: Built the end-to-end Document Management Application on schedule, designing 40+ secure RESTful Web APIs, JWT-based role authorization, OAuth 2.0 and responsive Angular UI components.',
            'Used AI-assisted scaffolding and schema validation to speed up feature delivery by 25%.',
            'Asynchronous Report Scheduler: Built and deployed an automated asynchronous PDF report generation scheduler service, increasing document batch throughput by 30% and removing user-facing timeouts.',
            'DMS Workflow Stability: Stabilized HDFC Document Management System (DMS) integrations to handle high-frequency banking file transactions reliably.'
          ],
          tech: ['ASP.NET Core', 'Angular', 'OAuth 2.0', 'JWT', 'SQL Server']
        },
        {
          role: 'Jr. Software Developer',
          company: 'Enhanced Software Solutions',
          clients: 'Abbott Pharmaceuticals',
          domain: 'Healthcare & Enterprise ERP',
          location: 'Thane, India',
          period: 'Dec 2022 – Jan 2024',
          points: [
            'Abbott Customer Portal: Built responsive customer web portals using C#, ASP.NET MVC, SQL Server, HTML5 and CSS3, implementing cryptographic token generation for secure API calls.',
            'In-House Enterprise ERP: Automated business approval workflows and master data synchronization routines, improving user onboarding efficiency by 20% and transaction throughput.',
            'Backend Logic & Database Tuning: Wrote core business logic layers, integrated OutSystems modules and tuned SQL Server stored procedures and indexes to protect data consistency.'
          ],
          tech: ['C#', 'ASP.NET MVC', 'SQL Server', 'OutSystems', 'HTML5/CSS3']
        }
      ]
    },
    aboutSection: {
      title: 'About, Education & Credentials',
      paragraphs: [
        "I'm Amar Sharma, a Berlin-based Full Stack .NET Software Engineer with 3.5+ years of experience delivering mission-critical systems across Swiss industrial IoT (Sulzer) and regulated banking/healthcare enterprises.",
        'I hold full legal work authorization in Germany under the German Chancenkarte (including 2-week paid/unpaid trial work options) and am available immediately for full-time or part-time roles across Berlin, remote Germany, or the DACH region.',
        'Outside of engineering, I stay disciplined through boxing and chess—habits that carry straight into root-cause debugging, clean architecture, and calm execution under production pressure.'
      ],
      educationTitle: 'Education',
      degree: 'Bachelor of Science in Information Technology (B.Sc. IT)',
      university: "KLE Society's Science & Commerce College | University of Mumbai, India",
      period: '2018 – 2021',
      anabin: 'Anabin H+ Recognized',
      cgpa: 'CGPA 8.9 / 10.0 • First Class with Distinction • German Grade ~1.5 (Sehr Gut)',
      iotTitle: 'Academic IoT Project — Covid Shield',
      iotDesc: 'Ultrasonic proximity alert device (Arduino Uno, C++) selected & showcased at the State-Level Avishkar Convention.',
      certsTitle: 'Certifications & Awards',
      certs: [
        'HackerRank SQL (Intermediate & Basic)',
        'State Level Avishkar Convention Award',
        'German Chancenkarte (Legal Work Rights in Germany)'
      ],
      languagesTitle: 'Spoken Languages',
      languages: [
        { name: 'English', level: 'C1 • Full Professional Proficiency' },
        { name: 'German', level: 'A2 Completed • Advancing to B1' },
        { name: 'Hindi', level: 'Native / Bilingual' },
        { name: 'Marathi', level: 'Native / Bilingual' }
      ]
    },
    architecture: {
      title: 'How I Cut API Latency by ~75%',
      subtitle: 'Interactive engineering breakdown from Sulzer BlueBox & enterprise .NET optimization',
      legacyBtn: 'Before: Legacy Pipeline',
      optimizedBtn: 'After: Optimized Architecture',
      latencyLabel: 'API Latency',
      throughputLabel: 'SQL Throughput',
      uptimeLabel: 'Cloud Uptime',
      legacySummary: 'Blocking REST endpoints, heavy serialization, unindexed queries, and cascading SFTP/container failures.',
      optimizedSummary: 'Re-engineered ASP.NET Core endpoints, lean serialization, T-SQL index tuning, and isolated container pipelines.',
      clickHint: 'Click any stage below to inspect the engineering change:',
      steps: [
        {
          id: 'api',
          title: '1. REST API & Async Pipeline',
          icon: 'fas fa-bolt',
          legacyMetric: 'Blocking I/O',
          optimizedMetric: '-75% Latency',
          legacyDetail: 'Legacy synchronous REST controllers held request threads open during downstream calls.',
          optimizedDetail: 'Re-engineered C# / ASP.NET Core endpoints with non-blocking async execution across test and production.'
        },
        {
          id: 'serialization',
          title: '2. Payload Serialization',
          icon: 'fas fa-code',
          legacyMetric: 'Heavy Payloads',
          optimizedMetric: 'Lean DTOs',
          legacyDetail: 'Over-fetched entity graphs and redundant serialization slowed response marshaling.',
          optimizedDetail: 'Streamlined payload serialization pipelines and projected only required fields into slim response DTOs.'
        },
        {
          id: 'sql',
          title: '3. SQL Server & T-SQL Tuning',
          icon: 'fas fa-database',
          legacyMetric: 'Table Scans',
          optimizedMetric: '+25% Throughput',
          legacyDetail: 'Complex T-SQL stored procedures caused suboptimal execution plans and lock contention.',
          optimizedDetail: 'Refactored T-SQL stored procedures, execution plans, and clustered indexes — boosting throughput by 25%.'
        },
        {
          id: 'cloud',
          title: '4. Azure, Docker & SFTP',
          icon: 'fas fa-cloud',
          legacyMetric: 'Spillover Drops',
          optimizedMetric: '99.9% Uptime',
          legacyDetail: 'Distributed transaction failures across containers and SFTP ingestion stalled pipelines.',
          optimizedDetail: 'Led root-cause isolation across Azure Container Instances, Docker, and SFTP endpoints to hold 99.9% uptime.'
        }
      ]
    },
    matcher: {
      title: 'Recruiter Job-Fit Matcher',
      subtitle: 'Paste any Job Description (English or German) to instantly check how Amar’s CV, tech stack, and Berlin work rights match your role.',
      placeholder: 'Paste your job description here (e.g., C#, ASP.NET Core, Angular, SQL Server, Azure, Docker, Microservices, Berlin)...',
      analyzeBtn: 'Analyze Match',
      clearBtn: 'Clear',
      sampleLabel: 'Try a sample JD:',
      samples: [
        {
          label: 'DACH .NET + Angular',
          text: 'Wir suchen einen Full Stack Software Entwickler (m/w/d) in Berlin mit Erfahrung in C#, ASP.NET Core, Web API, Angular, TypeScript, SQL Server und Microsoft Azure. Kenntnisse in Docker, CI/CD, GitHub Actions, Entity Framework Core, REST APIs, OAuth 2.0, JWT und Agile/Scrum sind erwünscht.'
        },
        {
          label: 'Senior Backend .NET + Cloud',
          text: 'Looking for a Backend / Full Stack .NET Engineer experienced in Microservices, Clean Architecture, SOLID, CQRS, Dapper, SQL Server performance tuning, Azure Container Instances, Kubernetes, xUnit, NUnit, and high-throughput REST API optimization.'
        },
        {
          label: 'FinTech / IoT Full Stack',
          text: 'FinTech & Industrial IoT team needs an engineer immediately available in Germany with banking compliance awareness, Angular 14+, RxJS, NgRx, C#, .NET, asynchronous background schedulers, and Swagger/OpenAPI.'
        }
      ],
      scoreLabel: 'Role Match Score',
      chancenkarteNote: 'Berlin • German Chancenkarte (Available Immediately • 2-Week Trial Allowed)',
      matchedTitle: 'Matched Skills Found in JD',
      additionalTitle: 'Other Core Skills Amar Brings',
      proofTitle: 'Verified Impact Highlights',
      emptyWarning: 'Please paste a job description or pick one of the sample JDs above.'
    },
    githubSection: {
      title: 'Live GitHub Activity',
      subtitle: 'Latest public repositories from github.com/innocentamar',
      viewRepo: 'View Repo',
      profileBtn: 'Visit Full GitHub Profile',
      stars: 'Stars',
      updated: 'Updated'
    },
    contactSection: {
      title: 'Contact & Work Inquiries',
      getInTouch: 'Let’s Build Reliable Systems',
      intro: 'Based in Berlin and immediately available for full-time, part-time, or 2-week trial engineering opportunities.',
      locationValue: '13407 Berlin, Germany',
      workAuthValue: 'German Chancenkarte (Legal Work Rights • Available Immediately)',
      copyEmail: 'Copy Email',
      copiedEmail: 'Copied!',
      revealPhone: 'Click to reveal phone',
      nameLabel: 'Name',
      namePlaceholder: 'Your Name / Recruiter Name',
      nameRequired: 'Please enter your name.',
      nameMinLength: 'Name must be at least 2 characters.',
      nameMaxLength: 'Name cannot exceed 100 characters.',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.de',
      emailRequired: 'Email is required.',
      emailInvalid: 'Please enter a valid email address.',
      messageLabel: 'Message',
      messagePlaceholder: 'Role details, interview schedule, or project inquiry (min 10 chars)...',
      messageRequired: 'Please write a message before sending.',
      messageMinLength: 'Short messages are not allowed. Please write at least 10 characters.',
      messageMaxLength: 'Message cannot exceed 1000 characters.',
      sendBtn: 'Send Message',
      sendingBtn: 'Sending...',
      successMsg: 'Message sent! A confirmation email has been sent to your inbox.',
      savedNoEmailMsg: 'Message saved, but email notification is currently delayed.',
      unexpectedMsg: 'Unexpected response from server.',
      rateLimitMsg: 'Too many requests. Please wait before sending again.',
      apiOfflineMsg: 'API server is waking up or unreachable right now. Please wait a few seconds and try again.',
      errorMsg: 'Could not send message. Please try again.',
      fixFormWarning: 'Please fix the highlighted fields before sending.'
    },
    footer: {
      aboutTitle: 'Amar Sharma',
      aboutText: 'Full Stack .NET & Angular Engineer in Berlin. Building low-latency enterprise APIs, cloud pipelines, and responsive web apps.',
      linksTitle: 'Quick Links',
      followTitle: 'Connect',
      rights: '© 2026 Amar Sharma. Berlin, Germany.',
      visitorsLabel: 'Total Visitors:',
      visitorsByCountryTitle: 'Visitors by Country',
      noCountryData: 'Start PortfolioAPI to view breakdown'
    }
  },

  de: {
    nav: {
      brand: 'AMAR SHARMA',
      home: 'Start',
      skills: 'Kompetenzen',
      projects: 'Projekte',
      experience: 'Erfahrung',
      jobMatch: 'Job-Match',
      about: 'Über mich',
      contact: 'Kontakt'
    },
    hero: {
      greeting: 'Hallo, ich bin',
      name: 'Amar Sharma',
      roles: [
        'Full Stack .NET Entwickler',
        'C# & ASP.NET Core Spezialist',
        'Angular & TypeScript Engineer',
        'Azure & SQL Server Architekt'
      ],
      techLine: 'C# • ASP.NET Core • Angular 14+ • SQL Server • Microsoft Azure',
      backendStatus: 'Live .NET 10 API:',
      online: 'ONLINE',
      offline: 'OFFLINE',
      chancenkarteBadge: 'Deutsche Chancenkarte (Volle Arbeitserlaubnis • 2 Wochen Probearbeit möglich)',
      availabilityBadge: 'Sofort verfügbar',
      locationBadge: '13407 Berlin, Deutschland',
      description:
        'Full-Stack-Softwareentwickler mit über 3,5 Jahren Erfahrung in zuverlässigen Unternehmenssystemen mit C#, ASP.NET Core, Angular, SQL Server und Microsoft Azure im Schweizer Industrial-IoT- (Sulzer) und Bankensektor. API-Latenz um 75 % gesenkt bei 99,9 % Cloud-Verfügbarkeit.',
      btnProjects: 'Projekte ansehen',
      btnResume: 'Lebenslauf (PDF)',
      btnMatcher: 'Recruiter Job-Fit-Check',
      btnPrint: 'CV drucken',
      stats: {
        yearsLabel: 'Jahre Erfahrung',
        latencyLabel: 'Weniger API-Latenz',
        uptimeLabel: 'Cloud-Uptime',
        apisLabel: 'Entwickelte REST APIs'
      }
    },
    skillsSection: {
      title: 'Technische Kernkompetenzen',
      subtitle: 'Praxiserprobter .NET-, Angular-, Cloud- und DevOps-Stack aus Industrial-IoT- und FinTech-Projekten',
      filterAll: 'Alle Bereiche',
      groups: [
        {
          id: 'backend',
          title: 'Backend & Architektur',
          icon: 'fas fa-server',
          skills: [
            { name: 'C# / ASP.NET Core / Web API', level: 94, highlight: true },
            { name: 'ASP.NET MVC / LINQ / ADO.NET', level: 90 },
            { name: 'Entity Framework Core & Dapper', level: 90, highlight: true },
            { name: 'Microservices / Clean Architecture / SOLID', level: 88 },
            { name: 'CQRS / Design Patterns / Dependency Injection', level: 86 },
            { name: 'Swagger / OpenAPI', level: 90 }
          ]
        },
        {
          id: 'frontend',
          title: 'Frontend-Entwicklung',
          icon: 'fas fa-code',
          skills: [
            { name: 'Angular (14+) & TypeScript', level: 88, highlight: true },
            { name: 'JavaScript (ES6+) / HTML5 / CSS3 / SCSS', level: 88 },
            { name: 'RxJS / NgRx State Management', level: 82 },
            { name: 'Bootstrap & Responsive Webdesign', level: 90 },
            { name: 'Lazy Loading & REST-API-Integration', level: 88 }
          ]
        },
        {
          id: 'cloud',
          title: 'Datenbank, Cloud & DevOps',
          icon: 'fas fa-cloud',
          skills: [
            { name: 'Microsoft SQL Server & T-SQL Tuning', level: 90, highlight: true },
            { name: 'Microsoft Azure (App Services, Blob, Containers, Azure SQL)', level: 84, highlight: true },
            { name: 'Docker & Kubernetes (K8s Grundlagen)', level: 80 },
            { name: 'CI/CD (GitHub Actions, Jenkins, Azure DevOps)', level: 82 },
            { name: 'Git / IIS / SFTP-Datenpipelines', level: 86 }
          ]
        },
        {
          id: 'testing',
          title: 'Testing, Sicherheit & KI',
          icon: 'fas fa-shield-alt',
          skills: [
            { name: 'OAuth 2.0 & JWT Rollenautorisierung', level: 88, highlight: true },
            { name: 'Unit- & Integrationstests (xUnit, NUnit, Moq)', level: 84 },
            { name: 'Postman / API-Vertragstests', level: 90 },
            { name: 'KI-Tools (GitHub Copilot, ChatGPT, Claude)', level: 90 },
            { name: 'Agile / Scrum / Jira / Confluence', level: 88 }
          ]
        }
      ]
    },
    projectsSection: {
      title: 'Ausgewählte Enterprise-Projekte',
      subtitle: 'Produktivsysteme im Schweizer Industrial IoT, FinTech-Dokumentenmanagement und Healthcare-ERP',
      viewDetails: 'Architektur & Ergebnis ansehen',
      modalChallenge: 'Ausgangslage & Herausforderung',
      modalArchitecture: 'Architektur & Umsetzung',
      modalImpact: 'Messbare Ergebnisse',
      modalTech: 'Technologien',
      modalClose: 'Schließen',
      items: [
        {
          id: 'sulzer-bluebox',
          image: 'assets/Sulzer.png',
          imageBg: '#FFFFFF',
          badge: 'Industrial IoT • Schweiz',
          category: 'IoT & Cloud',
          title: 'Sulzer BlueBox Industrial Analytics Suite',
          shortDesc:
            'Telemetriemodule, Live-Analyse-Dashboards mit Angular 14+ und hochverfügbare Azure/Docker-Pipelines für Schweizer Industrial IoT.',
          challenge:
            'Bestehende REST-Endpunkte und verteilte Cloud-Datenpipelines zeigten hohe Latenzen und vereinzelte Transaktionsfehler über Azure Container Instances und SFTP.',
          architecture:
            'Neugestaltung von C# / ASP.NET Core REST APIs und Serialisierung, Optimierung von SQL-Server-Indizes sowie Fehlerisolation in Docker- und Azure-Pipelines.',
          impact: [
            'End-to-End-API-Latenz in Test und Produktion um nahezu 75 % reduziert.',
            '99,9 % Cloud-Pipeline-Verfügbarkeit über Azure Container Instances und SFTP.',
            'Datendurchsatz auf Microsoft SQL Server um 25 % gesteigert.'
          ],
          tech: ['C#', 'ASP.NET Core', 'Angular 14+', 'SQL Server', 'Azure', 'Docker']
        },
        {
          id: 'icici-fintech',
          image: 'assets/ICICI_Bank.png',
          imageBg: 'linear-gradient(180deg, #EA761C 0%, #C8381A 100%)',
          badge: 'FinTech • Banken-Compliance',
          category: 'FinTech',
          title: 'ICICI Bank Core FinTech & Compliance-Pipelines',
          shortDesc:
            'Hochzuverlässige Banktransaktions-Pipelines unter strengen Datenschutz- und Zero-AI-Compliance-Richtlinien.',
          challenge:
            'Geschäftskritische Bank-Workflows erforderten deterministische Zuverlässigkeit, strenge Regulierungstreue und strikten Schutz proprietärer Finanzdaten.',
          architecture:
            'Entwicklung und Wartung von C# / ASP.NET Core Transaktionsdiensten sowie Tuning von SQL Server Stored Procedures unter strengen Sicherheitsstandards.',
          impact: [
            'Lückenlose Einhaltung von Bank-Datenschutz und Zero-AI-Richtlinien.',
            'SQL-Server-Datendurchsatz um 25 % gesteigert und Produktionsvorfälle reduziert.'
          ],
          tech: ['C#', '.NET', 'ASP.NET Core', 'SQL Server', 'Banking Security']
        },
        {
          id: 'lt-dart',
          image: 'assets/L&T_Finance.jpg',
          badge: 'FinTech • Dokumentenmanagement',
          category: 'FinTech',
          title: 'L&T Dart Finanzsystem',
          shortDesc:
            'End-to-End Dokumentenmanagement-Anwendung mit 40+ sicheren RESTful Web APIs, OAuth 2.0, JWT-Autorisierung und Angular-UI.',
          challenge:
            'Bereitstellung einer sicheren, rollenbasierten Dokumentenplattform für Finanzprozesse unter engem Zeitplan.',
          architecture:
            '40+ modulare ASP.NET Core Web APIs mit OAuth 2.0 und JWT-Rollenrechten sowie reaktive Angular-UI-Komponenten.',
          impact: [
            'Termingerechte Auslieferung mit über 40 produktiven REST-Endpunkten.',
            'Entwicklungsgeschwindigkeit durch strukturierte API-Validierung um 25 % erhöht.'
          ],
          tech: ['ASP.NET Core', 'Web API', 'Angular', 'OAuth 2.0', 'JWT', 'SQL Server']
        },
        {
          id: 'async-pdf-scheduler',
          image: 'assets/Chola_Bank.png',
          badge: 'FinTech • Automatisierung',
          category: 'Backend',
          title: 'Asynchroner PDF-Berichts-Scheduler',
          shortDesc:
            'Automatisierter asynchroner Background-Service zur PDF-Erzeugung und -Aufteilung ohne UI-Timeouts.',
          challenge:
            'Synchrone PDF-Stapelverarbeitung führte zu Timeouts bei großen Finanzdokumenten.',
          architecture:
            'Asynchroner C#/.NET-Scheduler-Service entkoppelte PDF-Generierung und -Splitting vollständig vom HTTP-Request-Zyklus.',
          impact: [
            'Dokumenten-Batch-Durchsatz um 30 % gesteigert.',
            'Benutzerseitige Timeouts vollständig eliminiert.'
          ],
          tech: ['C#', '.NET', 'Background Services', 'Async Processing', 'SQL Server']
        },
        {
          id: 'hdfc-dms',
          image: 'assets/HDFC_Dart.webp',
          badge: 'Banking • Hochfrequenz',
          category: 'FinTech',
          title: 'HDFC DMS Workflow-Stabilisierung',
          shortDesc:
            'Stabilisierung hochfrequenter Dokumentenmanagement-Integrationen für zuverlässige Banktransaktionen.',
          challenge:
            'Instabilitäten bei hochfrequenten Dateitransaktionen unter Spitzenlast im Bankenumfeld.',
          architecture:
            'Robuste API-Fehlerbehandlung, SQL-Server-Query-Optimierung und stabile Angular-.NET-Integration.',
          impact: [
            'Zuverlässige Verarbeitung hochfrequenter Banktransaktionen im Produktivbetrieb.',
            'Deutlich weniger Integrationsfehler im laufenden Betrieb.'
          ],
          tech: ['Angular', '.NET', 'REST API', 'SQL Server']
        },
        {
          id: 'crown-worldwide',
          image: 'assets/Crown_Worldwide.png',
          imageBg: '#CC0001',
          badge: 'Enterprise Records • PAN India',
          category: 'Dokumentenmanagement',
          title: 'Crown Worldwide Group — Record Management',
          shortDesc:
            'Erweiterungen und Deployment der Enterprise-Dokumenten- und Aktenverwaltungsplattform auf PAN-India-Produktivservern.',
          challenge:
            'Standortübergreifende Aktenprozesse erforderten zuverlässige Synchronisation und schnelle Suche unter hoher Last.',
          architecture:
            '.NET-Backend-Erweiterungen, REST-API-Integrationen und Angular-Workflows für Crown Record Management.',
          impact: [
            'Erfolgreiches Produktiv-Deployment auf PAN-India-Servern.',
            'Verbesserte Systemstabilität für unternehmensweite Dokumentenprozesse.'
          ],
          tech: ['.NET', 'Angular', 'REST API', 'SQL Server']
        },
        {
          id: 'enterprise-erp',
          image: 'assets/ERP_Project.png',
          imageBg: '#FFFFFF',
          badge: 'Enhanced Software Solutions • ERP',
          category: 'Enterprise ERP',
          title: 'Internes Enterprise-ERP-System',
          shortDesc:
            'Automatisierte Freigabe-Workflows, Stammdatensynchronisation sowie OutSystems- und C#-Backend-Module.',
          challenge:
            'Manuelle Freigaben und langsame Stammdatensynchronisation bremsten Onboarding und interne Prozesse.',
          architecture:
            'C#-Geschäftslogik, OutSystems-Integration inkl. verschlüsselter Schlüsselgenerierung und getunte SQL Server Prozeduren.',
          impact: [
            'Onboarding-Effizienz und Transaktionsdurchsatz um 20 % verbessert.',
            'Konsistente Datenhaltung über ERP-Prozesse hinweg.'
          ],
          tech: ['C#', 'SQL Server', 'OutSystems', 'Angular']
        },
        {
          id: 'abbott-portal',
          image: 'assets/Abbott.png',
          imageBg: '#FFFFFF',
          badge: 'Healthcare • Kundenportal',
          category: 'Healthcare',
          title: 'Abbott Kundenportal',
          shortDesc:
            'Responsive Healthcare-Kundenportale mit C#, ASP.NET MVC, SQL Server, HTML5/CSS3 und kryptografischer Token-Sicherheit.',
          challenge:
            'Kundenportale im Healthcare-Umfeld benötigten hohe Sicherheit und zuverlässige SQL-Server-Abfragen.',
          architecture:
            'C# / ASP.NET MVC Webportale mit kryptografischer Token-Generierung für sichere API-Aufrufe.',
          impact: [
            'Sichere API-Authentifizierung und responsive Benutzeroberfläche.',
            'Optimierte SQL-Abfrageleistung im Produktivbetrieb.'
          ],
          tech: ['C#', 'ASP.NET MVC', 'SQL Server', 'HTML5/CSS3']
        },
        {
          id: 'covid-shield',
          image: 'assets/Covid_Shield.jpg',
          badge: 'Abschlussprojekt IoT • Ausgezeichnet',
          category: 'IoT & Hardware',
          title: 'Covid Shield — Social Distancing Alert System',
          shortDesc:
            'College-Abschlussprojekt im Bereich IoT (Arduino Uno, C++ & Ultraschallsensoren), präsentiert auf der State-Level Avishkar Convention.',
          challenge:
            'Entwicklung eines kompakten, kostengünstigen Echtzeit-Abstandswarners.',
          architecture:
            'Echtzeit-Ultraschall-Distanzmessung und Schwellenwertlogik in C++ auf Arduino Uno.',
          impact: [
            'Ausgewählt und präsentiert auf der State-Level Avishkar Convention.',
            'Ausgezeichnet mit dem State Level Avishkar Convention Award.'
          ],
          tech: ['Arduino Uno', 'C++', 'Ultraschallsensoren', 'Embedded IoT']
        }
      ]
    },
    experienceSection: {
      title: 'Berufserfahrung',
      subtitle: 'Über 3,5 Jahre Erfahrung mit .NET, Angular, SQL Server & Azure für DACH- und FinTech-Kunden',
      clientsLabel: 'Kunden & Branche:',
      items: [
        {
          role: 'Software Developer',
          company: 'Wipro',
          clients: 'Sulzer (Schweiz) & ICICI Bank',
          domain: 'Industrial IoT & FinTech',
          location: 'Navi Mumbai, Indien',
          period: 'Dez 2024 – Okt 2026',
          points: [
            'Entwicklung und Deployment von Telemetriemodulen und Live-Analyse-Dashboards für Sulzers BlueBox Industrial Analytics Suite mit C#, ASP.NET Core, Angular 14+, Azure und GitHub Copilot.',
            'Strikte Einhaltung von Bank-Compliance- und Zero-AI-Datenschutzrichtlinien beim Aufbau zentraler Transaktionspipelines für ICICI Bank.',
            'Neugestaltung bestehender RESTful APIs und Serialisierungspipelines — End-to-End-API-Latenz um nahezu 75 % reduziert.',
            'Root-Cause-Analysen verteilter Transaktionsfehler über Azure Container Instances, Docker und SFTP-Endpunkte zur Sicherstellung von 99,9 % Uptime.',
            'Optimierung komplexer T-SQL Stored Procedures, Ausführungspläne und Clustered Indexes (SQL Server) — Datendurchsatz um 25 % gesteigert.',
            'Grenzüberschreitende Agile/Scrum-Zusammenarbeit mit über 10 Stakeholdern aus der Schweiz und Indien nach Schweizer Qualitäts- und Sicherheitsstandards.'
          ],
          tech: ['C#', 'ASP.NET Core', 'Angular 14+', 'Azure', 'Docker', 'SQL Server']
        },
        {
          role: 'Full Stack Engineer',
          company: 'Stridemex (OPC)',
          clients: 'L&T Finance, HDFC Bank',
          domain: 'Dokumentenmanagement-Systeme',
          location: 'Navi Mumbai, Indien',
          period: 'Feb 2024 – Okt 2024',
          points: [
            'L&T Dart Finanzsystem: Termingerechte Umsetzung der kompletten DMS-Anwendung mit 40+ sicheren RESTful Web APIs, JWT-Rollenautorisierung, OAuth 2.0 und Angular-UI.',
            'Beschleunigte Feature-Auslieferung um 25 % durch strukturiertes API-Scaffolding und Schemavalidierung.',
            'Asynchroner Report-Scheduler: Automatisierter PDF-Generierungsservice steigerte den Batch-Durchsatz um 30 % ohne Timeouts.',
            'DMS-Stabilität: Stabilisierung der HDFC-DMS-Integrationen für zuverlässige Hochfrequenz-Banktransaktionen.'
          ],
          tech: ['ASP.NET Core', 'Angular', 'OAuth 2.0', 'JWT', 'SQL Server']
        },
        {
          role: 'Jr. Software Developer',
          company: 'Enhanced Software Solutions',
          clients: 'Abbott Pharmaceuticals',
          domain: 'Healthcare & Enterprise ERP',
          location: 'Thane, Indien',
          period: 'Dez 2022 – Jan 2024',
          points: [
            'Abbott Kundenportal: Entwicklung responsiver Portale mit C#, ASP.NET MVC, SQL Server, HTML5/CSS3 inkl. kryptografischer Token-Generierung.',
            'Internes Enterprise ERP: Automatisierung von Freigabe-Workflows und Stammdatensynchronisation (+20 % Onboarding-Effizienz).',
            'Backend-Logik & DB-Tuning: Entwicklung der Geschäftslogik, OutSystems-Integration sowie Tuning von SQL Server Stored Procedures und Indizes.'
          ],
          tech: ['C#', 'ASP.NET MVC', 'SQL Server', 'OutSystems', 'HTML5/CSS3']
        }
      ]
    },
    aboutSection: {
      title: 'Profil, Ausbildung & Zertifikate',
      paragraphs: [
        'Ich bin Amar Sharma, Full Stack .NET Software Engineer mit Wohnsitz in Berlin und über 3,5 Jahren Erfahrung in geschäftskritischen Anwendungen für Schweizer Industrial IoT (Sulzer), Banken und Healthcare.',
        'Mit der deutschen Chancenkarte besitze ich eine volle Arbeitserlaubnis in Deutschland (inkl. 2-wöchiger Probearbeit) und stehe ab sofort für Vollzeit- oder Teilzeitpositionen in Berlin oder deutschlandweit/DACH zur Verfügung.',
        'Abseits des Codes trainiere ich Boxen und spiele Schach — Disziplinen, die mir auch bei Root-Cause-Analysen und sauberer Softwarearchitektur helfen.'
      ],
      educationTitle: 'Ausbildung',
      degree: 'Bachelor of Science in Information Technology (B.Sc. IT)',
      university: "KLE Society's Science & Commerce College | University of Mumbai, Indien",
      period: '2018 – 2021',
      anabin: 'Anabin H+ anerkannt',
      cgpa: 'CGPA 8,9 / 10,0 • First Class with Distinction • Deutsche Note ~1,5 (Sehr Gut)',
      iotTitle: 'Akademisches IoT-Projekt — Covid Shield',
      iotDesc: 'Ultraschall-Abstandswarner (Arduino Uno, C++), ausgewählt und präsentiert auf der State-Level Avishkar Convention.',
      certsTitle: 'Zertifikate & Auszeichnungen',
      certs: [
        'HackerRank SQL (Intermediate & Basic)',
        'State Level Avishkar Convention Award',
        'Deutsche Chancenkarte (Arbeitserlaubnis in Deutschland)'
      ],
      languagesTitle: 'Sprachen',
      languages: [
        { name: 'Englisch', level: 'C1 • Verhandlungssicher' },
        { name: 'Deutsch', level: 'A2 abgeschlossen • Auf dem Weg zu B1' },
        { name: 'Hindi', level: 'Muttersprache' },
        { name: 'Marathi', level: 'Muttersprache' }
      ]
    },
    architecture: {
      title: 'Wie ich die API-Latenz um ~75 % senkte',
      subtitle: 'Interaktive Architektur-Analyse aus Sulzer BlueBox & Enterprise-.NET-Optimierung',
      legacyBtn: 'Vorher: Legacy-Pipeline',
      optimizedBtn: 'Nachher: Optimierte Architektur',
      latencyLabel: 'API-Latenz',
      throughputLabel: 'SQL-Durchsatz',
      uptimeLabel: 'Cloud-Uptime',
      legacySummary: 'Blockierende REST-Endpunkte, schwere Serialisierung, unoptimierte Abfragen und SFTP/Container-Fehler.',
      optimizedSummary: 'Neu gestaltete ASP.NET Core Endpunkte, schlanke Serialisierung, T-SQL-Index-Tuning & isolierte Container.',
      clickHint: 'Klicken Sie auf eine Stufe für technische Details:',
      steps: [
        {
          id: 'api',
          title: '1. REST API & Async Pipeline',
          icon: 'fas fa-bolt',
          legacyMetric: 'Blockierend',
          optimizedMetric: '-75 % Latenz',
          legacyDetail: 'Synchrone REST-Controller blockierten Threads bei nachgelagerten Aufrufen.',
          optimizedDetail: 'Neugestaltung der C# / ASP.NET Core Endpunkte mit asynchroner Ausführung in Test und Produktion.'
        },
        {
          id: 'serialization',
          title: '2. Payload-Serialisierung',
          icon: 'fas fa-code',
          legacyMetric: 'Große Payloads',
          optimizedMetric: 'Schlanke DTOs',
          legacyDetail: 'Überladene Entity-Graphen verlangsamten Serialisierung und Netzwerktransfer.',
          optimizedDetail: 'Schlanke Serialisierungspipelines mit gezielten Projektionen auf kompakte Antwort-DTOs.'
        },
        {
          id: 'sql',
          title: '3. SQL Server & T-SQL Tuning',
          icon: 'fas fa-database',
          legacyMetric: 'Table Scans',
          optimizedMetric: '+25 % Durchsatz',
          legacyDetail: 'Komplexe T-SQL Stored Procedures führten zu ineffizienten Ausführungsplänen.',
          optimizedDetail: 'Refactoring von T-SQL-Prozeduren, Ausführungsplänen und Clustered Indexes (+25 % Datendurchsatz).'
        },
        {
          id: 'cloud',
          title: '4. Azure, Docker & SFTP',
          icon: 'fas fa-cloud',
          legacyMetric: 'Ausfälle',
          optimizedMetric: '99,9 % Uptime',
          legacyDetail: 'Verteilte Transaktionsfehler zwischen Containern und SFTP-Endpunkten beeinträchtigten Pipelines.',
          optimizedDetail: 'Root-Cause-Isolation über Azure Container Instances, Docker und SFTP für 99,9 % Cloud-Verfügbarkeit.'
        }
      ]
    },
    matcher: {
      title: 'Recruiter Job-Fit-Matcher',
      subtitle: 'Fügen Sie eine Stellenbeschreibung (Deutsch oder Englisch) ein, um sofort den Abgleich mit Amars Tech-Stack und der Berliner Arbeitserlaubnis zu sehen.',
      placeholder: 'Stellenanzeige hier einfügen (z. B. C#, ASP.NET Core, Angular, SQL Server, Azure, Docker, Berlin)...',
      analyzeBtn: 'Match prüfen',
      clearBtn: 'Zurücksetzen',
      sampleLabel: 'Beispiel-Stellenanzeige testen:',
      samples: [
        {
          label: 'DACH .NET + Angular',
          text: 'Wir suchen einen Full Stack Software Entwickler (m/w/d) in Berlin mit Erfahrung in C#, ASP.NET Core, Web API, Angular, TypeScript, SQL Server und Microsoft Azure. Kenntnisse in Docker, CI/CD, GitHub Actions, Entity Framework Core, REST APIs, OAuth 2.0, JWT und Agile/Scrum sind erwünscht.'
        },
        {
          label: 'Senior Backend .NET + Cloud',
          text: 'Looking for a Backend / Full Stack .NET Engineer experienced in Microservices, Clean Architecture, SOLID, CQRS, Dapper, SQL Server performance tuning, Azure Container Instances, Kubernetes, xUnit, NUnit, and high-throughput REST API optimization.'
        },
        {
          label: 'FinTech / IoT Full Stack',
          text: 'FinTech & Industrial IoT team needs an engineer immediately available in Germany with banking compliance awareness, Angular 14+, RxJS, NgRx, C#, .NET, asynchronous background schedulers, and Swagger/OpenAPI.'
        }
      ],
      scoreLabel: 'Übereinstimmung',
      chancenkarteNote: 'Berlin • Deutsche Chancenkarte (Sofort verfügbar • 2 Wochen Probearbeit möglich)',
      matchedTitle: 'Gefundene Skills aus der Stellenanzeige',
      additionalTitle: 'Weitere relevante Stärken von Amar',
      proofTitle: 'Belegte Projekterfolge',
      emptyWarning: 'Bitte fügen Sie eine Stellenbeschreibung ein oder wählen Sie ein Beispiel.'
    },
    githubSection: {
      title: 'Aktuelle GitHub-Aktivität',
      subtitle: 'Neueste öffentliche Repositories auf github.com/innocentamar',
      viewRepo: 'Repository öffnen',
      profileBtn: 'Komplettes GitHub-Profil',
      stars: 'Sterne',
      updated: 'Aktualisiert'
    },
    contactSection: {
      title: 'Kontakt & Projektanfragen',
      getInTouch: 'Lassen Sie uns sprechen',
      intro: 'Ansässig in Berlin und ab sofort verfügbar für Vollzeit-, Teilzeit- oder 2-wöchige Probearbeitseinsätze.',
      locationValue: '13407 Berlin, Deutschland',
      workAuthValue: 'Deutsche Chancenkarte (Sofort verfügbar • Volle Arbeitserlaubnis)',
      copyEmail: 'E-Mail kopieren',
      copiedEmail: 'Kopiert!',
      revealPhone: 'Telefonnummer anzeigen',
      nameLabel: 'Name',
      namePlaceholder: 'Ihr Name / Recruiter',
      nameRequired: 'Bitte geben Sie Ihren Namen ein.',
      nameMinLength: 'Der Name muss mindestens 2 Zeichen lang sein.',
      nameMaxLength: 'Der Name darf maximal 100 Zeichen lang sein.',
      emailLabel: 'E-Mail',
      emailPlaceholder: 'sie@unternehmen.de',
      emailRequired: 'E-Mail ist erforderlich.',
      emailInvalid: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      messageLabel: 'Nachricht',
      messagePlaceholder: 'Details zur Position, Terminvorschlag oder Anfrage (mind. 10 Zeichen)...',
      messageRequired: 'Bitte schreiben Sie eine Nachricht.',
      messageMinLength: 'Kurze Nachrichten sind nicht erlaubt. Bitte mindestens 10 Zeichen eingeben.',
      messageMaxLength: 'Die Nachricht darf maximal 1000 Zeichen lang sein.',
      sendBtn: 'Nachricht senden',
      sendingBtn: 'Wird gesendet...',
      successMsg: 'Nachricht gesendet! Eine Bestätigung wurde an Ihre E-Mail geschickt.',
      savedNoEmailMsg: 'Nachricht gespeichert, E-Mail-Versand verzögert sich derzeit.',
      unexpectedMsg: 'Unerwartete Serverantwort.',
      rateLimitMsg: 'Zu viele Anfragen. Bitte warten Sie kurz.',
      apiOfflineMsg: 'API-Server startet gerade oder ist nicht erreichbar. Bitte kurz warten und erneut versuchen.',
      errorMsg: 'Nachricht konnte nicht gesendet werden.',
      fixFormWarning: 'Bitte korrigieren Sie die markierten Felder.'
    },
    footer: {
      aboutTitle: 'Amar Sharma',
      aboutText: 'Full Stack .NET & Angular Engineer in Berlin. Spezialisiert auf performante APIs, Cloud-Pipelines und moderne Web-Apps.',
      linksTitle: 'Schnellzugriff',
      followTitle: 'Netzwerk',
      rights: '© 2026 Amar Sharma. Berlin, Deutschland.',
      visitorsLabel: 'Besucher gesamt:',
      visitorsByCountryTitle: 'Besucher nach Ländern',
      noCountryData: 'PortfolioAPI starten für Details'
    }
  },

  hi: {
    nav: {
      brand: 'अमर शर्मा',
      home: 'होम',
      skills: 'कौशल',
      projects: 'प्रोजेक्ट्स',
      experience: 'अनुभव',
      jobMatch: 'जॉब मैच',
      about: 'परिचय',
      contact: 'संपर्क'
    },
    hero: {
      greeting: 'नमस्ते, मैं हूँ',
      name: 'अमर शर्मा',
      roles: [
        'फुल स्टैक .NET डेवलपर',
        'C# और ASP.NET Core विशेषज्ञ',
        'Angular और TypeScript इंजीनियर',
        'Azure और SQL Server आर्किटेक्ट'
      ],
      techLine: 'C# • ASP.NET Core • Angular 14+ • SQL Server • Microsoft Azure',
      backendStatus: 'लाइव .NET 10 API:',
      online: 'ऑनलाइन',
      offline: 'ऑफलाइन',
      chancenkarteBadge: 'जर्मन Chancenkarte (पूर्ण कार्य अनुमति • 2-सप्ताह ट्रायल उपलब्ध)',
      availabilityBadge: 'तुरंत उपलब्ध',
      locationBadge: '13407 बर्लिन, जर्मनी',
      description:
        '3.5+ वर्षों के अनुभव वाले फुल स्टैक सॉफ्टवेयर इंजीनियर, जिन्होंने स्विस इंडस्ट्रियल IoT (Sulzer) और बैंकिंग सिस्टम में C#, ASP.NET Core, Angular, SQL Server और Azure पर विश्वसनीय एंटरप्राइज़ सिस्टम बनाए हैं। API लेटेंसी 75% कम की और 99.9% क्लाउड अपटाइम बनाए रखा।',
      btnProjects: 'प्रोजेक्ट्स देखें',
      btnResume: 'रिज्यूमे डाउनलोड (PDF)',
      btnMatcher: 'रिक्रूटर जॉब-फिट चेक',
      btnPrint: 'CV प्रिंट करें',
      stats: {
        yearsLabel: 'वर्षों का अनुभव',
        latencyLabel: 'API लेटेंसी में कमी',
        uptimeLabel: 'क्लाउड अपटाइम',
        apisLabel: 'REST APIs निर्मित'
      }
    },
    skillsSection: {
      title: 'प्रमुख तकनीकी कौशल',
      subtitle: 'इंडस्ट्रियल IoT और FinTech सिस्टम में प्रमाणित .NET, Angular, क्लाउड और DevOps स्टैक',
      filterAll: 'सभी श्रेणियाँ',
      groups: [
        {
          id: 'backend',
          title: 'बैकएंड और आर्किटेक्चर',
          icon: 'fas fa-server',
          skills: [
            { name: 'C# / ASP.NET Core / Web API', level: 94, highlight: true },
            { name: 'ASP.NET MVC / LINQ / ADO.NET', level: 90 },
            { name: 'Entity Framework Core और Dapper', level: 90, highlight: true },
            { name: 'Microservices / Clean Architecture / SOLID', level: 88 },
            { name: 'CQRS / Design Patterns / Dependency Injection', level: 86 },
            { name: 'Swagger / OpenAPI', level: 90 }
          ]
        },
        {
          id: 'frontend',
          title: 'फ्रंटएंड डेवलपमेंट',
          icon: 'fas fa-code',
          skills: [
            { name: 'Angular (14+) और TypeScript', level: 88, highlight: true },
            { name: 'JavaScript (ES6+) / HTML5 / CSS3 / SCSS', level: 88 },
            { name: 'RxJS / NgRx स्टेट मैनेजमेंट', level: 82 },
            { name: 'Bootstrap और रिस्पॉन्सिव UI', level: 90 },
            { name: 'Lazy Loading और REST API इंटीग्रेशन', level: 88 }
          ]
        },
        {
          id: 'cloud',
          title: 'डेटाबेस, क्लाउड और DevOps',
          icon: 'fas fa-cloud',
          skills: [
            { name: 'Microsoft SQL Server और T-SQL ट्यूनिंग', level: 90, highlight: true },
            { name: 'Microsoft Azure (App Services, Blob, Containers, Azure SQL)', level: 84, highlight: true },
            { name: 'Docker और Kubernetes (K8s बेसिक्स)', level: 80 },
            { name: 'CI/CD (GitHub Actions, Jenkins, Azure DevOps)', level: 82 },
            { name: 'Git / IIS / SFTP डेटा पाइपलाइन', level: 86 }
          ]
        },
        {
          id: 'testing',
          title: 'टेस्टिंग, सुरक्षा और AI',
          icon: 'fas fa-shield-alt',
          skills: [
            { name: 'OAuth 2.0 और JWT रोल ऑथराइज़ेशन', level: 88, highlight: true },
            { name: 'यूनिट व इंटीग्रेशन टेस्टिंग (xUnit, NUnit, Moq)', level: 84 },
            { name: 'Postman / API टेस्टिंग', level: 90 },
            { name: 'AI टूल्स (GitHub Copilot, ChatGPT, Claude)', level: 90 },
            { name: 'Agile / Scrum / Jira / Confluence', level: 88 }
          ]
        }
      ]
    },
    projectsSection: {
      title: 'प्रमुख एंटरप्राइज़ प्रोजेक्ट्स',
      subtitle: 'स्विस इंडस्ट्रियल IoT, FinTech डॉक्यूमेंट मैनेजमेंट और हेल्थकेयर ERP के लाइव सिस्टम',
      viewDetails: 'आर्किटेक्चर और प्रभाव देखें',
      modalChallenge: 'चुनौती और संदर्भ',
      modalArchitecture: 'आर्किटेक्चर और समाधान',
      modalImpact: 'मापने योग्य परिणाम',
      modalTech: 'तकनीकी स्टैक',
      modalClose: 'बंद करें',
      items: [
        {
          id: 'sulzer-bluebox',
          image: 'assets/Sulzer.png',
          imageBg: '#FFFFFF',
          badge: 'इंडस्ट्रियल IoT • स्विट्ज़रलैंड',
          category: 'IoT & Cloud',
          title: 'Sulzer BlueBox इंडस्ट्रियल एनालिटिक्स सूट',
          shortDesc:
            'स्विस इंडस्ट्रियल IoT के लिए C#, ASP.NET Core, Angular 14+ लाइव डैशबोर्ड और उच्च-उपलब्धता Azure/Docker पाइपलाइन।',
          challenge:
            'लीगेसी REST एंडपॉइंट्स और डिस्ट्रीब्यूटेड क्लाउड पाइपलाइन में उच्च लेटेंसी और ट्रांज़ैक्शन त्रुटियाँ आ रही थीं।',
          architecture:
            'C# / ASP.NET Core REST APIs और सीरियलाइज़ेशन को री-आर्किटेक्ट किया, SQL Server इंडेक्स ट्यून किए और Azure/Docker पाइपलाइन में रूट-कॉज़ आइसोलेशन किया।',
          impact: [
            'टेस्ट और प्रोडक्शन में API लेटेंसी लगभग 75% कम हुई।',
            'Azure Container Instances और SFTP पाइपलाइन पर 99.9% अपटाइम।',
            'SQL Server डेटा थ्रूपुट में 25% की वृद्धि।'
          ],
          tech: ['C#', 'ASP.NET Core', 'Angular 14+', 'SQL Server', 'Azure', 'Docker']
        },
        {
          id: 'icici-fintech',
          image: 'assets/ICICI_Bank.png',
          imageBg: 'linear-gradient(180deg, #EA761C 0%, #C8381A 100%)',
          badge: 'FinTech • बैंकिंग सुरक्षा',
          category: 'FinTech',
          title: 'ICICI Bank कोर FinTech और अनुपालन पाइपलाइन',
          shortDesc:
            'सख्त बैंकिंग डेटा गोपनीयता और ज़ीरो-AI सुरक्षा नियमों के तहत निर्मित विश्वसनीय कोर बैंकिंग ट्रांज़ैक्शन पाइपलाइन।',
          challenge:
            'महत्वपूर्ण बैंकिंग वर्कफ़्लो के लिए उच्च विश्वसनीयता, कड़े अनुपालन और मालिकाना वित्तीय डेटा की पूर्ण सुरक्षा आवश्यक थी।',
          architecture:
            'कड़े सुरक्षा मानकों के साथ C# / ASP.NET Core बैकएंड ट्रांज़ैक्शन सेवाएँ और ट्यून किए गए SQL Server स्टोर्ड प्रोसीजर बनाए गए।',
          impact: [
            'बैंकिंग डेटा गोपनीयता और ज़ीरो-AI प्रोटेक्शन नियमों का शत-प्रतिशत पालन।',
            'SQL Server डेटा थ्रूपुट 25% बढ़ा और प्रोडक्शन घटनाएँ कम हुईं।'
          ],
          tech: ['C#', '.NET', 'ASP.NET Core', 'SQL Server', 'Banking Security']
        },
        {
          id: 'lt-dart',
          image: 'assets/L&T_Finance.jpg',
          badge: 'FinTech • डॉक्यूमेंट मैनेजमेंट',
          category: 'FinTech',
          title: 'L&T Dart फाइनेंशियल सिस्टम',
          shortDesc:
            '40+ सुरक्षित RESTful Web APIs, OAuth 2.0, JWT रोल ऑथराइज़ेशन और Angular UI के साथ संपूर्ण डॉक्यूमेंट मैनेजमेंट ऐप।',
          challenge:
            'सीमित समय में उच्च-मात्रा वाले वित्तीय कार्यों के लिए सुरक्षित, रोल-आधारित प्लेटफ़ॉर्म बनाना।',
          architecture:
            'OAuth 2.0 और JWT सुरक्षा के साथ 40+ मॉड्यूलर ASP.NET Core Web APIs और रिस्पॉन्सिव Angular UI।',
          impact: [
            'तय समय पर 40+ प्रोडक्शन REST APIs के साथ संपूर्ण सिस्टम डिलीवरी।',
            'तेज़ स्कैफोल्डिंग व वैलिडेशन से फीचर डिलीवरी 25% तेज़ हुई।'
          ],
          tech: ['ASP.NET Core', 'Web API', 'Angular', 'OAuth 2.0', 'JWT', 'SQL Server']
        },
        {
          id: 'async-pdf-scheduler',
          image: 'assets/Chola_Bank.png',
          badge: 'FinTech • ऑटोमेशन',
          category: 'Backend',
          title: 'असिंक्रोनस PDF रिपोर्ट शेड्यूलर',
          shortDesc:
            'स्वचालित असिंक्रोनस PDF रिपोर्ट जनरेशन और स्प्लिटिंग शेड्यूलर जिसने यूज़र टाइमआउट समाप्त किए।',
          challenge:
            'सिंक्रोनस भारी PDF प्रोसेसिंग से यूज़र स्क्रीन पर टाइमआउट हो रहा था।',
          architecture:
            'C# / .NET बैकग्राउंड शेड्यूलर सेवा बनाई जिसने HTTP थ्रेड से PDF जनरेशन अलग किया।',
          impact: [
            'डॉक्यूमेंट बैच थ्रूपुट में 30% की वृद्धि।',
            'यूज़र-फेसिंग टाइमआउट पूरी तरह समाप्त हुए।'
          ],
          tech: ['C#', '.NET', 'Background Services', 'Async Processing', 'SQL Server']
        },
        {
          id: 'hdfc-dms',
          image: 'assets/HDFC_Dart.webp',
          badge: 'बैंकिंग • हाई फ्रीक्वेंसी',
          category: 'FinTech',
          title: 'HDFC DMS वर्कफ़्लो स्थिरीकरण',
          shortDesc:
            'हाई-फ्रीक्वेंसी बैंकिंग फ़ाइल लेनदेन के लिए डॉक्यूमेंट मैनेजमेंट सिस्टम (DMS) इंटीग्रेशन को स्थिर किया।',
          challenge:
            'पीक लोड के दौरान हाई-फ्रीक्वेंसी बैंकिंग फ़ाइल ट्रांज़ैक्शन में अस्थिरता।',
          architecture:
            'मजबूत API एरर हैंडलिंग, SQL Server क्वेरी ट्यूनिंग और स्थिर Angular-.NET इंटीग्रेशन।',
          impact: [
            'प्रोडक्शन में हाई-फ्रीक्वेंसी बैंकिंग ट्रांज़ैक्शन विश्वसनीय रूप से चले।',
            'प्रोडक्शन इंटीग्रेशन त्रुटियों में उल्लेखनीय कमी।'
          ],
          tech: ['Angular', '.NET', 'REST API', 'SQL Server']
        },
        {
          id: 'crown-worldwide',
          image: 'assets/Crown_Worldwide.png',
          imageBg: '#CC0001',
          badge: 'एंटरप्राइज़ रिकॉर्ड्स • PAN इंडिया',
          category: 'डॉक्यूमेंट मैनेजमेंट',
          title: 'Crown Worldwide Group — रिकॉर्ड मैनेजमेंट',
          shortDesc:
            'PAN-इंडिया प्रोडक्शन सर्वर पर एंटरप्राइज़ डॉक्यूमेंट और रिकॉर्ड मैनेजमेंट प्लेटफ़ॉर्म का विकास व परिनियोजन।',
          challenge:
            'मल्टी-रीजन कॉर्पोरेट रिकॉर्ड संचालन के लिए विश्वसनीय सिंक और तेज़ खोज की आवश्यकता थी।',
          architecture:
            'Crown Record Management के लिए .NET बैकएंड, REST API इंटीग्रेशन और Angular UI वर्कफ़्लो।',
          impact: [
            'PAN-इंडिया सर्वर पर सफल प्रोडक्शन डिप्लॉयमेंट और स्थिरता।',
            'बड़े पैमाने पर कॉर्पोरेट डॉक्यूमेंट ट्रैकिंग की विश्वसनीयता बढ़ी।'
          ],
          tech: ['.NET', 'Angular', 'REST API', 'SQL Server']
        },
        {
          id: 'enterprise-erp',
          image: 'assets/ERP_Project.png',
          imageBg: '#FFFFFF',
          badge: 'Enhanced Software Solutions • ERP',
          category: 'Enterprise ERP',
          title: 'इन-हाउस एंटरप्राइज़ ERP सिस्टम',
          shortDesc:
            'एंटरप्राइज़ ERP के लिए स्वचालित अप्रूवल वर्कफ़्लो, मास्टर डेटा सिंक और OutSystems/C# बैकएंड मॉड्यूल।',
          challenge:
            'मैन्युअल अप्रूवल और धीमे मास्टर डेटा सिंक से यूज़र ऑनबोर्डिंग प्रभावित हो रही थी।',
          architecture:
            'C# बिज़नेस लॉजिक लेयर, एन्क्रिप्टेड कुंजी जनरेशन के साथ OutSystems मॉड्यूल और ट्यून किए गए SQL Server प्रोसीजर।',
          impact: [
            'यूज़र ऑनबोर्डिंग दक्षता और ट्रांज़ैक्शन थ्रूपुट में 20% सुधार।',
            'एंटरप्राइज़ डेटा की निरंतरता और सटीकता सुरक्षित रही।'
          ],
          tech: ['C#', 'SQL Server', 'OutSystems', 'Angular']
        },
        {
          id: 'abbott-portal',
          image: 'assets/Abbott.png',
          imageBg: '#FFFFFF',
          badge: 'हेल्थकेयर • कस्टमर पोर्टल',
          category: 'Healthcare',
          title: 'Abbott कस्टमर वेब पोर्टल',
          shortDesc:
            'C#, ASP.NET MVC, SQL Server, HTML5/CSS3 और क्रिप्टोग्राफिक टोकन सुरक्षा के साथ रिस्पॉन्सिव हेल्थकेयर पोर्टल।',
          challenge:
            'हेल्थकेयर कस्टमर पोर्टल के लिए सुरक्षित API टोकन प्रमाणीकरण और तेज़ डेटाबेस संचालन आवश्यक था।',
          architecture:
            'क्रिप्टोग्राफिक टोकन जनरेशन के साथ C# / ASP.NET MVC वेब पोर्टल और SQL Server क्वेरी ट्यूनिंग।',
          impact: [
            'मजबूत API सुरक्षा के साथ रिस्पॉन्सिव कस्टमर पोर्टल डिलीवरी।',
            'एंटरप्राइज़ डेटाबेस क्वेरी दक्षता में सुधार।'
          ],
          tech: ['C#', 'ASP.NET MVC', 'SQL Server', 'HTML5/CSS3']
        },
        {
          id: 'covid-shield',
          image: 'assets/Covid_Shield.jpg',
          badge: 'कॉलेज ग्रेजुएशन IoT • राज्य पुरस्कार',
          category: 'IoT & Hardware',
          title: 'Covid Shield — सोशल डिस्टेंसिंग अलर्ट सिस्टम',
          shortDesc:
            'ग्रेजुएशन कॉलेज IoT प्रोजेक्ट (Arduino Uno, C++ और अल्ट्रासोनिक सेंसर), राज्य स्तरीय Avishkar Convention में प्रदर्शित।',
          challenge:
            'कम लागत वाला, सटीक रीयल-टाइम सोशल डिस्टेंसिंग अलर्ट उपकरण बनाना।',
          architecture:
            'Arduino Uno पर C++ में रीयल-टाइम अल्ट्रासोनिक सेंसर कैलिब्रेशन और अलर्ट लॉजिक।',
          impact: [
            'प्रतिष्ठित राज्य स्तरीय Avishkar Convention में चयनित व प्रदर्शित।',
            'State Level Avishkar Convention Award से सम्मानित।'
          ],
          tech: ['Arduino Uno', 'C++', 'Ultrasonic Sensors', 'Embedded IoT']
        }
      ]
    },
    experienceSection: {
      title: 'व्यावसायिक अनुभव',
      subtitle: 'DACH और FinTech क्लाइंट्स के लिए .NET, Angular, SQL Server और Azure सिस्टम में 3.5+ वर्ष का अनुभव',
      clientsLabel: 'क्लाइंट और डोमेन:',
      items: [
        {
          role: 'Software Developer',
          company: 'Wipro',
          clients: 'Sulzer (स्विट्ज़रलैंड) और ICICI Bank',
          domain: 'इंडस्ट्रियल IoT और FinTech',
          location: 'नवी मुंबई, भारत',
          period: 'दिसंबर 2024 – अक्टूबर 2026',
          points: [
            'Sulzer के BlueBox इंडस्ट्रियल एनालिटिक्स सूट के लिए C#, ASP.NET Core, Angular 14+, Azure और GitHub Copilot से टेलीमेट्री मॉड्यूल व लाइव डैशबोर्ड बनाए।',
            'ICICI Bank के मुख्य ट्रांज़ैक्शन सिस्टम पर सख्त बैंकिंग डेटा गोपनीयता और ज़ीरो-AI डेटा प्रोटेक्शन नियमों का पालन किया।',
            'लीगेसी RESTful APIs और सीरियलाइज़ेशन को री-इंजीनियर करके API लेटेंसी लगभग 75% कम की।',
            'Azure Container Instances, Docker और SFTP पाइपलाइन में 99.9% अपटाइम बनाए रखने के लिए रूट-कॉज़ जांच का नेतृत्व किया।',
            'SQL Server स्टोर्ड प्रोसीजर, एग्ज़िक्यूशन प्लान और क्लस्टर्ड इंडेक्स सुधारकर डेटा थ्रूपुट 25% बढ़ाया।',
            '10+ स्विस और भारतीय स्टेकहोल्डर्स के साथ क्रॉस-बॉर्डर Agile/Scrum मीटिंग्स में काम किया।'
          ],
          tech: ['C#', 'ASP.NET Core', 'Angular 14+', 'Azure', 'Docker', 'SQL Server']
        },
        {
          role: 'Full Stack Engineer',
          company: 'Stridemex (OPC)',
          clients: 'L&T Finance, HDFC Bank',
          domain: 'डॉक्यूमेंट मैनेजमेंट सिस्टम',
          location: 'नवी मुंबई, भारत',
          period: 'फरवरी 2024 – अक्टूबर 2024',
          points: [
            'L&T Dart सिस्टम: 40+ सुरक्षित RESTful Web APIs, JWT रोल ऑथराइज़ेशन, OAuth 2.0 और Angular UI के साथ समय पर डिलीवरी।',
            'संरचित API स्कैफोल्डिंग और स्कीमा वैलिडेशन से फीचर डिलीवरी की गति 25% बढ़ाई।',
            'असिंक्रोनस PDF रिपोर्ट शेड्यूलर बनाया जिससे बैच थ्रूपुट 30% बढ़ा और टाइमआउट खत्म हुए।',
            'उच्च-आवृत्ति बैंकिंग फ़ाइल लेनदेन के लिए HDFC DMS इंटीग्रेशन को स्थिर किया।'
          ],
          tech: ['ASP.NET Core', 'Angular', 'OAuth 2.0', 'JWT', 'SQL Server']
        },
        {
          role: 'Jr. Software Developer',
          company: 'Enhanced Software Solutions',
          clients: 'Abbott Pharmaceuticals',
          domain: 'हेल्थकेयर और एंटरप्राइज़ ERP',
          location: 'ठाणे, भारत',
          period: 'दिसंबर 2022 – जनवरी 2024',
          points: [
            'Abbott कस्टमर पोर्टल: C#, ASP.NET MVC, SQL Server, HTML5/CSS3 और क्रिप्टोग्राफिक टोकन सुरक्षा के साथ वेब पोर्टल बनाए।',
            'इन-हाउस एंटरप्राइज़ ERP में अप्रूवल वर्कफ़्लो और मास्टर डेटा सिंक स्वचालित करके ऑनबोर्डिंग दक्षता 20% बढ़ाई।',
            'कोर बिज़नेस लॉजिक लिखा, OutSystems मॉड्यूल जोड़े और SQL Server स्टोर्ड प्रोसीजर ट्यून किए।'
          ],
          tech: ['C#', 'ASP.NET MVC', 'SQL Server', 'OutSystems', 'HTML5/CSS3']
        }
      ]
    },
    aboutSection: {
      title: 'परिचय, शिक्षा और प्रमाणपत्र',
      paragraphs: [
        'मैं अमर शर्मा हूँ — बर्लिन में स्थित एक फुल स्टैक .NET सॉफ्टवेयर इंजीनियर, जिसके पास स्विस इंडस्ट्रियल IoT (Sulzer), बैंकिंग और हेल्थकेयर सेक्टर में 3.5+ वर्षों का अनुभव है।',
        'मेरे पास जर्मन Chancenkarte के तहत जर्मनी में पूर्ण कानूनी कार्य अधिकार हैं (2-सप्ताह के ट्रायल विकल्प सहित) और मैं बर्लिन या पूरे जर्मनी/DACH क्षेत्र में फुल-टाइम या पार्ट-टाइम भूमिकाओं के लिए तुरंत उपलब्ध हूँ।',
        'कोडिंग के अलावा मुझे बॉक्सिंग और शतरंज पसंद है — जो मुझे कठिन प्रोडक्शन डीबगिंग और सिस्टम आर्किटेक्चर में शांत और अनुशासित रहने में मदद करते हैं।'
      ],
      educationTitle: 'शिक्षा',
      degree: 'बैचलर ऑफ साइंस इन इंफॉर्मेशन टेक्नोलॉजी (B.Sc. IT)',
      university: "KLE Society's Science & Commerce College | मुंबई विश्वविद्यालय, भारत",
      period: '2018 – 2021',
      anabin: 'Anabin H+ मान्यता प्राप्त',
      cgpa: 'CGPA 8.9 / 10.0 • फर्स्ट क्लास विद डिस्टिंक्शन • जर्मन ग्रेड ~1.5 (Sehr Gut)',
      iotTitle: 'अकादमिक IoT प्रोजेक्ट — Covid Shield',
      iotDesc: 'अल्ट्रासोनिक प्रॉक्सिमिटी अलर्ट डिवाइस (Arduino Uno, C++), राज्य स्तरीय Avishkar Convention में चयनित और प्रदर्शित।',
      certsTitle: 'प्रमाणपत्र और पुरस्कार',
      certs: [
        'HackerRank SQL (Intermediate & Basic)',
        'State Level Avishkar Convention Award',
        'जर्मन Chancenkarte (जर्मनी में वैध कार्य अनुमति)'
      ],
      languagesTitle: 'भाषाएँ',
      languages: [
        { name: 'अंग्रेज़ी', level: 'C1 • पूर्ण व्यावसायिक दक्षता' },
        { name: 'जर्मन', level: 'A2 पूर्ण • B1 की ओर प्रगतिरत' },
        { name: 'हिंदी', level: 'मातृभाषा' },
        { name: 'मराठी', level: 'मातृभाषा' }
      ]
    },
    architecture: {
      title: 'मैंने API लेटेंसी ~75% कैसे कम की',
      subtitle: 'Sulzer BlueBox और एंटरप्राइज़ .NET ऑप्टिमाइज़ेशन का इंटरैक्टिव आर्किटेक्चर विवरण',
      legacyBtn: 'पहले: लीगेसी पाइपलाइन',
      optimizedBtn: 'बाद में: ऑप्टिमाइज़्ड आर्किटेक्चर',
      latencyLabel: 'API लेटेंसी',
      throughputLabel: 'SQL थ्रूपुट',
      uptimeLabel: 'क्लाउड अपटाइम',
      legacySummary: 'ब्लॉकिंग REST एंडपॉइंट्स, भारी सीरियलाइज़ेशन, धीमी SQL क्वेरी और SFTP/कंटेनर त्रुटियाँ।',
      optimizedSummary: 'री-इंजीनियर्ड ASP.NET Core एंडपॉइंट्स, हल्का सीरियलाइज़ेशन, T-SQL इंडेक्स ट्यूनिंग और स्थिर क्लाउड पाइपलाइन।',
      clickHint: 'तकनीकी बदलाव देखने के लिए किसी भी चरण पर क्लिक करें:',
      steps: [
        {
          id: 'api',
          title: '1. REST API और Async पाइपलाइन',
          icon: 'fas fa-bolt',
          legacyMetric: 'ब्लॉकिंग I/O',
          optimizedMetric: '-75% लेटेंसी',
          legacyDetail: 'लीगेसी सिंक्रोनस REST कंट्रोलर थ्रेड्स को ब्लॉक कर रहे थे।',
          optimizedDetail: 'C# / ASP.NET Core एंडपॉइंट्स को नॉन-ब्लॉकिंग असिंक्रोनस पाइपलाइन में बदला गया।'
        },
        {
          id: 'serialization',
          title: '2. पेलोड सीरियलाइज़ेशन',
          icon: 'fas fa-code',
          legacyMetric: 'भारी पेलोड',
          optimizedMetric: 'हल्के DTOs',
          legacyDetail: 'अनावश्यक डेटा फ़ील्ड और भारी JSON सीरियलाइज़ेशन से देरी हो रही थी।',
          optimizedDetail: 'सीरियलाइज़ेशन पाइपलाइन को ऑप्टिमाइज़ कर स्लिम DTO प्रोजेक्शन लागू किए गए।'
        },
        {
          id: 'sql',
          title: '3. SQL Server और T-SQL ट्यूनिंग',
          icon: 'fas fa-database',
          legacyMetric: 'टेबल स्कैन',
          optimizedMetric: '+25% थ्रूपुट',
          legacyDetail: 'जटिल T-SQL स्टोर्ड प्रोसीजर से धीमे एग्ज़िक्यूशन प्लान बन रहे थे।',
          optimizedDetail: 'T-SQL प्रोसीजर, एग्ज़िक्यूशन प्लान और क्लस्टर्ड इंडेक्स सुधारकर थ्रूपुट 25% बढ़ाया।'
        },
        {
          id: 'cloud',
          title: '4. Azure, Docker और SFTP',
          icon: 'fas fa-cloud',
          legacyMetric: 'पाइपलाइन ड्रॉप',
          optimizedMetric: '99.9% अपटाइम',
          legacyDetail: 'कंटेनर और SFTP एंडपॉइंट के बीच डिस्ट्रीब्यूटेड ट्रांज़ैक्शन फेल हो रहे थे।',
          optimizedDetail: 'Azure Container Instances, Docker और SFTP पाइपलाइन में रूट-कॉज़ आइसोलेशन से 99.9% अपटाइम।'
        }
      ]
    },
    matcher: {
      title: 'रिक्रूटर जॉब-फिट मैचर',
      subtitle: 'किसी भी जॉब डिस्क्रिप्शन (अंग्रेज़ी या जर्मन) को पेस्ट करें और तुरंत देखें कि अमर का अनुभव, टेक स्टैक और बर्लिन वर्क परमिट आपकी भूमिका से कैसे मेल खाते हैं।',
      placeholder: 'यहाँ जॉब डिस्क्रिप्शन पेस्ट करें (जैसे C#, ASP.NET Core, Angular, SQL Server, Azure, Docker, Berlin)...',
      analyzeBtn: 'मैच जांचें',
      clearBtn: 'साफ़ करें',
      sampleLabel: 'उदाहरण जॉब विवरण आज़माएँ:',
      samples: [
        {
          label: 'DACH .NET + Angular',
          text: 'Wir suchen einen Full Stack Software Entwickler (m/w/d) in Berlin mit Erfahrung in C#, ASP.NET Core, Web API, Angular, TypeScript, SQL Server und Microsoft Azure. Kenntnisse in Docker, CI/CD, GitHub Actions, Entity Framework Core, REST APIs, OAuth 2.0, JWT und Agile/Scrum sind erwünscht.'
        },
        {
          label: 'Senior Backend .NET + Cloud',
          text: 'Looking for a Backend / Full Stack .NET Engineer experienced in Microservices, Clean Architecture, SOLID, CQRS, Dapper, SQL Server performance tuning, Azure Container Instances, Kubernetes, xUnit, NUnit, and high-throughput REST API optimization.'
        },
        {
          label: 'FinTech / IoT Full Stack',
          text: 'FinTech & Industrial IoT team needs an engineer immediately available in Germany with banking compliance awareness, Angular 14+, RxJS, NgRx, C#, .NET, asynchronous background schedulers, and Swagger/OpenAPI.'
        }
      ],
      scoreLabel: 'रोल मैच स्कोर',
      chancenkarteNote: 'बर्लिन • जर्मन Chancenkarte (तुरंत उपलब्ध • 2-सप्ताह ट्रायल मान्य)',
      matchedTitle: 'जॉब में मिले मैचिंग कौशल',
      additionalTitle: 'अमर के अन्य प्रमुख कौशल',
      proofTitle: 'प्रमाणित प्रोजेक्ट परिणाम',
      emptyWarning: 'कृपया जॉब डिस्क्रिप्शन पेस्ट करें या ऊपर दिए गए किसी उदाहरण को चुनें।'
    },
    githubSection: {
      title: 'लाइव GitHub गतिविधि',
      subtitle: 'github.com/innocentamar के नवीनतम पब्लिक रिपॉजिटरी',
      viewRepo: 'रिपॉजिटरी देखें',
      profileBtn: 'पूरा GitHub प्रोफाइल देखें',
      stars: 'स्टार्स',
      updated: 'अपडेटेड'
    },
    contactSection: {
      title: 'संपर्क और नौकरी पूछताछ',
      getInTouch: 'आइए विश्वसनीय सिस्टम बनाएं',
      intro: 'बर्लिन में स्थित और फुल-टाइम, पार्ट-टाइम या 2-सप्ताह ट्रायल इंजीनियरिंग भूमिकाओं के लिए तुरंत उपलब्ध।',
      locationValue: '13407 बर्लिन, जर्मनी',
      workAuthValue: 'जर्मन Chancenkarte (पूर्ण कार्य अधिकार • तुरंत उपलब्ध)',
      copyEmail: 'ईमेल कॉपी करें',
      copiedEmail: 'कॉपी हो गया!',
      revealPhone: 'फ़ोन नंबर देखने के लिए क्लिक करें',
      nameLabel: 'नाम',
      namePlaceholder: 'आपका नाम / रिक्रूटर नाम',
      nameRequired: 'कृपया अपना नाम दर्ज करें।',
      nameMinLength: 'नाम कम से कम 2 अक्षरों का होना चाहिए।',
      nameMaxLength: 'नाम 100 अक्षरों से अधिक नहीं हो सकता।',
      emailLabel: 'ईमेल',
      emailPlaceholder: 'you@company.de',
      emailRequired: 'ईमेल आवश्यक है।',
      emailInvalid: 'कृपया मान्य ईमेल पता दर्ज करें।',
      messageLabel: 'संदेश',
      messagePlaceholder: 'भूमिका का विवरण, इंटरव्यू समय या पूछताछ (कम से कम 10 अक्षर)...',
      messageRequired: 'कृपया संदेश लिखें।',
      messageMinLength: 'छोटे संदेश की अनुमति नहीं है। कृपया कम से कम 10 अक्षर लिखें।',
      messageMaxLength: 'संदेश 1000 अक्षरों से अधिक नहीं हो सकता।',
      sendBtn: 'संदेश भेजें',
      sendingBtn: 'भेजा जा रहा है...',
      successMsg: 'संदेश भेजा गया! आपके ईमेल पर पुष्टि भेजी गई है।',
      savedNoEmailMsg: 'संदेश सहेजा गया, लेकिन ईमेल भेजने में देरी हो रही है।',
      unexpectedMsg: 'सर्वर से अप्रत्याशित प्रतिक्रिया।',
      rateLimitMsg: 'बहुत अधिक अनुरोध। कृपया थोड़ी देर प्रतीक्षा करें।',
      apiOfflineMsg: 'API सर्वर अभी शुरू हो रहा है या उपलब्ध नहीं है। कृपया कुछ सेकंड प्रतीक्षा कर पुनः प्रयास करें।',
      errorMsg: 'संदेश नहीं भेजा जा सका। कृपया पुनः प्रयास करें।',
      fixFormWarning: 'कृपया लाल रंग में दिखाए गए फ़ील्ड सही करें।'
    },
    footer: {
      aboutTitle: 'अमर शर्मा',
      aboutText: 'बर्लिन में फुल स्टैक .NET और Angular इंजीनियर। कम-लेटेंसी एंटरप्राइज़ APIs, क्लाउड पाइपलाइन और आधुनिक वेब ऐप्स का निर्माण।',
      linksTitle: 'त्वरित लिंक',
      followTitle: 'जुड़ें',
      rights: '© 2026 अमर शर्मा। बर्लिन, जर्मनी।',
      visitorsLabel: 'कुल विज़िटर्स:',
      visitorsByCountryTitle: 'देश के अनुसार विज़िटर्स',
      noCountryData: 'विवरण के लिए PortfolioAPI चलाएं'
    }
  }
};
