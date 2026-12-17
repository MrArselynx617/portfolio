// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "John Michael Francisco",
  shortName: "John Michael",
  initials: "JMF",
  headline: "Computer Engineer building software, embedded systems and reliable data",
  location: "Rizal, Philippines",
  email: "johnmichaelolegario@gmail.com",
  cvPath: "/John-Michael-Francisco-CV.pdf",
  summary:
    "Computer Engineering graduate (Cum Laude) with hands-on experience in software development, system analysis and hardware–software integration. I've built projects in agricultural automation, imaging systems and AI-assisted applications, and I now keep data and processes accurate as a QA Specialist.",
  stats: [
    { value: "Cum Laude", label: "BS Computer Engineering" },
    { value: "1.397", label: "General weighted average" },
    { value: "9", label: "Projects built" },
    { value: "9", label: "TESDA & Cisco courses" },
  ],
};

// Add JobStreet / Indeed here when ready: { label: "JobStreet", href: "https://..." , icon: "jobstreet" }
export type SocialIcon = "linkedin" | "github" | "facebook" | "instagram" | "email" | "jobstreet" | "indeed";

export const socials: { label: string; href: string; icon: SocialIcon; handle: string }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/john-michael-francisco/", icon: "linkedin", handle: "john-michael-francisco" },
  { label: "GitHub", href: "https://github.com/MrArselynx617", icon: "github", handle: "MrArselynx617" },
  { label: "Facebook", href: "https://www.facebook.com/share/1KxZexV3fE/", icon: "facebook", handle: "John Michael" },
  { label: "Instagram", href: "https://www.instagram.com/_jmyawn._/", icon: "instagram", handle: "_jmyawn._" },
  { label: "Email", href: "mailto:johnmichaelolegario@gmail.com", icon: "email", handle: "johnmichaelolegario@gmail.com" },
];

export const experience = [
  {
    role: "Quality Assurance Specialist",
    company: "1Life Inc.",
    place: "Prime Mobility, Quezon City",
    period: "Aug 2026 – Present",
    current: true,
    points: [
      "Ensure the accuracy, completeness, consistency and reliability of organizational data, reports and operational processes.",
      "Run scheduled and random audits; validate reports, dashboards, datasets and other deliverables before release, and find data quality issues across systems and spreadsheets.",
      "Work with other departments to investigate discrepancies, maintain workflow documentation, recommend corrective actions, prepare audit reports and track issue resolution.",
      "Lead oversight and workflow quality for Return-to-Hospital (RTH) transactions from PhilHealth.",
    ],
    tags: ["Data validation", "Auditing", "Process improvement", "Documentation"],
  },
  {
    role: "TV Media Logger & Graphic Plug Creation Assistant",
    company: "TAP Digital Media Ventures Corp.",
    place: "Mandaluyong City · On-site",
    period: "Jun – Aug 2025",
    current: false,
    points: [
      "Supervised and maintained continuous broadcasting across 11 active channels, sustaining full system uptime for daily programming.",
      "Worked with technical and operations teams to diagnose and resolve real-time feed issues, reducing transmission disruptions.",
      "Organized and reviewed daily broadcast schedules and records, improving reporting accuracy and workflow.",
      "Helped develop and refine graphic plugs for faster TV advertisement creation through editing, critique and revision.",
      "Built the intern project Xplicit, an AI-assisted tool that detects profanity in video and audio using speech transcription and keyword filtering.",
    ],
    tags: ["Broadcast operations", "Video editing", "Python", "Speech-to-text"],
  },
];

export type ProjectCategory = "AI & Vision" | "Embedded & Robotics" | "Networking";

export const projects: { name: string; category: ProjectCategory; description: string; tech: string[] }[] = [
  {
    name: "InfraBlue",
    category: "Embedded & Robotics",
    description: "Agricultural imaging and crop-health monitoring system that tells healthy and unhealthy crops apart for vegetation mapping and analysis.",
    tech: ["Imaging", "Raspberry Pi", "Python"],
  },
  {
    name: "Xplicit",
    category: "AI & Vision",
    description: "AI-powered application that scans video and audio for profanity using speech transcription and keyword filtering.",
    tech: ["Python", "Speech recognition", "NLP"],
  },
  {
    name: "Heliotrophotovoltaic",
    category: "Embedded & Robotics",
    description: "360° solar tracker that follows the sun to improve energy collection, with environmental sensors for real-time monitoring.",
    tech: ["Arduino", "Sensors", "IoT"],
  },
  {
    name: "Air Canvas",
    category: "AI & Vision",
    description: "Draw in the air: real-time virtual drawing through hand tracking and gesture recognition.",
    tech: ["Python", "OpenCV", "Hand tracking"],
  },
  {
    name: "Fire Detector",
    category: "AI & Vision",
    description: "Camera-based system that identifies fire incidents in real time.",
    tech: ["Python", "Computer vision"],
  },
  {
    name: "Face & Hand Sign Recognition",
    category: "AI & Vision",
    description: "Facial recognition plus real-time recognition of hand-sign letters.",
    tech: ["Python", "Computer vision", "ML"],
  },
  {
    name: "SumoBot",
    category: "Embedded & Robotics",
    description: "Autonomous competition robot, engineered and calibrated across hardware and software for robotic combat.",
    tech: ["Arduino", "C++", "Motor control"],
  },
  {
    name: "Line Following Robot",
    category: "Embedded & Robotics",
    description: "Autonomous robot that tracks designated paths using sensor and camera-based navigation.",
    tech: ["Arduino", "IR sensors", "C++"],
  },
  {
    name: "Network Feasibility Study",
    category: "Networking",
    description: "High-level network design and feasibility analysis covering infrastructure planning, connectivity and architecture documentation.",
    tech: ["Network design", "Documentation"],
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "C++", "Java", "VB.NET"] },
  { group: "Embedded & IoT", items: ["Arduino UNO", "ESP32", "Raspberry Pi", "IoT prototyping"] },
  { group: "AI & Vision", items: ["Machine learning", "Computer vision", "System integration"] },
  { group: "Tools", items: ["Arduino IDE", "Tinkercad", "AutoCAD", "Google Colab", "Excel", "Word", "PowerPoint"] },
  { group: "Specialties", items: ["Embedded systems", "Networking", "Technical documentation", "Quality assurance"] },
];

export const education = {
  school: "Colegio de Montalban",
  degree: "BS Computer Engineering",
  period: "2022 – 2026",
  honor: "Cum Laude · GWA 1.397",
};

export const certifications = [
  { title: "6 e-TESDA courses", detail: "Computer networking, CSS, digital literacy, careers and Microsoft cybersecurity" },
  { title: "3 Cisco Networking Academy courses", detail: "Internet of Things, digital safety and digital security awareness, with OpenEDG" },
];
