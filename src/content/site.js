// Everything personal lives here. Edit this file to update the whole site.

// The site's main address. Used for link previews (LinkedIn, WhatsApp) and the sitemap.
export const siteUrl = "https://www.abiralshrestha.info.np";

export const profile = {
  name: "Abiral Shrestha",
  short: "abiral",
  role: "Full-Stack Developer · Python, React & AI",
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
  { value: 6, suffix: "", label: "Projects built", note: "From an exam seat planner to deep learning models" },
  { value: 4, suffix: " yrs", label: "Studying engineering", note: "2022 – 2026, from my first program to deployed apps" },
];

// When the internship ends, change `years` to the real dates and `status` to "Completed".
export const experience = [
  {
    years: "Sep 2026 – Present",
    title: "Intern",
    school: "XAV Technology",
    href: "https://xavtechnology.com.np/",
    place: "",
    grade: "",
    status: "Current",
    link: { href: "/projects/trailhead", label: "See TrailHead" },
    note: "Built TrailHead, a full-stack trek log, as my first assignment and met all its requirements. Then moved to self-directed training in Python for data and AI: data analysis with NumPy, Pandas and Matplotlib, small practice models with scikit-learn, the theory behind CNNs, RNNs, LSTMs and transformers, NLP fundamentals, and FastAPI.",
  },
];

export const education = [
  {
    years: "2026",
    title: "Registered Engineer, Computer",
    school: "Nepal Engineering Council (NEC)",
    place: "",
    grade: "",
    status: "Registered",
    note: "General Registered Engineer in Computer Engineering since October 2026.",
  },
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
  "Python & Backend": ["Python", "FastAPI", "Pydantic", "SQLAlchemy", "PostgreSQL", "REST APIs"],
  "ML & Data": ["TensorFlow", "Keras", "YOLOv8", "DeepSORT", "CNNs", "RNNs", "NumPy", "Pandas"],
  Frontend: ["React", "Next.js", "JavaScript", "Tailwind CSS", "HTML5", "CSS", "Responsive design"],
  MERN: ["MongoDB", "Mongoose", "Express.js", "Node.js", "NextAuth"],
  Tools: ["Docker", "Git", "GitHub", "GitHub Actions", "Streamlit", "Vercel", "Render", "VS Code", "Cloudinary"],
};

export const softSkills = ["Problem solving", "Communication", "Time management", "Adaptability", "Quick learning"];

export const focusAreas = [
  { title: "Full-stack web apps", body: "From database to deployment, with FastAPI and React, or Next.js and Node." },
  { title: "Clean, responsive UI", body: "Interfaces that are easy to use on a phone or a laptop, built with React and Tailwind." },
  { title: "Applied ML", body: "Recognising classroom activities from video with YOLOv8 and DeepSORT, and predicting the next word of a sentence with recurrent networks." },
  { title: "Real-world problems", body: "Software for problems I see around me, like furniture orders tracked by hand and crowded exam notice boards." },
];

// The "Now" section on the About page. Update it when your focus changes.
export const now = [
  { label: "Building", title: "Classroom monitoring, solo", body: "Rebuilding our group project from scratch, by myself." },
  { label: "Learning", title: "Generative AI", body: "Studying LangChain and RAG. Agentic AI is next." },
  { label: "Looking for", title: "A developer role", body: "Full-stack, Python or backend, on-site in Nepal or remote." },
];

export const faq = [
  { q: "Are you open to full-time roles?", a: "Yes. I'm looking for full-stack, Python or backend roles, on-site in Nepal or remote. I'm also open to AI internships." },
  { q: "What stack are you most comfortable with?", a: "FastAPI and PostgreSQL on the back, React on the front. I've also built apps with Next.js, Express and MongoDB, and trained models with TensorFlow." },
  { q: "Are you an AI engineer?", a: "I'm working towards it. I've trained deep learning models and I'm studying generative AI now, including LangChain and RAG." },
  { q: "Do you take freelance projects?", a: "Yes, especially web apps for small businesses, like the ordering website I built for my family's furniture workshop." },
  { q: "How quickly do you reply?", a: "Usually within a day. Email is the fastest way to reach me." },
];
