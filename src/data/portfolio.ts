/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE TO UPDATE THE SITE.
 *  Every section of the site is generated from this data.
 * ─────────────────────────────────────────────────────────────
 */

export type Link = { label: string; href: string };

export type Experience = {
  role: string;
  company: string;
  location?: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
  link?: Link;
};

export type Project = {
  title: string;
  category: string;
  year: string;
  description: string;
  highlights?: string[];
  stack: string[];
  github?: string;
  live?: string;
  featured?: boolean;
};

export type SkillGroup = { title: string; items: string[] };

export type Education = {
  degree: string;
  school: string;
  period: string;
  score?: string;
  detail?: string;
};

export type Involvement = {
  title: string;
  org: string;
  description: string;
};

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  url?: string;
};

export const profile = {
  name: "Aryan Masurkar",
  role: "Full Stack Developer",
  location: "Mumbai, India",
  email: "aryan220704@gmail.com",
  /** Your deployed URL — used for SEO, sitemap and social previews. Update after deploying. */
  siteUrl: "https://aryanmasurkarportfolio.vercel.app",
  /** Place your PDF in /public and keep this path in sync. */
  resume: "/resume.pdf",
  available: true,
  headline: "I build full-stack apps across machine learning, quantum computing and blockchain.",
  intro:
    "B.Tech Information Technology student at KJ Somaiya College of Engineering, with a minor in AR/VR. I enjoy taking ambitious ideas — quantum models, smart contracts, full-stack web apps — and shipping them as real, usable products.",
  about: [
    "I'm a tech-savvy IT engineering student at KJ Somaiya College of Engineering, Mumbai, pursuing an additional minor in Augmented & Virtual Reality. I like working end to end — from models and smart contracts down to the interface people actually click on.",
    "My final-year project, RiskPredict, compares classical and quantum machine learning for hereditary cancer risk prediction — complete with error mitigation for IBM quantum hardware, 86 automated tests and a research paper. Before that I built an Ethereum DApp as a blockchain intern, and worked in a team building VR simulators in the AR/VR lab.",
    "Outside of code I've designed satellite parts with the Somaiya Space Research Project, helped run security for institute festivals, and volunteered with NGOs teaching children and supporting medical camps. I also swim, train at the gym, and game.",
  ],
  stats: [
    { value: "2", label: "Internships" },
    { value: "94%", label: "Quantum noise error cut" },
    { value: "86", label: "Automated tests shipped" },
  ],
  socials: {
    github: "https://github.com/CodingAryan2204",
    linkedin: "https://www.linkedin.com/in/aryan-masurkar/",
  },
};

export const experience: Experience[] = [
  {
    role: "Blockchain Technology Intern",
    company: "KJ Somaiya College of Engineering",
    location: "Mumbai · Under Prof. Purnima Ahirrao",
    period: "Dec 2025 — Jan 2026",
    summary:
      "Built Message DApp — an on-chain noticeboard on Ethereum's Sepolia testnet that anyone can read or update.",
    highlights: [
      "Wrote and deployed a Solidity smart contract with Hardhat.",
      "Built a React + ethers.js front end that reads without a wallet and posts through MetaMask.",
      "Hosted on Vercel with a beginner's guide, network switching, live transaction status and Etherscan links.",
    ],
    stack: ["Solidity", "Hardhat", "React", "ethers.js", "Vercel"],
    link: { label: "Live demo", href: "https://message-dapp-aryan-3daf.vercel.app/" },
  },
  {
    role: "AR/VR Technology Intern",
    company: "KJ Somaiya College of Engineering",
    location: "Mumbai · Under Prof. Ninad Mehendale",
    period: "May 2024 — Sep 2024",
    summary: "Worked in a team building immersive VR simulators with Unity, VR headsets and a hydraulic motion chair.",
    highlights: [
      "Contributed to a VR Crane Simulator in Unity, synced with a VR motion chair.",
      "Helped build a Meta Quest environment designed to help users overcome acrophobia (fear of heights).",
      "Worked on a Roller Coaster Simulator, using Java to automate the motion chair's hydraulics.",
    ],
    stack: ["Unity", "Meta Quest", "Java", "C#"],
  },
];

