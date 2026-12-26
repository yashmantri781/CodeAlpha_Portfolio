// ============================================================
// portfolioData.js — Centralized configuration for Yash Mantri's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

import oceanPlasticImg from '../assets/projects/ocean-plastic.png';
import plantCareImg from '../assets/projects/plantcare-ai.png';
import railtechImg from '../assets/projects/railtech.png';
import mobiTrackImg from '../assets/projects/mobi-track.png';
import smartIrrigationImg from '../assets/projects/smart-irrigation.png';
import dataCentreImg from '../assets/projects/datacentre-cooling.png';

export const personalInfo = {
  name: "Yash Mantri",
  firstName: "Yash",
  brandName: "Yash Mantri",
  title: "Aspiring Software Engineer | Full Stack Developer | AI Enthusiast",
  location: "Chhatrapati Sambhajinagar, Maharashtra, India",
  phone: "+91 8446457566",
  emails: {
    primary: "yash.mantri24@vit.edu",
  },
  summary:
    "Aspiring Software Engineer and Full Stack Developer pursuing a Bachelor's degree in Information Technology at Vishwakarma Institute of Technology (VIT), Pune. Passionate about Artificial Intelligence, Full Stack Development, IoT, and solving real-world problems through technology. Seeking internship opportunities where I can contribute, learn, and build impactful software products.",
  resumeUrl: "/Yash_Mantri_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/yashmantri241",
  linkedin: "https://www.linkedin.com/in/yash-mantri-5886b3329",
  leetcode: "https://leetcode.com/u/yashmantri241/",
  instagram: null, // Hidden since not provided
};

