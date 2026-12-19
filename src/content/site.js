// Everything personal lives here. Edit this file to update the whole site.

// The site's main address. Used for link previews (LinkedIn, WhatsApp) and the sitemap.
export const siteUrl = "https://www.abiralshrestha.info.np";

export const profile = {
  name: "Abiral Shrestha",
  short: "abiral",
  role: "Full-Stack Developer",
  tagline: "Computer Engineering graduate building calm, useful things for the web.",
  location: "Pokhara, Nepal",
  timezone: "Asia/Kathmandu",
  email: "iamabiral007@gmail.com",
  resume: "/resume/Abiral_Shrestha_Resume.pdf",
  openToWork: true,
  // Paths in /public. Set to null to show a placeholder.
  portrait: "/images/profile/portrait.jpg",
  casual: "/images/profile/casual.jpg",
};

// Add more profiles here. Entries with href: null are hidden.
export const socials = [
  { label: "GitHub", handle: "abrl7", href: "https://github.com/abrl7" },
  { label: "LinkedIn", handle: "abiral-shrestha", href: "https://www.linkedin.com/in/abiral-shrestha-333b58414" },
  { label: "Email", handle: "iamabiral007@gmail.com", href: "mailto:iamabiral007@gmail.com" },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { value: 3.7, decimals: 1, suffix: "", label: "GPA / 4.0", note: "B.E. Computer Engineering, Pokhara University" },
  { value: 90, prefix: "~", suffix: "%", label: "Faster seat planning", note: "Constraint-based exam seat allocation vs manual" },
  { value: 5, suffix: "", label: "Projects built", note: "Full-stack apps, a business site and an ML system" },
  { value: 4, suffix: " yrs", label: "Of engineering", note: "2022 – 2026, from first program to shipped apps" },
];

export const education = [
  {
    years: "2022 – 2026",
    title: "B.E. Computer Engineering",
    school: "Pokhara University, School of Engineering",
    place: "Pokhara",
    grade: "GPA 3.7 / 4.0",
    status: "Completed",
    note: "Group projects included a constraint-based exam seating system and a real-time classroom monitoring system using deep learning.",
  },
  {
    years: "2019 – 2021",
    title: "Higher Secondary (+2), Mathematics",
    school: "Sagarmatha Higher Secondary School",
    place: "",
    grade: "GPA 3.71",
    status: "Completed",
    note: "Majored in Mathematics, the foundation for algorithms and engineering coursework.",
  },
  {
    years: "2018 – 2019",
    title: "Secondary School (SEE)",
    school: "Sainik Awasiya Mahavidhyalaya",
    place: "Pokhara",
    grade: "GPA 3.85",
    status: "Completed",
    note: "",
  },
];

export const skills = {
  Frontend: ["React", "Next.js", "JavaScript", "HTML5", "CSS", "Tailwind CSS", "Responsive design"],
  Backend: ["Node.js", "Express.js", "REST APIs", "NextAuth", "MERN stack"],
  Data: ["MongoDB", "Mongoose", "PostgreSQL"],
  "ML & Data": ["Python", "NumPy", "Pandas", "YOLOv8", "DeepSORT", "CNNs"],
  Tools: ["Git", "GitHub", "VS Code", "Vercel", "Cloudinary"],
};

export const softSkills = ["Problem solving", "Communication", "Time management", "Adaptability", "Quick learning"];

export const focusAreas = [
  { title: "Full-stack web apps", body: "From database schema to deployed UI: Next.js, Node, Express and MongoDB, shipped on Vercel." },
  { title: "Clean, responsive UI", body: "Interfaces that stay clear on every screen size, with Tailwind and well-structured React components." },
  { title: "Applied ML", body: "Computer vision in practice: detection, tracking and activity recognition with YOLOv8, DeepSORT and R2Plus1D." },
  { title: "Real-world problems", body: "Software for actual users: a local furniture business, university exam planning, everyday tools." },
];

export const faq = [
  { q: "Are you open to full-time roles?", a: "Yes. I'm looking for software or full-stack developer roles, on-site in Nepal or remote." },
  { q: "What stack are you most comfortable with?", a: "The MERN stack and Next.js: React with Tailwind on the front, Node/Express and MongoDB on the back. I also use Python for ML work." },
  { q: "Do you take freelance projects?", a: "Yes, especially web apps for local businesses, like the order tracker I built for Lovely Kastha Udhog." },
  { q: "How quickly do you reply?", a: "Usually within a day. Email is the fastest way to reach me." },
];
