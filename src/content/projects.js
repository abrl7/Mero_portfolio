// Each project gets a card, a timeline row and its own case-study page at /projects/[slug].
// `image` is the main screenshot, a path in /public (e.g. "/images/projects/trailhead/1.jpg"); null shows a placeholder.
// `gallery` lists extra screenshots for the "Screens" section; an empty list hides that section.
// `live` and `repo` are URLs; null hides the button.
// `featured: true` puts the project on the Home page (in the order it appears in this list).

export const categories = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-stack" },
  { id: "academic", label: "Academic" },
  { id: "ml", label: "Machine learning" },
];

export const projects = [
  {
    slug: "seat-plan-generator",
    title: "Seat Plan Generating System",
    kicker: "Exam seating · Full-stack",
    categories: ["academic", "fullstack"],
    featured: true,
    type: "Solo rebuild of a first-year project",
    summary:
      "A web app that seats university students fairly during exams, and emails each of them where to sit.",
    problem:
      "Exam seat plans made by hand are slow and error-prone. It's easy to seat students with the same paper side by side, and on exam day everyone has to search a crowded notice board for their seat.",
    approach: [
      "Built a bench-by-bench classroom editor that works on a phone, with gaps, broken places and benches of different sizes.",
      "Wrote a seating engine that makes a fast first plan, then swaps seats while that breaks fewer rules. If a rule can't be kept, the app shows where.",
      "Added drafts and publishing, last-minute moves and swaps, printable notice board lists, door pages and attendance sheets, and Excel export.",
      "Queued student emails in PostgreSQL so they survive a crash, with a timer that sends them before the exam and reminds admins if a plan isn't ready.",
      "Gave each faculty's admins access to only their own students, rooms and exams, and stopped two admins from overwriting each other's changes.",
    ],
    outcome:
      "A working app with a public demo that anyone can try without an account. About 300 backend tests run against a real PostgreSQL database.",
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "Pydantic", "SQLAlchemy", "Alembic", "Vite", "Docker", "Caddy", "GitHub Actions", "Render", "Neon"],
    role: "Solo developer: design, backend, frontend, deployment",
    image: "/images/projects/seat-plan-generator/1.jpg",
    gallery: ["/images/projects/seat-plan-generator/2.jpg", "/images/projects/seat-plan-generator/3.jpg"],
    live: "https://seat-plan-demo.onrender.com",
    repo: "https://github.com/abrl7/Seat_Plan_Generating-system",
  },
  {
    slug: "lovely-kastha-udhog",
    title: "Lovely Kastha Udhog",
    kicker: "Full-stack business app",
    categories: ["fullstack"],
    featured: true,
    type: "Personal · Solo · Real client",
    summary:
      "An order management app for a local custom-furniture business in Nepal, built and deployed end to end on my own.",
    problem:
      "Custom furniture orders were tracked by hand. Measurements, wood choices, deadlines and payments were spread across notebooks and phone calls, so orders slipped and status was hard to share with customers.",
    approach: [
      "Designed the MongoDB schema for customers, orders, materials and order status with Mongoose.",
      "Built a responsive Next.js 14 + Tailwind interface focused on fast data entry and a clear order overview.",
      "Integrated Cloudinary so product and order photos are uploaded, optimized and stored outside the database.",
      "Owned the full lifecycle (database design, API, UI, deployment) and hosted it on Vercel.",
    ],
    outcome: "A single place to create, track and update every order, usable from a phone in the workshop.",
    stack: ["Next.js 14", "React", "Tailwind CSS", "Node.js", "MongoDB", "Mongoose", "Cloudinary", "Vercel"],
    role: "Solo developer: design, backend, frontend, deployment",
    image: "/images/projects/lovely-kastha-udhog/1.jpg",
    gallery: ["/images/projects/lovely-kastha-udhog/2.jpg"],
    live: "https://lovely-kastha-udhyog.vercel.app",
    repo: "https://github.com/abrl7/Lovely-kastha-udhyog",
  },
  {
    slug: "classroom-activity-monitoring",
    title: "Classroom Activity Monitoring",
    kicker: "Deep learning · Computer vision",
    categories: ["academic", "ml"],
    featured: true,
    type: "Academic · Group project",
    summary:
      "Real-time classroom monitoring that detects and tracks each student and classifies what they're doing.",
    problem:
      "Teachers can't watch every student at once. We wanted a system that could recognise classroom activities from video in real time.",
    approach: [
      "Used YOLOv8 to detect students in each frame of the video.",
      "Tracked each student across frames with DeepSORT so activities stay attached to the right person.",
      "Classified actions with an R2Plus1D (2+1D CNN) video model.",
      "Combined detection, tracking and recognition into one real-time pipeline.",
    ],
    outcome: "A working real-time prototype that labels per-student activities on live or recorded classroom video.",
    stack: ["Python", "Deep learning", "Computer vision", "YOLOv8", "DeepSORT", "R2Plus1D"],
    role: "Group project",
    image: "/images/projects/classroom-activity-monitoring/1.jpg",
    gallery: [],
    live: null,
    repo: "https://github.com/abrl7/CLASSROOM-ACTIVITY-MONITORING-SYSTEM",
  },
  {
    slug: "8848-window-cleaning",
    title: "8848 Window Cleaning",
    kicker: "Business website · Quote system",
    categories: ["fullstack"],
    featured: false,
    type: "Personal · Solo · Business site",
    summary:
      "A website for a Toronto window-cleaning company, with an online quote form, photo uploads and an admin dashboard for handling requests.",
    problem:
      "The business needed a fast, findable website where customers could describe the job, attach photos and ask for a quote, and a simple way for the owner to track every request.",
    approach: [
      "Built the front end in React with Vite, React Router and Tailwind CSS, with service, city and FAQ pages, an SEO component and a generated sitemap.",
      "Wrote an Express API on PostgreSQL with SQL migrations. Quote validation lives in a shared package used by both the client and the server.",
      "Quote requests accept up to 5 photos; the server re-encodes them and strips their metadata before saving.",
      "Each quote emails the business (Reply-To set to the customer) and sends the customer a confirmation through Resend.",
      "Added a private admin area to filter quotes and update their status, with scrypt-hashed passwords, 12-hour HttpOnly sessions, Helmet and rate limiting on login and quote routes.",
    ],
    outcome:
      "A deployed site on Vercel that turns visits into structured quote requests the owner can manage in one place.",
    stack: ["React", "Vite", "React Router", "Tailwind CSS", "Express", "PostgreSQL", "Resend", "Vercel"],
    role: "Solo developer: design, frontend, backend, deployment",
    image: "/images/projects/8848-window-cleaning/1.jpg",
    gallery: ["/images/projects/8848-window-cleaning/2.jpg", "/images/projects/8848-window-cleaning/3.jpg"],
    live: "https://8848-windowcleaning.vercel.app",
    repo: "https://github.com/abrl7/8848-window_cleaning",
  },
  {
    slug: "trailhead",
    title: "TrailHead",
    kicker: "Trek log · MERN",
    categories: ["fullstack"],
    featured: false,
    type: "Internship project · Solo",
    summary:
      "A trek log for Nepal's trails (Annapurna, Langtang, Khumbu, Manaslu): browse, filter and track the treks you've walked, with admin-only editing.",
    problem:
      "Trek details like region, difficulty, season, distance, elevation and days are scattered. I wanted one place to browse trails, filter them and mark the ones I've walked, while practising real React architecture.",
    approach: [
      "Built the React app with Vite, React Router and react-hook-form: trail list with search and a filter sidebar, detail pages, a log-a-trail form and a stats page.",
      "Kept filters in the URL so filtered views can be shared and survive a refresh.",
      "Refactored from prop drilling (phase 1) to a TrailsContext (phase 2) and documented the decisions, such as where the provider sits relative to the router.",
      "Wrote an Express 5 + Mongoose API with schema validation, a whitelist of writable fields and id checks before any database query.",
      "Added session login (express-session with a MongoDB store, bcrypt hashing) and role-based access, so only admins can create or edit trails.",
    ],
    outcome:
      "A working full-stack app, and a written record of why each architecture choice was made.",
    stack: ["React", "Vite", "React Router", "react-hook-form", "Tailwind CSS", "Express", "MongoDB", "Mongoose"],
    role: "Solo developer (internship)",
    image: "/images/projects/trailhead/1.jpg",
    gallery: ["/images/projects/trailhead/2.jpg"],
    live: null,
    repo: "https://github.com/abrl7/Trail-Head",
  },
  {
    slug: "next-word-predictor",
    title: "Next Word Predictor",
    kicker: "NLP · LSTM",
    categories: ["ml"],
    featured: false,
    type: "Personal · Solo · Learning project",
    summary:
      "A word-level LSTM language model that suggests the next word of a sentence, trained on 3,000 famous quotes and served through a Streamlit app.",
    problem:
      "I wanted to understand how recurrent neural networks model language by building a next-word predictor end to end: cleaning text, creating training data, training the model and putting it behind a simple UI.",
    approach: [
      "Cleaned 3,038 quotes (lowercase, punctuation removed) and tokenized them with the Keras Tokenizer into a 9,000-word vocabulary.",
      "Turned every prefix of each quote into a training example, giving 85,271 (input, next word) pairs padded to 50 tokens.",
      "Trained an Embedding (50-d) → LSTM (128 units) → softmax model with Adam for 100 epochs, and compared it with a SimpleRNN version in the notebook.",
      "Built a Streamlit app that loads the saved model and tokenizer, predicts the next word for any text you type, and shows the top 3 candidates with their probabilities.",
    ],
    outcome:
      "67% training accuracy but only 8% on validation: the model overfits and mostly memorises the quotes. It completes known quotes well (\"it is our choices\" → \"harry\"). Next steps are dropout, early stopping and a larger text corpus.",
    stack: ["Python", "TensorFlow", "Keras", "LSTM", "NumPy", "Streamlit", "Jupyter"],
    role: "Solo",
    image: "/images/projects/next-word-predictor/1.jpg",
    gallery: [],
    live: null,
    repo: "https://github.com/abrl7/Next-Word-Predictor",
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const featuredProjects = projects.filter((p) => p.featured);
