import {
  SiZapier,
  SiGooglesheets,
  SiGoogledrive,
  SiGmail,
  SiN8N,
} from "react-icons/si";
import { FaSlack, FaRobot, FaSearch, FaGlobe, FaFunnelDollar, FaHandshake, FaUserTie } from "react-icons/fa";
import { TbAutomation } from "react-icons/tb";

export const projects = [
  {
    id: 1,
    img: "/img/projects/florish.jpg",
    title: "Florish Inventory System with POS",
    description: "Our capstone project was developed for a grocery store, focusing on streamlining daily operations. It features a comprehensive inventory management system that tracks stock levels, product details, and supplier information in real time. Additionally, it includes a Point of Sale (POS) system, enabling efficient checkout, sales tracking, and reporting to enhance overall store management.",
    link: "https://capstone-inventory-with-pos.vercel.app/",
    github: "https://github.com/janninobaoc/capstone-inventory-with-pos",
    techStack: ["VueJs", "Laravel", "TailwindCss", "MySQL"],
    features: ["Manage and track grocery inventory efficiently.",
      "Real-time stock updates and notifications for low inventory.",
      "User-friendly POS system for quick and accurate sales processing.",
      "View weekly, monthly, and annual earnings through an interactive dashboard.",
      "Secure user authentication and role-based access control for staff management.",
      "Scan products for quick and accurate purchase processing.",
    ],
  },
  {
    id: 2,
    img: "/img/projects/pickle-court.png",
    title: "Pickle Court",
    description: "PickleCourt is an online pickleball court booking system that allows users to browse courts, make reservations, and manage their bookings. It also provides an admin dashboard for managing courts, monitoring reservations, and overseeing customer information.",
    link: "https://pickle-court-psi.vercel.app/",
    github: "https://github.com/janninobaoc/pickle-court",
    techStack: ["NextJs", "Laravel", "TailwindCss", "MySQL"],
    features: [
      "Court Browsing – Explore available courts and view their details.",
      "Online Booking – Reserve courts based on preferred dates and times.",
      "Booking Management – View and manage personal reservations.",
      "User Authentication – Secure registration and login.",
      "Admin Dashboard – Manage courts, bookings, and customer records.",
      "Booking Status Tracking – Monitor pending, confirmed, and cancelled reservations.",
    ],
  },
  {
    id: 3,
    img: "/img/projects/portfolio.png",
    title: "My Portfolio Website",
    description: "My portfolio is built using the Next.js frontend framework, with Supabase as the backend database to enable seamless data management and real-time functionality. It showcases my projects and skills in web development, providing an interactive and dynamic user experience. The project also demonstrates my ability to integrate modern technologies effectively in a full-stack application.",
    link: "https://jan-nino-baoc.vercel.app/",
    github: "https://github.com/janninobaoc/JN-NextJs-Portfolio",
    techStack: ["NextJs", "TailwindCss"],
    features: ["Fully responsive design optimized for all devices.",
      "Integrated Supabase database connection for dynamic data handling.",
    ],
  },
  {
    id: 4,
    img: "/img/projects/takrawista.png",
    title: "Takrawista",
    description: "A website showcasing my journey as a Sepak Takraw player, highlighting the beauty and excitement of the sport. It features videos of my idols and memorable moments that inspire my own performance. The site combines personal storytelling with engaging media to celebrate the sport and its community.",
    link: "https://janninobaoc.github.io/takrawista.github.io/",
    github: "https://github.com/janninobaoc/takrawista.github.io",
    techStack: ["HTML",
      "CSS",
      "Javascript"],
    features: [
      "The website features a complete player profile that highlights my background, achievements, and journey in Sepak Takraw.",
      "A visual gallery showcases images and media related to my matches, training, and accomplishments.",
      "The site includes sections that present my experiences, projects, and involvement in the sport.",
    ],
  },
];

