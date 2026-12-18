import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import type { IconType } from "react-icons";

export interface Social {
  name: string;
  icon: IconType;
  url: string;
  color: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  gpa?: string;
  awards?: string[];
  coursework: string[];
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  demo?: string;
}

export interface Achievement {
  title: string;
  year: string;
  description: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone?: string;
  location: string;
  bio: string;
  avatar: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  socials: Social[];
  skills: SkillCategory[];
  education: Education[];
  experience: Experience[];
  projects: Project[];
  achievements: Achievement[];
  certifications: Certification[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Terrence John B. Manlapaz",
    title: "Computer Science Student & Full Stack Developer",
    email: "terrencemanlapazxx@gmail.com",
    phone: "+63 947-468-1100",
    location: "Cabuyao City, Laguna, Philippines",
    bio: "BS Computer Science student at the University of Cabuyao (1.583 GWA, Dean's Lister) focused on full-stack development, cloud computing, and AI/ML. Experienced leading team builds from FastAPI/Redis backends to React dashboards and Dockerized Laravel apps.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=TerrenceJohn",
  },

  socials: [
    {
      name: "GitHub",
      icon: FaGithub,
      url: "https://github.com/TerrenceJohn",
      color: "#333",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      url: "https://www.linkedin.com/in/terrence-john-manlapaz-a39378326/",
      color: "#0077B5",
    },
    {
      name: "Email",
      icon: FaEnvelope,
      url: "mailto:terrencemanlapazxx@gmail.com",
      color: "#EA4335",
    },
  ],

  skills: [
    {
      category: "Frontend",
      items: [
        "React.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "Bootstrap",
        "HTML/CSS",
      ],
    },
    {
      category: "Backend & Databases",
      items: ["Python", "FastAPI", "Java", "Laravel", "Node.js", "MySQL", "Redis"],
    },
    {
      category: "Cloud & DevOps",
      items: [
        "Docker",
        "Google Cloud Platform",
        "Cloud Run",
        "Eventarc",
        "AWS",
      ],
    },
    {
      category: "Tools & Networking",
      items: [
        "Git & GitHub",
        "Postman",
        "VS Code",
        "Eclipse",
        "VirtualBox",
        "Cisco Packet Tracer",
      ],
    },
    {
      category: "AI & Security",
      items: [
        "Machine Learning",
        "Generative AI",
        "Large Language Models",
        "Cybersecurity",
        "Technical Support",
      ],
    },
  ],

  education: [
    {
      degree: "B.S. in Computer Science",
      institution: "University of Cabuyao (Pamantasan ng Cabuyao)",
      period: "2023 – June 2027 (Expected)",
      gpa: "1.583",
      awards: ["Dean's Lister", "Candidate for Best Thesis"],
      coursework: [
        "Data Structures and Algorithms",
        "Object-Oriented Programming",
        "Discrete Structures",
        "Information Security",
        "Application and Game Development",
        "Software Engineering",
        "Operating Systems",
      ],
    },
  ],

  experience: [
    {
      title: "Lead Developer",
      company: "Undergraduate Thesis – University of Cabuyao",
      period: "Jan 2026 – Oct 2026",
      description:
        "Led a 4-member team developing SentiRate, an adaptive API rate-limiter and real-time monitoring dashboard.",
      achievements: [
        "Built the backend with Python, FastAPI, and Redis",
        "Built the real-time monitoring frontend with React and TypeScript",
        "Conducted system load testing using Locust, simulating capacity for 5,000 concurrent users",
      ],
    },
    {
      title: "Developer",
      company: "AuraTech (Academic Team Project)",
      period: "Aug 2025 – Dec 2025",
      description:
        "Built a gaming-themed e-commerce platform for tech gadgets with a 5-member academic team.",
      achievements: [
        "Developed the backend architecture and executed database integrations using Laravel and MySQL",
        "Managed codebase maintenance, Docker containerization, and backend feature integration",
      ],
    },
  ],

  projects: [
    {
      title: "SentiRate",
      description:
        "Adaptive API rate-limiter and real-time monitoring dashboard built with a 4-member thesis team, load-tested with Locust for 5,000 concurrent users.",
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop",
      tags: ["Python", "FastAPI", "Redis", "React", "TypeScript", "Locust"],
      github: "https://github.com/TerrenceJohn",
    },
    {
      title: "AuraTech",
      description:
        "Gaming-themed e-commerce platform for tech gadgets featuring Laravel backend architecture, database integrations, and Docker containerization.",
      image:
        "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop",
      tags: ["Laravel", "MySQL", "Docker", "Bootstrap", "JavaScript"],
      github: "https://github.com/TerrenceJohn",
    },
    {
      title: "Cloud-Native Applications",
      description:
        "Built and deployed serverless applications on Google Cloud Platform using Cloud Run and Eventarc for event-driven architectures.",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop",
      tags: ["Google Cloud", "Cloud Run", "Eventarc", "Serverless"],
    },
  ],

  achievements: [
    {
      title: "Dean's Lister & Best Thesis Candidate",
      year: "2026",
      description:
        "Last completed semestral GWA of 1.583 at University of Cabuyao",
    },
    {
      title: "Cloud Computing Expertise",
      year: "2026",
      description:
        "Completed Google Cloud certifications in Cloud Run and Eventarc",
    },
    {
      title: "AI/ML Foundation",
      year: "2026",
      description: "Certified in Generative AI and Large Language Models",
    },
    {
      title: "Cybersecurity Fundamentals",
      year: "2026",
      description: "Completed multiple cybersecurity certifications",
    },
  ],

  certifications: [
    {
      title: "Building Applications with Eventarc on Google Cloud",
      issuer: "Google Cloud",
      date: "Feb 2026",
    },
    {
      title:
        "Developing Applications with Cloud Run on Google Cloud: Fundamentals",
      issuer: "Google Cloud",
      date: "Feb 2026",
    },
    {
      title: "Introduction to Technical Support",
      issuer: "IBM",
      date: "Feb 2026",
    },
    {
      title: "Generative AI Essentials",
      issuer: "Coursera",
      date: "Jan 2026",
    },
    {
      title: "Machine Learning, Artificial Intelligence (AI), and Cybersecurity",
      issuer: "Coursera",
      date: "Jan 2026",
    },
    {
      title: "Generative AI: Introduction and Applications",
      issuer: "IBM",
      date: "Jan 2026",
    },
    {
      title: "Generative AI with Large Language Models",
      issuer: "DeepLearning.AI",
      date: "Jan 2026",
    },
    {
      title: "Introduction to Machine Learning on AWS",
      issuer: "AWS",
      date: "Jan 2026",
    },
    {
      title: "Cybersecurity for Everyone",
      issuer: "University of Maryland",
      date: "Jan 2026",
    },
    {
      title: "Introduction to Cybersecurity Essentials",
      issuer: "IBM",
      date: "Jan 2026",
    },
  ],
};