export const heroContent = {
  greeting: "Hi, I'm Yash Mantri",
  titleHighlight: "Software Engineer & AI Enthusiast",
  subtitle:
    "Information Technology student at VIT Pune. Building scalable full-stack applications, intelligent AI models, and integrated IoT solutions.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:yash.mantri24@vit.edu?subject=Inquiry – Portfolio&body=Hello Yash,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Yash_Mantri_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Yash Mantri</span>, an aspiring software engineer and IT student at <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">VIT Pune</span>. I specialize in designing and engineering smart, functional, and highly optimized applications that blend AI models, full-stack backends, and IoT interfaces to solve tangible, real-world challenges.`,
  techStack: ["React", "Python", "Node.js", "AI & IoT"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured, creative, and highly technical approach to turn ideas into robust full-stack applications.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I start by understanding goals, user requirements, and technical constraints to lay a rock-solid foundation for the project.",
    },
    {
      number: "02",
      title: "Design",
      text: "Crafting clean architecture, intuitive interfaces, and pixel-perfect wireframes that guarantee an engaging and accessible user experience.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building scalable backends, training intelligent models, and integrating responsive frontends using modern tech stacks.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Rigorous testing, performance optimization, and seamless deployment to cloud infrastructure, followed by ongoing support.",
    },
  ],
  endText: "Ready to ship!",
};

// Organized Skills Data for Yash Mantri
export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "C++", level: 90 },
        { name: "Java", level: 85 },
        { name: "Python", level: 92 },
        { name: "JavaScript", level: 88 },
        { name: "SQL", level: 85 },
        { name: "C", level: 80 }
      ]
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "React", level: 88 },
        { name: "Tailwind CSS", level: 90 },
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 90 }
      ]
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 86 },
        { name: "Express.js", level: 85 },
        { name: "Flask", level: 80 }
      ]
    },
    {
      title: "Databases",
      skills: [
        { name: "MySQL", level: 85 },
        { name: "MongoDB", level: 88 },
        { name: "Supabase", level: 82 }
      ]
    },
    {
      title: "Artificial Intelligence",
      skills: [
        { name: "YOLO", level: 90 },
        { name: "OpenCV", level: 88 },
        { name: "TensorFlow & Keras", level: 85 },
        { name: "NumPy & Pandas", level: 92 }
      ]
    },
    {
      title: "Internet of Things",
      skills: [
        { name: "Arduino IDE", level: 90 },
        { name: "Sensor Integration", level: 88 },
        { name: "GPS Integration", level: 85 },
        { name: "Environmental Monitoring", level: 87 }
      ]
    },
    {
      title: "Developer Tools",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "VS Code", level: 95 },
        { name: "Postman", level: 88 },
        { name: "Vercel", level: 85 }
      ]
    },
    {
      title: "Core Computer Science",
      skills: [
        { name: "Data Structures", level: 88 },
        { name: "Algorithms", level: 85 },
        { name: "DBMS", level: 86 },
        { name: "OOP", level: 90 },
        { name: "Software Engineering", level: 84 }
      ]
    }
  ]
};

// Hidden sections set to empty lists or null (dynamic check hides them in UI)
export const contentCreation = null;
export const leadershipList = [];
export const internshipsList = [];

// Soft Skills list tailored to Yash Mantri
export const softSkillsList = [
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex programming tasks and algorithmic problems into clean, logical, and modular pieces." },
  { name: "Team Collaboration", icon: "🤝", desc: "Collaborating with peers on academic and technical projects, building software in sync." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new frameworks like React, Node.js, Supabase, or AI models like YOLO and TensorFlow." },
  { name: "Communication", icon: "💬", desc: "Clear, concise, and structured interactions in team projects, presentations, and technical documentation." },
  { name: "Time Management", icon: "⏰", desc: "Balancing B.E. studies at VIT Pune, coding projects, and learning new AI/IoT technologies." },
  { name: "Creativity", icon: "🎨", desc: "Integrating AI, IoT sensors, and full stack interfaces to design smart systems that solve real-world problems." }
];

export const projects = [
  {
    id: "ocean-plastic",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "Ocean Plastic Monitoring System with IoT",
    category: "IoT & AI / Environmental Monitoring",
    description:
      "Developed an AI and IoT-based environmental monitoring platform capable of detecting floating plastic waste using computer vision while monitoring GPS location, hotspot severity, and environmental data through an interactive dashboard.",
    techTags: [
      "YOLO",
      "OpenCV",
      "Arduino",
      "GPS",
      "Sensor Integration",
      "React",
      "Flask"
    ],
    image: oceanPlasticImg,
    icon: "🌊",
    links: {
      github: null,
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "plantcare-ai",
    number: "02",
    badge: null,
    title: "PlantCare AI",
    category: "Artificial Intelligence / Web App",
    description:
      "Developed an AI-powered plant disease detection system using Transfer Learning for accurate disease classification from leaf images.",
    techTags: ["TensorFlow", "Keras", "Python", "React", "Flask"],
    image: plantCareImg,
    icon: "🌱",
    links: {
      github: "https://github.com/yashmantri241/PlantCare-AI",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "railtech",
    number: "03",
    badge: null,
    title: "RAILTECH",
    category: "Full Stack Development",
    description:
      "Built a full-stack railway reservation system featuring train search, PNR status, ticket booking workflow, and database integration.",
    techTags: ["React", "Node.js", "Express.js", "MySQL", "JavaScript"],
    image: railtechImg,
    icon: "🚆",
    links: {
      github: null,
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "mobi-track",
    number: "04",
    badge: "⚡ Industry Project",
    title: "Mobi Track",
    category: "Industrial IoT / Energy Monitoring",
    description:
      "Developed a digital energy monitoring application for real-time visualization of electrical parameters including voltage, current, and power consumption.",
    techTags: ["IoT", "Arduino", "Sensor Integration", "React", "Node.js"],
    image: mobiTrackImg,
    icon: "📈",
    links: {
      github: null,
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "smart-irrigation",
    number: "05",
    badge: null,
    title: "Smart Irrigation System",
    category: "Internet of Things",
    description:
      "Developed an IoT-enabled irrigation system using soil moisture sensing, automated pump control, and remote monitoring.",
    techTags: ["Arduino", "Soil Moisture Sensors", "Automation", "IoT"],
    image: smartIrrigationImg,
    icon: "💧",
    links: {
      github: null,
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "datacentre-cooling",
    number: "06",
    badge: "🔬 Research Project",
    title: "Data Centre Cooling",
    category: "Research / Thermal Engineering",
    description:
      "Research project reviewing modern energy-efficient cooling techniques including liquid cooling, immersion cooling, and AI-assisted thermal management.",
    techTags: ["Thermal Management", "AI Control", "Energy Efficiency"],
    image: dataCentreImg,
    icon: "❄️",
    links: {
      github: null,
      demo: null,
    },
    isFlagship: false,
  },
];

export const certificates = {
  professional: [
    {
      id: "ibm-full-stack",
      title: "IBM Full Stack Software Developer",
      provider: "IBM",
      platform: "Coursera",
      type: "Professional Certificate",
      issueDate: "November 18, 2026",
      coursesCompleted: 15,
      verificationUrl: "https://coursera.org/verify/professional-cert/KEBCSAANUA46",
      pdfUrl: "/assets/certificates/IBM_Full_Stack_Software_Developer.pdf",
      pdfFileName: "IBM_Full_Stack_Software_Developer.pdf",
      brand: "ibm",
    },
    {
      id: "fintech-specialization",
      title: "FinTech: Finance Industry Transformation and Regulation",
      provider: "Hong Kong University of Science and Technology",
      platform: "Coursera",
      type: "Specialization Certificate",
      issueDate: "October 20, 2026",
      coursesCompleted: 4,
      verificationUrl: "https://coursera.org/verify/specialization/RIB3SMEUFDO3",
      pdfUrl: "/assets/certificates/FinTech_Specialization.pdf",
      pdfFileName: "FinTech_Specialization.pdf",
      brand: "hkust",
    },
    {
      id: "defi-specialization",
      title: "Decentralized Finance (DeFi): The Future of Finance",
      provider: "Duke University",
      platform: "Coursera",
      type: "Specialization Certificate",
      issueDate: "November 18, 2026",
      coursesCompleted: 4,
      verificationUrl: "https://coursera.org/verify/specialization/20D3KDMHXPFG",
      pdfUrl: "/assets/certificates/fintech/Coursera 20D3KDMHXPFG.pdf",
      pdfFileName: "Coursera 20D3KDMHXPFG.pdf",
      brand: "duke",
    },
  ],
  ibmCourses: [
    "Introduction to Software Engineering",
    "Introduction to Cloud Computing",
    "Introduction to HTML, CSS, & JavaScript",
    "Getting Started with Git and GitHub",
    "Developing Front-End Apps with React",
    "Developing Back-End Apps with Node.js and Express",
    "Python for Data Science & AI: Hands-On Development",
    "Build & Deploy AI Applications with Python & Flask",
    "Django Application Development with SQL and Databases",
    "Introduction to Containers with Docker, Kubernetes & OpenShift",
    "Application Development using Microservices and Serverless",
    "Full Stack Application Development Capstone Project",
    "Full Stack Software Developer Assessment",
    "Generative AI: Elevate your Software Development Career",
    "Software Developer Career Guide and Interview Preparation",
  ],
  fintechCourses: {
    hkust: [
      {
        id: "5C5CDW4XPCUP",
        title: "FinTech Foundations and Overview",
        institution: "Hong Kong University of Science and Technology",
        issueDate: "August 14, 2026",
        verificationUrl: "https://coursera.org/verify/5C5CDW4XPCUP",
        pdfUrl: "/assets/certificates/fintech/Coursera 5C5CDW4XPCUP.pdf",
        pdfFileName: "Coursera 5C5CDW4XPCUP.pdf",
      },
      {
        id: "SGG6836AM3Y5",
        title: "FinTech Security and Regulation (RegTech)",
        institution: "Hong Kong University of Science and Technology",
        issueDate: "September 9, 2026",
        verificationUrl: "https://coursera.org/verify/SGG6836AM3Y5",
        pdfUrl: "/assets/certificates/fintech/Coursera SGG6836AM3Y5.pdf",
        pdfFileName: "Coursera SGG6836AM3Y5.pdf",
      },
      {
        id: "TGRLSXYVTYMH",
        title: "FinTech Risk Management",
        institution: "Hong Kong University of Science and Technology",
        issueDate: "September 29, 2026",
        verificationUrl: "https://coursera.org/verify/TGRLSXYVTYMH",
        pdfUrl: "/assets/certificates/fintech/Coursera TGRLSXYVTYMH.pdf",
        pdfFileName: "Coursera TGRLSXYVTYMH.pdf",
      },
      {
        id: "T8SG7NDKOMD3",
        title: "FinTech Disruptive Innovation: Implications for Society",
        institution: "Hong Kong University of Science and Technology",
        issueDate: "October 20, 2026",
        verificationUrl: "https://coursera.org/verify/T8SG7NDKOMD3",
        pdfUrl: "/assets/certificates/fintech/Coursera T8SG7NDKOMD3.pdf",
        pdfFileName: "Coursera T8SG7NDKOMD3.pdf",
      },
    ],
    defi: [
      {
        id: "8NEKDQM8Q435",
        title: "Decentralized Finance (DeFi) Infrastructure",
        institution: "Duke University",
        issueDate: "November 18, 2026",
        verificationUrl: "https://coursera.org/verify/8NEKDQM8Q435",
        pdfUrl: "/assets/certificates/fintech/Coursera 8NEKDQM8Q435.pdf",
        pdfFileName: "Coursera 8NEKDQM8Q435.pdf",
      },
      {
        id: "2DHVHWIS0TXU",
        title: "Decentralized Finance (DeFi) Primitives",
        institution: "Duke University",
        issueDate: "November 18, 2026",
        verificationUrl: "https://coursera.org/verify/2DHVHWIS0TXU",
        pdfUrl: "/assets/certificates/fintech/Coursera 2DHVHWIS0TXU.pdf",
        pdfFileName: "Coursera 2DHVHWIS0TXU.pdf",
      },
      {
        id: "F5FN1NJXD2P3",
        title: "Decentralized Finance (DeFi) Deep Dive",
        institution: "Duke University",
        issueDate: "November 18, 2026",
        verificationUrl: "https://coursera.org/verify/F5FN1NJXD2P3",
        pdfUrl: "/assets/certificates/fintech/Coursera F5FN1NJXD2P3.pdf",
        pdfFileName: "Coursera F5FN1NJXD2P3.pdf",
      },
      {
        id: "Z7RFRIC8LJDN",
        title: "Decentralized Finance (DeFi) Opportunities and Risks",
        institution: "Duke University",
        issueDate: "November 18, 2026",
        verificationUrl: "https://coursera.org/verify/Z7RFRIC8LJDN",
        pdfUrl: "/assets/certificates/fintech/Coursera Z7RFRIC8LJDN.pdf",
        pdfFileName: "Coursera Z7RFRIC8LJDN.pdf",
      },
    ],
    standalone: [
      {
        id: "CP0KC1DT7D3E",
        title: "FinTech Law and Policy",
        institution: "Duke University",
        issueDate: "November 18, 2026",
        verificationUrl: "https://coursera.org/verify/CP0KC1DT7D3E",
        pdfUrl: "/assets/certificates/fintech/Coursera CP0KC1DT7D3E.pdf",
        pdfFileName: "Coursera CP0KC1DT7D3E.pdf",
      },
    ],
  },
  featured: [
    {
      name: "Microsoft Career Essentials in Generative AI",
      issuer: "Microsoft",
      icon: "🤖",
    },
    {
      name: "C Programming",
      issuer: "Infosys Springboard",
      icon: "💻",
    },
    {
      name: "Responsive Web Development",
      issuer: "Infosys Springboard",
      icon: "📱",
    },
    {
      name: "Introduction to Artificial Intelligence",
      issuer: "Infosys Springboard",
      icon: "🤖",
    },
    {
      name: "Introduction to Deep Learning",
      issuer: "Infosys Springboard",
      icon: "🧠",
    },
    {
      name: "Node.js",
      issuer: "Infosys Springboard",
      icon: "🟢",
    },
    {
      name: "Digital Application Fundamentals",
      issuer: "FutureSkills Prime",
      icon: "📊",
    },
  ],
};

export const education = {
  degree: "Bachelor of Engineering – Information Technology",
  institution: "Vishwakarma Institute of Technology (VIT), Pune",
  cgpa: "8.19",
  graduation: "2028",
  currentYear: "Third Year",
};

export const footerContent = {
  taglines: [
    "Software Engineering & Full Stack Dev",
    "React · Node.js · AI · IoT Solutions",
    "Impactful Real-world Systems",
  ],
  credential: "B.E. IT (VIT Pune) · CGPA 8.19",
  copyright: `© ${new Date().getFullYear()} Yash Mantri | Built with React`,
};

// EmailJS Configuration
// Will read directly from environment variables in Vite (starting with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
