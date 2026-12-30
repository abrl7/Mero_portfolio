// Each project gets a card, a timeline row and its own case-study page at /projects/[slug].
// `image` is the main screenshot, a path in /public (e.g. "/images/projects/trailhead/1.jpg"); null shows a placeholder.
// `gallery` lists extra screenshots for the "Screens" section; an empty list hides that section.
// `live` and `repo` are URLs; null hides the button.
// `status` is an optional label, e.g. "Under development"; remove it when the project is finished.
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
    title: "Exam Seat Plan Generator",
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
      "A working app with a public demo that anyone can try without an account (the free server can take a minute or two to wake up). About 300 backend tests run against a real PostgreSQL database.",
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
    type: "Solo · Built for my family's business",
    summary:
      "A website for my family's furniture workshop, where customers order ready-made or custom pieces and track them with an order code.",
    problem:
      "Custom furniture orders were tracked by hand. Measurements, wood choices, deadlines and payments were spread across notebooks and phone calls, so orders slipped and status was hard to share with customers.",
    approach: [
      "Put ready-made and custom orders in one system, so there is one list to check, with 8 statuses from \"New\" to \"Delivered\" or \"Cancelled\".",
      "Let customers describe a custom piece and upload reference photos, which are stored in Cloudinary.",
      "Gave every order a short code like LKU-2026-0042 that's easy to read over the phone and use to track progress.",
      "Built an admin area to manage orders and products, with hashed passwords and sessions in an HttpOnly cookie.",
      "Checked product prices and stock on the server instead of trusting what the browser sends.",
    ],
    outcome: "One place for the workshop to receive, track and update every order, live on Vercel.",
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
    type: "Version 2 · Solo rebuild",
    status: "Under development",
    summary:
      "Watches a classroom camera, recognises what students are doing and takes attendance by face. I'm rebuilding our final-year group project from scratch, on my own.",
    problem:
      "Teachers can't watch every student at once. Version 1 showed that a camera can help, but the web server and the AI model ran in one process. I'm rebuilding it to separate the parts and understand every layer.",
    approach: [
      "Version 1 (group, finished): recognised 7 behaviours, such as writing or raising a hand, with YOLOv8, DeepSORT and an R(2+1)D video model, and took attendance by face in a Flask app.",
      "Version 2 (solo, so far): designed the database, and built the first FastAPI endpoints for managing classrooms with PostgreSQL, SQLAlchemy and Alembic.",
      "Next: logins and students, a React frontend, and a newly trained behaviour model.",
      "The model will run in its own process, so heavy video work never slows the API.",
    ],
    outcome:
      "Version 1 is a working prototype, presented at our final-year defence. Version 2 is in progress, and I'll compare both on the same test videos when it's ready.",
    stack: ["Python", "FastAPI", "PostgreSQL", "YOLOv8", "DeepSORT", "R(2+1)D", "OpenCV", "SQLAlchemy", "Alembic", "Flask (v1)", "SQLite (v1)"],
    role: "Version 2: solo developer. Version 1: group project",
    image: "/images/projects/classroom-activity-monitoring/1.jpg",
    gallery: [],
    live: null,
    repo: "https://github.com/abrl7/CLASSROOM-ACTIVITY-MONITORING-SYSTEM",
  },
  {
    slug: "next-word-predictor",
    title: "Next Word Predictor",
    kicker: "NLP · RNN, LSTM, GRU",
    categories: ["ml"],
    featured: false,
    type: "Personal · Solo · Learning project",
    summary:
      "Suggests the next word of a sentence. I trained and compared three recurrent models on about 3,000 quotes.",
    problem:
      "I wanted to understand how neural networks model language by building a next-word predictor end to end. My first version reached 67% accuracy in training but only 8% on validation: it had memorised the quotes. So I rebuilt it.",
    approach: [
      "Cleaned 3,023 quotes and split them by quote into training, validation and test sets, so no quote appears in two sets.",
      "Kept the 3,151 words that appear at least twice in the training quotes, and turned the quotes into 65,761 training samples.",
      "Fought overfitting with GloVe word embeddings, dropout, early stopping and a learning rate that drops when progress stalls.",
      "Trained SimpleRNN, LSTM and GRU models the same way and compared them on 302 quotes they had never seen.",
      "Built a Streamlit app that shows the top 3 suggestions with their probabilities.",
    ],
    outcome:
      "The best model, a GRU, picks the right word 14.8% of the time on unseen quotes, against 4.2% for always guessing \"the\". The right word is in its top 5 about a third of the time. The main limit now is the small dataset.",
    metric: { value: "14.8%", label: "accuracy on unseen quotes" },
    stack: ["Python", "TensorFlow", "Keras", "Streamlit", "GloVe", "NumPy", "Jupyter"],
    role: "Solo",
    image: "/images/projects/next-word-predictor/1.jpg",
    gallery: [],
    live: null,
    repo: "https://github.com/abrl7/Next-Word-Predictor",
  },
  {
    slug: "8848-window-cleaning",
    title: "8848 Window Cleaning",
    kicker: "Business website · Quote system",
    categories: ["fullstack"],
    featured: false,
    type: "Solo · For a friend's company",
    summary:
      "A website for a friend's window-cleaning company, planned to open in Toronto in summer 2027, with an online quote form, photo uploads and an admin dashboard for handling requests.",
    problem:
      "The new business needs a fast, findable website where customers could describe the job, attach photos and ask for a quote, and a simple way for the owner to track every request.",
    approach: [
      "Built the front end in React with Vite, React Router and Tailwind CSS, with service, city and FAQ pages, an SEO component and a generated sitemap.",
      "Wrote an Express API on PostgreSQL with SQL migrations. Quote validation lives in a shared package used by both the client and the server.",
      "Quote requests accept up to 5 photos; the server re-encodes them and strips their metadata before saving.",
      "Each quote emails the business (Reply-To set to the customer) and sends the customer a confirmation through Resend.",
      "Added a private admin area to filter quotes and update their status, with scrypt-hashed passwords, 12-hour HttpOnly sessions, Helmet and rate limiting on login and quote routes.",
    ],
    outcome:
      "Deployed on Vercel ahead of the opening, so the owner can receive and manage quote requests in one place from day one.",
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
    type: "Internship assignment, XAV Technology · Solo",
    summary:
      "A trek log for Nepal's trails (Annapurna, Langtang, Khumbu, Manaslu): browse, filter and track the treks you've walked, with admin-only editing.",
    problem:
      "My mentor at XAV Technology gave me this as my first assignment, to finish within a few days: one place to browse Nepal's trails, filter them by details like region, difficulty and season, and mark the ones you've walked.",
    approach: [
      "Built the React app with Vite, React Router and react-hook-form: trail list with search and a filter sidebar, detail pages, a log-a-trail form and a stats page.",
      "Kept filters in the URL so filtered views can be shared and survive a refresh.",
      "Refactored from prop drilling (phase 1) to a TrailsContext (phase 2) and documented the decisions, such as where the provider sits relative to the router.",
      "Wrote an Express 5 + Mongoose API with schema validation, a whitelist of writable fields and id checks before any database query.",
      "Added session login (express-session with a MongoDB store, bcrypt hashing) and role-based access, so only admins can create or edit trails.",
    ],
    outcome:
      "A working full-stack app that met every requirement of the assignment, with a written record of why each architecture choice was made.",
    stack: ["React", "Vite", "React Router", "react-hook-form", "Tailwind CSS", "Express", "MongoDB", "Mongoose"],
    role: "Solo developer (intern at XAV Technology)",
    image: "/images/projects/trailhead/1.jpg",
    gallery: ["/images/projects/trailhead/2.jpg"],
    live: null,
    repo: "https://github.com/abrl7/Trail-Head",
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const featuredProjects = projects.filter((p) => p.featured);