export const projects: Project[] = [
  {
    title: "RiskPredict",
    category: "Capstone · Quantum ML",
    year: "2025 — 26",
    description:
      "Hereditary cancer risk prediction from 18 genes, comparing logistic regression, random forest and a 10-qubit quantum kernel SVM — with Monte Carlo uncertainty and explainable outputs.",
    highlights: [
      "Best test AUC of 0.785; quantum model made IBM-hardware-ready",
      "Designed error mitigation that cut quantum noise error by 94%",
      "Privacy-preserving Gemini summaries, PDF report parsing and export",
      "86 automated tests with GitHub Actions CI, plus a research paper",
    ],
    stack: ["Python", "Qiskit", "scikit-learn", "Streamlit", "MongoDB", "Gemini API", "pytest"],
    github: "https://github.com/CodingAryan2204/Quantum-AI-Genetic-Risk-Calculator",
    live: "https://genetic-risk-calculator.streamlit.app/",
    featured: true,
  },
  {
    title: "Message DApp",
    category: "Blockchain",
    year: "2026",
    description:
      "An on-chain noticeboard: a Solidity smart contract on Ethereum Sepolia with a React + ethers.js front end that works with or without a wallet.",
    stack: ["Solidity", "Hardhat", "React", "ethers.js"],
    github: "https://github.com/CodingAryan2204/message_dapp",
    live: "https://message-dapp-aryan-3daf.vercel.app/",
  },
];

export const skills: SkillGroup[] = [
  { title: "Languages", items: ["Python", "Java", "JavaScript", "TypeScript", "Solidity", "SQL", "HTML/CSS"] },
  { title: "AI / ML & Quantum", items: ["scikit-learn", "Qiskit", "Quantum kernel SVM", "Gemini API"] },
  { title: "Web Frameworks", items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Node.js", "Streamlit"] },
  { title: "Blockchain & XR", items: ["Hardhat", "ethers.js", "Ethereum / EVM", "Unity (AR/VR)"] },
  { title: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL"] },
  { title: "Testing & DevOps", items: ["pytest", "GitHub Actions", "Git / GitHub", "Vercel"] },
  { title: "Design & 3D", items: ["Figma", "Blender", "SolidWorks", "AutoCAD", "Canva"] },
];

export const education: Education[] = [
  {
    degree: "B.Tech in Information Technology",
    school: "KJ Somaiya College of Engineering, Mumbai",
    period: "2022 — 2027",
    score: "CGPA 7.10",
    detail: "Minor degree in Augmented Reality & Virtual Reality Technology",
  },
  {
    degree: "Higher Secondary Education (XI – XII)",
    school: "Sathaye College, Vile Parle",
    period: "2020 — 2022",
  },
  {
    degree: "Secondary Education (ICSE)",
    school: "Parle Tilak Vidyalaya, Vile Parle",
    period: "2010 — 2020",
  },
];

export const involvement: Involvement[] = [
  {
    title: "Member",
    org: "Somaiya Space Research Project (SSRP)",
    description: "Designed satellite parts in SolidWorks.",
  },
  {
    title: "Member, Security Council",
    org: "KJSCE",
    description: "Supervised operations and security for major institute events like Skream and Symphony.",
  },
  {
    title: "Social Work Intern",
    org: "VACHA Women's Education & Development Trust",
    description: "Taught Canva classes and assisted with medical camps and blood collection drives.",
  },
  {
    title: "Social Work Intern",
    org: "Sparkling Wings (NGO)",
    description: "Raised funds, taught children, distributed clothes and medicines, and promoted events.",
  },
];

/** Add certifications here — the section appears automatically when this list isn't empty. */
export const certifications: Certification[] = [];

export const navLinks: Link[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
