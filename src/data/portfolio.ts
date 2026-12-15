import internshipImage1 from "@/assets/image/manajemen-magang/1.png";
import internshipImage2 from "@/assets/image/manajemen-magang/2.png";
import internshipImage3 from "@/assets/image/manajemen-magang/3.png";
import internshipImage4 from "@/assets/image/manajemen-magang/4.png";
import internshipImage5 from "@/assets/image/manajemen-magang/5.png";

import sunyiImage1 from "@/assets/image/kewarganegaraan/1.png";
import sunyiImage2 from "@/assets/image/kewarganegaraan/2.png";
import sunyiImage3 from "@/assets/image/kewarganegaraan/3.png";

import himtikaImage1 from "@/assets/image/himtika/logo.jpeg";
import himtikaImage2 from "@/assets/image/himtika/1.jpg";
import himtikaImage3 from "@/assets/image/himtika/2.jpg";
import himtikaImage4 from "@/assets/image/himtika/3.jpg";
import himtikaImage5 from "@/assets/image/himtika/4.jpg";

import bimaImage1 from "@/assets/image/bima-resto/landing-page.png";
import bimaImage2 from "@/assets/image/bima-resto/booking-page.png";
import bimaImage3 from "@/assets/image/bima-resto/profile-page.png";

import crmImage1 from "@/assets/image/crm-website/dashboard.png";
import crmImage2 from "@/assets/image/crm-website/profile.png";
import crmImage3 from "@/assets/image/crm-website/auth.jpg";
import crmImage4 from "@/assets/image/crm-website/img.png";

import absenImage1 from "@/assets/image/m-chain/1.png";

import ruscareImage1 from "@/assets/image/ruscare/landing-page.png";
import ruscareImage2 from "@/assets/image/ruscare/dashboard-utama.png";
import ruscareImage3 from "@/assets/image/ruscare/dashboard-konsultasi.png";
import ruscareImage4 from "@/assets/image/ruscare/dashboard-profil.png";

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
  images?: string[];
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
  {
    name: "Vue.js",
    url: "https://vuejs.org/",
    icons: ["vuejs/vuejs-original"],
  },
  {
    name: "JavaScript",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    icons: ["javascript/javascript-original"],
  },
  {
    name: "React",
    url: "https://react.dev/",
    icons: ["react/react-original"],
  },
  {
    name: "Laravel",
    url: "https://laravel.com/",
    icons: ["laravel/laravel-original"],
  },
  {
    name: "Tailwind CSS",
    url: "https://tailwindcss.com/",
    icons: ["tailwindcss/tailwindcss-original"],
  },
  {
    name: "PHP",
    url: "https://www.php.net/",
    icons: ["php/php-original"],
  },
  {
    name: "Bootstrap",
    url: "https://getbootstrap.com/",
    icons: ["bootstrap/bootstrap-original"],
  },
  {
    name: "FastAPI",
    url: "https://fastapi.tiangolo.com/",
    icons: ["fastapi/fastapi-original"],
  },
  {
    name: "HTML & CSS",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    icons: ["html5/html5-original", "css3/css3-original"],
  },
  {
    name: "Python",
    url: "https://www.python.org/",
    icons: ["python/python-original"],
  },
];

export const projects: PortfolioProject[] = [
  {
    slug: "ruang-magang",
    title: "Ruang Magang",
    category: "Web application",
    description:
      "A project for managing internship data, built as a full-stack web application.",
    detail:
      "An internship data management project. Explore the repository for implementation details and the technologies used.",
    technologies: ["Laravel", "PHP"],
    href: "https://manajemen-data-magang-f2ss.vercel.app/",
    label: "Visit the project",
    number: "01",
    visual: "visual-green",
    images: [
      internshipImage1,
      internshipImage2,
      internshipImage3,
      internshipImage4,
      internshipImage5,
    ],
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
    images: [sunyiImage1, sunyiImage2, sunyiImage3],
  },
  {
    slug: "informatic-student-assosiation-seminar-workshop",
    title: "Secretary in Informatic Student Association Seminar & Workshop",
    category: "Organization",
    description:
      "A seminar and workshop project from the Informatic Student Association at Pradita University",
    detail:
      "A seminar and workshop project from the Informatic Student Association at Pradita University. Some of the events were held in collaboration with external organizations, while others were organized internally. As a secretary, I was responsible for managing the event's documentation and ensuring smooth communication between the organizing committee, participants and collaborators.",
    technologies: ["Event management", "Documentation"],
    href: "https://www.instagram.com/himtika.pradita?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw==",
    label: "Visit IG Account",
    number: "03",
    visual: "visual-yellow",
    images: [
      himtikaImage1,
      himtikaImage2,
      himtikaImage3,
      himtikaImage4,
      himtikaImage5,
    ],
  },
  {
    slug: "bima-resto",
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
    images: [bimaImage1, bimaImage2, bimaImage3],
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
    number: "05",
    visual: "visual-white",
    images: [crmImage4, crmImage1, crmImage2, crmImage3],
  },
  {
    slug: "auto-absen-airnav",
    title: "M-Chain [ AirNav Attendance Application ]",
    category: "Mobile application",
    description: "An AirNav attendance project available on Google Play.",
    detail:
      "An AirNav attendance-related application. The app is available on Google Play; a direct store link was not provided.",
    technologies: ["Mobile application"],
    label: "Available on Google Play",
    href: "https://play.google.com/store/apps/details?id=com.airnavindonesia.mchain&pcampaignid=web_share",
    number: "06",
    visual: "visual-white",
    images: [crmImage4, absenImage1],
  },
  {
    slug: "ruscare-website",
    title: "Ruscare Website",
    category: "Website",
    description:
      "A website to schedule counseling sessions with school counselors in SMK Raden Umar Said, Kudus.",
    detail:
      "A website to schedule counseling sessions with school counselors in SMK Raden Umar Said, Kudus. The website is currently under development and not yet publicly available.",
    technologies: ["Next.js", "Tailwind CSS", "Laravel", "PHP", "MySQL"],
    href: "https://ruscare.vercel.app/",
    label: "Under Hold",
    number: "07",
    visual: "visual-blue",
    images: [ruscareImage1, ruscareImage2, ruscareImage3, ruscareImage4],
  },
];

export const languages = [
  { name: "Bahasa Indonesia", level: "Native speaker" },
  { name: "English", level: "Conversational" },
];
