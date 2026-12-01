export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  description: string;
  detail: string;
  technologies: string[];
  href?: string;
  label?: string;
  number: string;
  visual: string;
}

export const experiences = [
  {
    role: "President",
    organization:
      "Organization for Managing Interns at Pradita University for Scholarship Students",
    period: "September 2026 — September 2027",
    type: "Organization",
  },
  {
    role: "Secretary",
    organization: "Informatics Department Student Association on Campus",
    period: "November 2025 — November 2026",
    type: "Organization",
  },
  {
    role: "Vice President",
    organization:
      "Organization for Managing Interns at Pradita University for Scholarship Students",
    period: "October 2025 — September 2026",
    type: "Organization",
  },
  {
    role: "Fullstack Developer Intern",
    organization: "AirNav Indonesia · IT",
    period: "October 2024 — March 2025",
    type: "Internship",
  },
];

export const skills = [
  "Vue.js",
  "JavaScript",
  "React",
  "Laravel",
  "Tailwind CSS",
  "PHP",
  "Bootstrap",
  "FastAPI",
  "HTML & CSS",
  "Python",
];

export const projects: PortfolioProject[] = [
  {
    slug: "manajemen-data-magang",
    title: "Manajemen Data Magang",
    category: "Web application",
    description:
      "A project for managing internship data, built as a full-stack web application.",
    detail:
      "An internship data management project. Explore the repository for implementation details and the technologies used.",
    technologies: ["Laravel", "PHP"],
    href: "https://github.com/Tsabitah07/manajemen_data_magang",
    label: "GitHub repository",
    number: "01",
    visual: "visual-green",
  },
  {
    slug: "social-projects",
    title: "Social Projects - Kewarganegaraan [Sunyi yang Diusik]",
    category: "Social Projects",
    description:
      "A project for social engagement, focusing on learning and understanding the law in Indonesia using real-life case studies.",
    detail:
      "A project where I contributed as interviewer to the 'Kewarganegaraan [Sunyi yang Diusik]', focusing on learning and understanding the law in indonesia using real life case studies.",
    technologies: ["Google Docs", "Youtube"],
    href: "https://blog-sunyi-yang-di-usik.vercel.app/",
    label: "Visit the project",
    number: "02",
    visual: "visual-red",
  },
  {
    slug: "bima-resto-api",
    title: "Bima Resto API",
    category: "Backend · API",
    description: "A restaurant-focused API project.",
    detail:
      "A backend API project for Bima Resto. Visit the repository to see its source code and implementation.",
    technologies: ["FastAPI", "Python"],
    href: "https://github.com/Tsabitah07/BimaRestoAPI",
    label: "GitHub repository",
    number: "03",
    visual: "visual-peach",
  },
  {
    slug: "bima-resto-frontend",
    title: "Bima Resto",
    category: "Frontend",
    description: "The frontend companion project for the Bima Resto API.",
    detail:
      "A frontend project created alongside the Bima Resto API. Visit the repository to explore its source code.",
    technologies: ["Vue.js", "JavaScript"],
    href: "https://github.com/Tsabitah07/bima-resto-frontend",
    label: "GitHub repository",
    number: "04",
    visual: "visual-lilac",
  },
  {
    slug: "bima-resto-worker",
    title: "Bima Resto Worker",
    category: "Frontend · Worker",
    description: "A worker-facing project in the Bima Resto suite.",
    detail:
      "A worker-facing frontend project in the Bima Resto suite. Visit the repository for source code and implementation details.",
    technologies: ["Vue.js", "JavaScript"],
    href: "https://github.com/Tsabitah07/bima-resto-frontend-worker",
    label: "GitHub repository",
    number: "05",
    visual: "visual-blue",
  },
  {
    slug: "crm-airnav",
    title: "CRM Website",
    category: "Internal project · AirNav",
    description:
      "An internal CRM website project developed during an internship at AirNav.",
    detail:
      "An internal project at AirNav Indonesia. As an internal project, its source code is not publicly available.",
    technologies: ["Fullstack development"],
    label: "Internal project",
    number: "06",
    visual: "visual-ink",
  },
  {
    slug: "auto-absen-airnav",
    title: "Auto Absen AirNav",
    category: "Mobile application",
    description: "An AirNav attendance project available on Google Play.",
    detail:
      "An AirNav attendance-related application. The app is available on Google Play; a direct store link was not provided.",
    technologies: ["Mobile application"],
    label: "Available on Google Play",
    number: "07",
    visual: "visual-yellow",
  },
];

export const languages = [
  { name: "Bahasa Indonesia", level: "Native speaker" },
  { name: "English", level: "Conversational" },
];