export const certificates = [
  { id: 14, name: "Certificate Fourteen", img: "/img/certificates/certificate-13.jpg" },
  { id: 7, name: "Certificate Seven", img: "/img/certificates/certificate-6.jpg" },
  { id: 8, name: "Certificate Eight", img: "/img/certificates/certificate-7.jpg" },
  { id: 9, name: "Certificate Nine", img: "/img/certificates/certificate-8.jpg" },
  { id: 10, name: "Certificate Ten", img: "/img/certificates/certificate-9.jpg" },
  { id: 11, name: "Certificate Eleven", img: "/img/certificates/certificate-10.jpg" },
  { id: 12, name: "Certificate Twelve", img: "/img/certificates/certificate-11.jpg" },
  { id: 13, name: "Certificate Thirteen", img: "/img/certificates/certificate-12.jpg" },
  { id: 6, name: "Certificate Six", img: "/img/certificates/certificate-5.jpg" },
  { id: 1, name: "Certificate One", img: "/img/certificates/certificate.jpg" },
  { id: 2, name: "Certificate Two", img: "/img/certificates/certificate-1.jpg" },
  { id: 3, name: "Certificate Three", img: "/img/certificates/certificate-2.jpg" },
  { id: 4, name: "Certificate Four", img: "/img/certificates/certificate-3.jpg" },
  { id: 5, name: "Certificate Five", img: "/img/certificates/certificate-4.jpg" },
];

export const techStacks = [
  { icon: "/svg/html.svg", language: "HTML" },
  { icon: "/svg/css.svg", language: "CSS" },
  { icon: "/svg/javascript.svg", language: "JavaScript" },
  { icon: "/svg/tailwind.svg", language: "Tailwind CSS" },
  { icon: "/svg/reactjs.svg", language: "ReactJS" },
  { icon: "/svg/nextjs.svg", language: "NextJs" },
  { icon: "/svg/vuejs.svg", language: "VueJs" },
  { icon: "/svg/laravel.svg", language: "Laravel" },
  { icon: "/svg/mysql.svg", language: "MySQL" },
  { icon: "/svg/java.svg", language: "Java" },
  { icon: "/svg/selenium.svg", language: "Selenium" },
  { icon: "/svg/wordpress.svg", language: "Wordpress" },
  { icon: "/svg/git.svg", language: "Git" },
  { icon: "/svg/github.svg", language: "Github" },
  { icon: "/svg/vercel.svg", language: "Vercel" },
  { icon: "/svg/supabase.svg", language: "Supabase" },
  { icon: "/svg/railway.svg", language: "Railway" },
];

export const educationHistory = [
  {
    id: 1,
    institution: "University of San Carlos Talamban Campus",
    qualification: "Certificate in Computer Technology",
    startDate: "August 2021",
    endDate: "December 2023",
    location: "Talamban, Cebu City, Philippines",
    description: "Completed a certificate program in Computer Technology, gaining foundational knowledge and practical skills in computer systems, programming, and technology applications.",
  },
  {
    id: 2,
    institution: "Passerelles Numériques Philippines",
    qualification: "Non Governmental Organization (NGO) Scholarship Program",
    startDate: "August 2021",
    endDate: "December 2023",
    location: "Nasipit Road, Talamban, Cebu City, Philippines",
    description: "Participated in a scholarship program offered by Passerelles Numériques Philippines, focusing on digital skills development and providing opportunities for underprivileged youth to pursue careers in technology.",
  },
];

export const workExperiences = [
  {
    id: 1,
    company: "Chronostep Inc.",
    position: "Software Engineer",
    startDate: "February 2024",
    endDate: "October 2026",
    location: "Gagfa Building, F. Cabahug St, Cebu City, Philippines",
    employmentType: "Full-time",
    responsibilities: [
      "Developed and maintained full-stack applications using Laravel, PHP, Next.js, and JavaScript.",
      "Built REST APIs, managed MySQL databases, and created responsive interfaces using Tailwind CSS.",
      "Customized WordPress websites, resolved application issues, and collaborated with the team to deliver enhancements.",
    ],
    technologies: ["Laravel", "Next.js", "TailwindCss", "MySQL", "Wordpress", "Git", "Github", "PHP", "JavaScript", "HTML", "CSS"],
  },
  {
    id: 2,
    company: "Chronostep Inc.",
    position: "Backend Developer Intern",
    startDate: "August 2023",
    endDate: "November 2023",
    location: "Gagfa Building, F. Cabahug St, Cebu City, Philippines",
    employmentType: "Internship",
    responsibilities: [
      "Developed backend functionality for two internal web applications, including CRUD operations and database integration.",
      "Implemented API endpoints, supported application workflows, and resolved issues in collaboration with the development team.",
    ],
    technologies: ["Laravel", "Next.js", "TailwindCss", "MySQL", "Wordpress", "Git", "Github", "PHP", "JavaScript", "HTML", "CSS"],
  },
  {
    id: 3,
    company: "TrustArc",
    position: "Automation QA Intern",
    startDate: "March 2023",
    endDate: "July 2023",
    location: "Ayala Center Cebu, Cebu City, Philippines",
    employmentType: "Internship",
    responsibilities: [
      "Designed and executed automated and functional test cases to validate application features.",
      "Identified defects and supported issue tracking and quality assurance activities during development.",
    ],
    technologies: ["Laravel", "Next.js", "TailwindCss", "MySQL", "Wordpress", "Git", "Github", "PHP", "JavaScript", "HTML", "CSS"],
  },
];

