export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'Full-Stack' | 'Frontend' | 'Data & AI';
  tags: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  iconName: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  details: string;
  coursework: string[];
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number }[];
}

export const portfolioData = {
  name: "Mohana Vicharapu",
  title: "Computer Science Engineering Student | Aspiring Software Engineer",
  tagline: "Building scalable web applications, exploring AI-powered solutions, and continuously learning modern software engineering technologies.",
  email: "2420030059cse@gmail.com",
  phone: "9590318034",
  github: "https://github.com/moxana466",
  linkedin: "https://www.linkedin.com/in/mohana-vicharapu-9a1929366",
  about: "Hello! I'm Mohana Vicharapu, a Computer Science Engineering student passionate about software development and problem-solving. I enjoy building practical applications that combine clean design with real-world functionality. My interests include full-stack web development, DevOps, cloud technologies, databases, and AI-based applications. I'm continuously improving my programming skills through projects, coursework, and hands-on learning. I'm currently looking for internship opportunities where I can contribute, learn from experienced developers, and grow into a software engineer.",
  
  skills: [
    {
      category: "Programming Languages",
      skills: [
        { name: "Python", level: 90 },
        { name: "Java", level: 85 },
        { name: "JavaScript", level: 85 },
        { name: "SQL", level: 80 },
        { name: "HTML5 & CSS3", level: 95 }
      ]
    },
    {
      category: "Frontend & Backend",
      skills: [
        { name: "React", level: 85 },
        { name: "Node.js", level: 80 },
        { name: "Express.js", level: 80 },
        { name: "Tailwind CSS", level: 90 },
        { name: "REST APIs", level: 85 }
      ]
    },
    {
      category: "Databases, DevOps & Tools",
      skills: [
        { name: "MySQL / SQLite", level: 80 },
        { name: "MongoDB (Learning)", level: 60 },
        { name: "Git & GitHub", level: 85 },
        { name: "Linux", level: 75 },
        { name: "Docker (Learning)", level: 55 }
      ]
    },
    {
      category: "Data & Analytics",
      skills: [
        { name: "Power BI", level: 75 },
        { name: "Tableau", level: 70 }
      ]
    }
  ] as SkillCategory[],

  experiences: [
    {
      role: "Full-Stack & Sustainable Tech Project Builder",
      company: "Academic & Personal Projects",
      period: "2024 - Present",
      description: [
        "Currently building real-world projects focused on Full Stack Development, AI applications, sustainable technology, REST APIs, and database design.",
        "Developing automated web setups with robust databases and intelligent classification interfaces.",
        "Created an AI-powered waste identification platform to connect recycling organizations with local communities."
      ],
      skills: ["React", "Tailwind CSS", "Python", "Flask", "SQLite", "Git & GitHub"]
    }
  ] as Experience[],

  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      school: "Srichaitanya School",
      period: "Third Year (Expected Graduation: 2028)",
      details: "Actively studying modern computer science paradigms with a focus on web systems and intelligent data management.",
      coursework: [
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Operating Systems",
        "Computer Networks",
        "Object-Oriented Programming",
        "Software Engineering"
      ]
    }
  ] as Education[],

  certifications: [
    {
      name: "Microsoft Certified: Azure AI Fundamentals",
      provider: "Microsoft",
      date: "December 3, 2025",
      credentialId: "7C07DA0D8804D43A",
      verificationUrl: "https://learn.microsoft.com/en-us/users/mohanavicharapu-5147/credentials/certification/azure-ai-fundamentals?tab=credentials-tab"
    },
    {
      name: "Python Programming",
      provider: "Future Interns / Academic Certification",
      date: "2025"
    },
    {
      name: "SQL",
      provider: "Academic Certification",
      date: "2025"
    },
    {
      name: "Git & GitHub",
      provider: "Academic Certification",
      date: "2025"
    },
    {
      name: "Web Development",
      provider: "Academic Certification",
      date: "2026"
    }
  ],

  achievements: [
    "Developed multiple fully functional full-stack web applications.",
    "Built AI-powered sustainability projects (Trash Trail, Ecosight).",
    "Continuously learning and deploying modern software engineering technologies.",
    "Strong, active interest in DevOps, cloud systems, and infrastructure automation."
  ],

  projects: [
    {
      id: "trash-trail",
      title: "🌱 Trash Trail",
      description: "An AI-powered waste identification and redistribution platform that helps users classify waste using image recognition.",
      longDescription: "Trash Trail addresses sustainable waste management by introducing an automated computer vision identification workflow. Users can upload photographs of items to instantly classify waste type and navigate an optimized route connecting them with localized recycling centers and participating NGOs.",
      category: "Data & AI",
      tags: ["Python", "Flask", "HTML", "CSS", "JavaScript", "SQL", "AI Image Recognition"],
      features: [
        "AI-based Waste Classification: Instant categorization of waste items.",
        "Image Upload Functionality: Interactive browser preview and responsive upload triggers.",
        "Organization & User Portals: Dedicated views for NGOs and community members.",
        "Database Integration: Structured SQL ledger cataloging waste logs and user contribution milestones."
      ],
      iconName: "Cpu"
    },
    {
      id: "ecosight",
      title: "🌍 Ecosight",
      description: "A sustainable habit tracking platform helping users build environmentally friendly routines through tracking and reminders.",
      longDescription: "Ecosight is a comprehensive sustainability platform designed to foster green habits. It offers authenticated users a dynamic dashboard tracking metrics like water conservation, carbon offsets, and organic consumption, complete with localized ecological news updates and administrative review panels.",
      category: "Full-Stack",
      tags: ["Flask", "SQLite", "HTML", "CSS", "JavaScript"],
      features: [
        "Secure User Authentication: Password protection and session persistence.",
        "Habit Tracker Board: Daily checklists with animated progression indicators.",
        "Dynamic Dashboard Analytics: Instantly updates progress indicators based on habit completion logs.",
        "Sustainable News Desk: Aggregates real-time feeds concerning global ecological efforts."
      ],
      iconName: "CheckSquare"
    },
    {
      id: "personal-portfolio",
      title: "💼 Personal Portfolio",
      description: "A high-fidelity professional developer portfolio showcasing Mohana's certifications, credentials, contact loggers, and a Gemini Career AI Assistant.",
      longDescription: "This actual website is an active demonstration of modern React 19, Express, Tailwind CSS, and Google Gemini API integration. Built to introduce Mohana to prospective recruiters, it persists guestbook signatures in real-time, displays live simulated SMTP transport logs, and features a smart assistant trained on her academic syllabus.",
      category: "Frontend",
      tags: ["React", "Tailwind CSS", "Express", "Node.js", "Gemini 3.5 Flash"],
      features: [
        "Gemini Career Assistant: Answers questions about Mohana's skills and certifications.",
        "Interactive Resume Section: Seamless tabbed navigation highlighting academic courses and tech stacks.",
        "Secure Live Contact Ledger: Submit messages directly which append in real-time to the public guestbook.",
        "Responsive Grid Layout: Styled elegantly for mobile touchpoints and ultra-wide displays."
      ],
      iconName: "Layout"
    }
  ] as Project[],

  quickPrompts: [
    "What are Mohana's core programming skills?",
    "Tell me about the Trash Trail AI project.",
    "Show me Mohana's certifications, specifically Azure AI.",
    "What is Mohana's expected graduation and coursework?"
  ]
};
