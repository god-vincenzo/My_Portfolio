export const portfolioData = {
  meta: {
    name: 'Sameer Thakur',
    location: 'Hamirpur, Himachal Pradesh, India',
    email: 'st2410thakur@gmail.com',
    phone: '+91 9418032287'
  },
  nav: {
    logoInitials: 'ST',
    portfolioLabel: 'Portfolio',
    toggleLabel: 'Toggle navigation',
    sections: [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'education', label: 'Education' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'experience', label: 'Experience' },
      { id: 'certifications', label: 'Certifications' },
      { id: 'contact', label: 'Contact' }
    ],
    social: [
      {
        id: 'github',
        label: 'GitHub',
        href: 'https://github.com'
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://linkedin.com'
      },
      {
        id: 'email',
        label: 'Email',
        href: 'mailto:st2410thakur@gmail.com'
      }
    ]
  },
  hero: {
    greeting: 'Hi, I’m',
    titles: [
      'Computer Science Engineering Student',
      'Full Stack Developer',
      'Real-Time Systems Enthusiast'
    ],
    tagline:
      "Building tomorrow's systems with today's code — one commit at a time.",
    primaryCta: {
      label: 'View Projects',
      targetId: 'projects'
    },
    secondaryCta: {
      label: 'Contact Me',
      targetId: 'contact'
    },
    socialIntro: 'Connect with me',
    profileCard: {
      title: 'Profile Snapshot',
      focusLabel: 'Focus',
      interestLabel: 'Interest',
      missionLabel: 'Mission'
    }
  },
  about: {
    heading: 'About',
    eyebrow: 'Who I Am',
    description:
      'Enthusiastic and driven Bachelor of Engineering (CSE) student with a passion for leveraging technology to create scalable impact and championing innovation across the tech ecosystem. Seeking opportunities to apply my technical expertise, organizational agility, and experience in tech evangelism and ecosystem enablement to contribute to high-impact projects while cultivating a culture of continuous learning, collaboration, and future-ready growth.',
    quickStats: [
      {
        label: 'Projects',
        value: '2+',
        helper: 'Hands-on builds'
      },
      {
        label: 'Technologies',
        value: '3+',
        helper: 'Actively using'
      },
      {
        label: 'Education',
        value: 'BE CSE',
        helper: 'Pursuing degree'
      }
    ]
  },
  education: {
    heading: 'Education',
    eyebrow: 'Academic Journey',
    timelineLabelCurrent: 'Current',
    items: [
      {
        title: 'Bachelor of Engineering – Computer Science',
        institution: 'Chandigarh University',
        period: '2023 – 2027',
        detail: 'CGPA: 7.0',
        status: 'Current'
      },
      {
        title: 'Intermediate – CBSE (Science)',
        institution: 'Seven Star International School',
        period: '2021 – 2022',
        detail: 'Score: 76%'
      },
      {
        title: 'Matriculation – CBSE',
        institution: 'Seven Star International School',
        period: '2019 – 2020',
        detail: 'Score: 72.4%'
      }
    ]
  },
  skills: {
    heading: 'Skills',
    eyebrow: 'Technical & Human',
    itemSuffix: 'items',
    categories: [
      {
        id: 'languages',
        label: 'Languages',
        icon: 'code',
        items: ['Java', 'C++', 'JavaScript', 'Python']
      },
      {
        id: 'technologies',
        label: 'Technologies',
        icon: 'terminal',
        items: ['Data Structures', 'Git', 'SQL', 'Spring Boot', 'WebRTC', 'Node.js']
      },
      {
        id: 'softSkills',
        label: 'Soft Skills',
        icon: 'sparkles',
        items: ['Leadership', 'Team Collaboration', 'Active Listening', 'Problem Solving']
      }
    ]
  },
  projects: {
    heading: 'Projects',
    eyebrow: 'Featured Work',
    repositoryLabel: 'Repository',
    githubCtaLabel: 'View on GitHub',
    items: [
      {
        id: 'library-management',
        title: 'Library Management System',
        techStack: ['Java', 'Spring Boot', 'JavaFX', 'H2 Database'],
        features: [
          'Secure role-based authentication system',
          'Full CRUD for books and members',
          'Automated fine calculation engine',
          'Clean MVC architecture pattern',
          'H2 embedded database integration',
          'Maven build automation'
        ],
        githubUrl: 'https://github.com'
      },
      {
        id: 'av-conferencing',
        title: 'Audio/Video Conferencing Prototype',
        techStack: ['WebRTC', 'Node.js', 'Socket.io', 'JavaScript', 'HTML/CSS'],
        features: [
          'Real-time browser-based video conferencing',
          'End-to-end encrypted P2P communication',
          'SDP offer/answer signaling flow',
          'ICE candidate NAT traversal',
          'Modular peer connection lifecycle management'
        ],
        githubUrl: 'https://github.com'
      }
    ]
  },
  experience: {
    heading: 'Experience',
    eyebrow: 'Practical Exposure',
    role: 'Full Stack Developer (Academic & Personal Projects)',
    duration: '2023 – Present',
    highlights: [
      'Designed and built real-time communication systems using WebRTC',
      'Developed full-stack applications with Spring Boot backend',
      'Maintained version control workflows using Git/GitHub',
      'Participated in code reviews and collaborative debugging sessions',
      'Applied agile thinking to personal project planning and delivery'
    ]
  },
  certifications: {
    heading: 'Certifications',
    eyebrow: 'Validated Skills',
    items: [
      {
        id: 'cloud-computing',
        name: 'Cloud Computing',
        issuer: 'NPTEL (IIT/NPTEL)',
        status: 'Certified'
      }
    ],
    badgeLabel: 'Verified'
  },
  contact: {
    heading: 'Contact',
    eyebrow: 'Let’s Collaborate',
    intro:
      'Have a project in mind, an opportunity to discuss, or just want to say hello? Reach out and let’s build something meaningful together.',
    infoItems: [
      {
        id: 'email',
        label: 'Email',
        value: 'st2410thakur@gmail.com'
      },
      {
        id: 'phone',
        label: 'Phone',
        value: '+91 9418032287'
      },
      {
        id: 'location',
        label: 'Location',
        value: 'Hamirpur, Himachal Pradesh, India'
      }
    ],
    form: {
      nameLabel: 'Name',
      emailLabel: 'Email',
      subjectLabel: 'Subject',
      messageLabel: 'Message',
      submitLabel: 'Send Message',
      successMessage: 'Message sent!',
      helperNote:
        'This form is UI-only. Integrate with EmailJS, Formspree, or your preferred service to receive messages.',
      integrationNote:
        'This form currently does not send emails. Connect it to your preferred email service to receive messages.'
    }
  },
  footer: {
    nameLabel: 'Sameer Thakur',
    builtWith: '© 2024 Sameer Thakur. Built with React & ❤️',
    backToTopLabel: 'Back to top'
  }
};