export const categories = [
  {
    title: "GoHighLevel (GHL)",
    description: "CRM, funnels, pipelines, and business automation.",
    badges: ["CRM", "Funnels", "Pipelines"],
    icon: FaFunnelDollar,
  },
  {
    title: "n8n Automation",
    description: "Workflow automation and app integrations.",
    badges: ["Workflows", "Integrations", "Automation"],
    icon: SiN8N,
  },
  {
    title: "Zapier Automation",
    description: "App integrations, triggers, and automated workflows.",
    badges: ["Zapier", "Integration", "Automation"],
    icon: SiZapier,
  },
];

export const automation_projects = [
  {
    title: "ABC Dental Clinic – New Lead Automation",
    description: "Demo CRM lead management automation built with GoHighLevel for a dental clinic. Configured a CRM pipeline to organize incoming leads and automatically create new opportunities in the New Lead stage, demonstrating how workflow automation can streamline lead tracking and sales pipeline management.",
    category: "Personal Automation Project",
    badges: [
      { name: "GoHighLevel", icon: FaFunnelDollar },
      { name: "CRM", icon: FaHandshake },
      { name: "Lead Management", icon: FaUserTie },
      { name: "Workflow Automation", icon: TbAutomation },
    ],
    video: "/videos/abc-dental-clinic-ghl.mp4",
  },
  {
    title: "Application Follow-up Assistant",
    description: "Automated job application follow-up workflow built with Zapier. Monitors application status changes in Google Sheets, waits 5 days after an application is marked as applied, and checks the latest application status to prevent duplicate follow-ups. Creates personalized follow-up email drafts in Gmail for manual review and sending.",
    category: "Personal Automation Project",
    badges: [
      { name: "Zapier", icon: SiZapier },
      { name: "OpenAI", icon: FaRobot },
      { name: "Google Sheets", icon: SiGooglesheets },
      { name: "Gmail", icon: SiGmail },
    ],
    image: "/img/projects/application-folllow-up-zap.png",
  },
  {
    title: "AI-Powered Job Search & ATS Resume Assistant",
    description: "Automated job discovery and resume tailoring workflow built with Zapier. Searches JobStreet Philippines for relevant software development opportunities, verifies job requirements and posting dates, and uses AI to generate ATS-friendly resumes tailored to each position. Saves verified job listings and tailored resumes to Google Sheets for application tracking.",
    category: "Personal Automation Project",
    badges: [
      { name: "Zapier", icon: SiZapier },
      { name: "Slack", icon: FaSlack },
      { name: "OpenAI", icon: FaRobot },
      { name: "Google Sheets", icon: SiGooglesheets },
      { name: "Google Drive", icon: SiGoogledrive },
      { name: "Web Search", icon: FaSearch },
      { name: "Web Scraping", icon: FaGlobe },
    ],
    video: "/videos/job-search-zap.mp4",
  },
];

export const expertise = [
    {
        title: "Web Development",
        text: "Responsive web applications and online systems using PHP, Laravel, JavaScript and Next.js, from interface to testing and deployment.",
    },
    {
        title: "API & System Integration",
        text: "Connecting applications through REST APIs, with backend development and database management to keep data flowing between systems.",
    },
    {
        title: "Workflow Automation",
        text: "Automated flows with Zapier and n8n for form intake, data syncing and notifications, reducing manual work.",
    },
    {
        title: "AI Automation",
        text: "AI-assisted workflows for tasks such as job search and ATS-friendly resume tailoring, with results saved for tracking.",
    },
    {
        title: "CRM & Funnels",
        text: "Exploring GoHighLevel for CRM setup, sales pipelines, funnels and business automation.",
    },
    {
        title: "Quality Assurance",
        text: "Functional and automation testing, defect tracking and checks that keep applications reliable before release.",
    },
];

