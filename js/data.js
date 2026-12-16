/* ==== EDIT YOUR DETAILS HERE. The site AND the AI assistant both read this file. ==== */
const DATA = {
  name: "Dhanusha Baskaran",
  email: "dhanusha10a@gmail.com",           // TODO: put your real email
  github: "https://github.com/Dhanusha1909",
  linkedin: "https://www.linkedin.com/in/dhanusha-baskaran-6bb877297/",                              // TODO: optional, e.g. https://linkedin.com/in/yourname
  cv: "assets/Dhanusha.pdf",                 // copy your CV here and keep this name
  photo: "assets/profile_photo.png",
  roles: ["Full Stack Developer", "AI Application Builder", "National AI Hackathon Winner", "Inspiring Speaker"],
  summary: "Computer Science undergraduate (CGPA 9.1) who builds full-stack web apps and AI-powered products, and won First Prize at a national-level AI hackathon.",
  stats: [
    { n: 9.1, dec: 1, l: "CGPA" },
    { n: 1, dec: 0, l: "National AI hackathon first prize" },
    { n: 20, dec: 0, l: "Projects shipped" }
  ],
  about: "I'm a web developer and speaker who believes in the power of design, clean code and positive words. I build responsive, user-friendly interfaces and AI-driven tools that solve real problems, and I use my voice to motivate others toward growth and confidence. Curiosity and continuous learning drive everything I build.",
  services: [
    { t: "Web development", d: "Fast, responsive websites that feel smooth on every device." },
    { t: "AI-powered applications", d: "NLP, clustering and retrieval-based features that make apps smarter." },
    { t: "Problem solving", d: "Clean code and clear logic that turn complex problems into simple solutions." }
  ],
  skills: {
    "Frontend": ["HTML", "CSS", "JavaScript", "React", "Vite", "Tailwind CSS"],
    "Backend": ["Node.js", "Express", "MongoDB", "REST APIs", "JWT auth"],
    "AI": ["NLP", "TF-IDF", "Cosine similarity", "RAG", "Gemini API"],
    "Tools": ["Git", "GitHub", "Render", "GitHub Pages"]
  },
  projects: [
    { id: "rootcauseai", type: "ai", featured: true, name: "RootCauseAI", tag: "Final-year project",
      desc: "Turns piles of citizen complaints into a ranked list of root causes. A from-scratch NLP pipeline (TF-IDF and cosine similarity) clusters complaints, flags duplicates, scores severity and impact, and recommends an action. Citizens track live status; officers get a complaint-to-cause graph and can assign staff, and every linked complaint updates together.",
      stack: ["React", "Vite", "Tailwind", "Node.js", "Express", "MongoDB", "Gemini (optional)"],
      links: [["Code", "https://github.com/Dhanusha1909/CivilConnect"]], hue: [262, 190] },
    { id: "truthrag", type: "ai", featured: true, name: "TruthRAG", tag: "AI / RAG",
      desc: "A retrieval-augmented generation project focused on answers that stay grounded in their source material.",
      stack: ["RAG", "NLP", "LLM"],
      links: [["Code", "https://github.com/Dhanusha1909/TruthRag"]], hue: [330, 250] },
    { id: "gaia", type: "ai", name: "Sustainable GAIA", tag: "AI platform",
      desc: "AI platform that automates environmental compliance monitoring. It detects fraudulent environmental reports, raises automated alerts and recommendations, and accepts anonymous citizen complaints while protecting privacy.",
      stack: ["AI", "Compliance", "Privacy"],
      links: [["Code", "https://github.com/Dhanusha1909/Gaia_Platform"]], hue: [150, 200] },
    { id: "quiz", type: "web", name: "Quantitative Aptitude Quiz", tag: "Web app",
      desc: "Online aptitude exam platform with automatic scoring, instant results and browser tab-switch detection to discourage malpractice. Built for students and faculty.",
      stack: ["JavaScript", "HTML", "CSS"],
      links: [["Live", "https://dhanusha1909.github.io/Quantitative_Aptitute_Quiz/"]], hue: [30, 340] },
    { id: "exam", type: "web", name: "Exam Hall Allocation", tag: "Web app",
      desc: "System that allocates exam halls efficiently, reducing conflicts and making the best use of rooms for students and faculty.",
      stack: ["Web", "Allocation logic"],
      links: [["Live", "https://exam-hall-allocation-m6bd.onrender.com/"]], hue: [210, 170] },
    { id: "memory", type: "web", name: "Memory Game", tag: "Game",
      desc: "Interactive memory game with smooth card-flip animation and score tracking, showing off JavaScript, CSS animation and responsive design.",
      stack: ["JavaScript", "CSS animation"],
      links: [["Live", "https://dhanusha1909.github.io/Memory-game/"]], hue: [290, 40] },
    { id: "medchrono", type: "ai", name: "Medical Chronology Report", tag: "Healthcare tool",
      desc: "Analyses patient medical records and generates structured chronological reports so clinical history can be reviewed quickly.",
      stack: ["Document analysis", "Reporting"],
      links: [], hue: [180, 120] },
      { id: "cadforensic", type: "cryptography", name: "CAD Forensic Report Generation", tag: "Digital manufacturing security",
  desc: "AI-based security system that detects tampering in CAD/STL models. An onion-hash tree (shells and angular sectors, with PCA pose normalization) pinpoints which region changed, an IsolationForest scores how abnormal each region is, and a KD-tree locates changed vertices and faces. It outputs a verdict (authentic, suspicious or tampered), a 3D render with the affected area highlighted, and a plain-English forensic report. Includes a CLI and a Flask web app.",
  stack: ["Python", "NumPy", "scikit-learn", "Flask", "Matplotlib", "IsolationForest"],
  links: [["Code", "https://github.com/Dhanusha1909/CAD_FORENSIC_Report_Generation"]], hue: [200, 280] }
    
  ],
  /* Extra Q&A the assistant can use. Write in first person. */
  faq: [
    { k: "hello hi hey who are you introduce yourself", a: "Hi, I'm Dhanusha's AI assistant. I answer on her behalf using what's on this portfolio: her projects, skills, achievements and how to reach her. What would you like to know?" },
    { k: "education college university degree cgpa marks studying study", a: "I'm a Computer Science undergraduate with a CGPA of 9.1, specialising in full-stack web development and AI-powered applications." },
    { k: "achievement award hackathon prize won winner", a: "I won First Prize at a National Level AI Hackathon." },
    { k: "speaker speaking talk public motivate", a: "Besides coding, I'm an inspiring speaker. I use my voice to motivate others toward growth and confidence." },
    { k: "hire hiring available availability job internship work opportunity freelance", a: "I'm open to internships, jobs and collaborations in full-stack and AI development. Use the contact form below or email me and I'll get back to you." },
    { k: "contact email reach message connect", a: "You can reach me through the contact form at the bottom of this page, or via GitHub and the email listed there." },
    { k: "cv resume download", a: "You can download my CV with the Download CV button at the top of the page." },
    { k: "services offer do help build", a: "I build responsive websites, AI-powered applications (NLP, clustering, retrieval) and solve real-world problems with clean, logical code." }
  ]
};
