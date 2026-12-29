export const PERSONAL_INFO = {
  name: "AKSHAY SISODIA",
  firstName: "AKSHAY",
  lastName: "SISODIA",
  role: "Computer Science Undergraduate / Software Developer",
  tagline: "COMPUTER SCIENCE • SOFTWARE • DIGITAL EXPERIENCES",
  heroStatement: "I build digital experiences, solve problems, and turn ideas into working products.",
  headline: "ENGINEERING THE DIGITAL. TRAINING THE DISCIPLINE.",
  bio: "I am a Computer Science undergraduate pursuing my B.Tech at Newton School of Technology (SVYASA). My work centers on software development, modern web architecture, robust backend engineering, and algorithmic problem solving. I focus on turning complex challenges into clean, purposeful, and reliable applications.",
  email: "sisodiaakshay25@gmail.com",
  phone: "+91 94907 30000",
  location: "India",
  github: "https://github.com/Akshaysisodia25",
  linkedin: "https://www.linkedin.com/in/akshay-sisodia-b5a712376/",
  resumeUrl: "/assets/resume/Akshay_Resume.pdf",
  editorialImage: "/assets/about/akshay-editorial.jpg",
  athleticImage: "/assets/taekwondo/akshay-athletic.jpg",
  availability: "AVAILABLE FOR PROJECTS • COLLABORATION • OPPORTUNITIES"
};

export const PROJECTS = [
  {
    number: "01",
    title: "TDBD ENGINEERING PLATFORM",
    category: "House Lifting & Building Shifting",
    editorialQuote: "From project photos to a consultation request.",
    description: "I built this site for TDBD Engineering Works, my family’s house lifting and building shifting business. Visitors can browse completed jobs and request a consultation. Staff manage enquiries through a protected admin portal.",
    role: "FULL-STACK DEVELOPER",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Prisma ORM", "Tailwind CSS"],
    image: "/assets/projects/houselifting-home.png",
    secondaryImage: "/assets/projects/tdbd-case.svg",
    logoImage: "/assets/projects/tdbd-logo.png",
    year: "2026",
    demo: "https://houselifting.vercel.app/",
    highlights: [
      "Engineered full decoupled client-server architecture with Express and Vite",
      "Designed PostgreSQL relational database schema modeled through Prisma ORM",
      "Implemented secured administrative control routes with JWT authentication & security headers",
      "Built interactive structural elevation galleries and cost estimation modules"
    ]
  },
  {
    number: "02",
    title: "ZENITH",
    category: "Collaborative Digital Workspace",
    editorialQuote: "BUILDING A SPACE FOR PEOPLE TO BUILD THEMSELVES.",
    description: "Zenith brings people together in virtual rooms for studying, meditation, exercise and personal goals. I built the responsive React interface and handled deployment.",
    role: "Frontend UI & deployment \u00b7 Team project",
    technologies: ["React", "JavaScript", "HTML5", "CSS3"],
    image: "/assets/projects/zenith-home.png",
    year: "2026",
    github: "https://github.com/Akshaysisodia25/Zenith",
    demo: "https://zenith-tawny-six.vercel.app/",
    highlights: ["Designed the room interface for four activity categories", "Added timer controls for shared focus sessions", "Deployed the frontend to Vercel"],
  },
  {
    number: "03",
    image: "/assets/projects/gymflow.webp",
    title: "GymFlow",
    category: "Gym operations",
    description: "I built web and Android tools for TDBD Gym and Fitness Care in Yamunanagar. Staff can move paper records online, track memberships, record QR check-ins and reconcile daily cash.",
    technologies: ["React", "Expo", "Express", "Supabase", "Railway"],
  },
  {
    number: "04",
    image: "/assets/projects/fuelsos.webp",
    title: "FuelSOS",
    category: "Web & Android simulation",
    description: "Drivers can compare simulated roadside providers in Yamunanagar and follow a booking from quote to arrival. The Android app uses GPS to select a demo area and stores booking history on the device.",
    technologies: ["JavaScript", "Node.js", "SQLite", "React Native", "Expo"],
    demo: "https://fuelsos-v6-demo.vercel.app/",
  },
  {
    number: "05",
    image: "/assets/projects/studylens.webp",
    title: "StudyLens AI",
    category: "Document search",
    description: "Students can ask questions about a PDF or a shared Google Drive folder and check the cited passages. I built batch indexing for large files and used Ollama to run retrieval and generation locally.",
    technologies: ["Python", "FastAPI", "Ollama", "SQLite", "Google Drive API"],
    github: "https://github.com/Akshaysisodia25/StudyLens-AI",
  },
  {
    number: "06",
    title: "QueueLess AI",
    category: "Queue management",
    description: "Five agents coordinate tasks such as finding a service and booking a slot. The dashboard receives live queue updates through Socket.IO.",
    technologies: ["TypeScript", "React", "Prisma", "PostgreSQL", "Socket.IO", "n8n"],
    github: "https://github.com/Akshaysisodia25/Queueless",
  },
  {
    number: "07",
    title: "CampusFind",
    category: "Campus lost and found",
    description: "On the CampusFind team, I built the noticeboard feed, category tags and API endpoints for posting and filtering lost items with photos. I also connected the React app to shared authentication state.",
    technologies: ["React", "Express", "Prisma", "PostgreSQL"],
  },
  {
    number: "08",
    image: "/assets/projects/android-connect.webp",
    title: "Android Connect",
    category: "macOS utility",
    description: "I built a native Mac interface around a customized scrcpy engine. Users can mirror an Android screen over USB or Wi-Fi and control the phone with trackpad gestures.",
    technologies: ["SwiftUI", "ADB", "scrcpy"],
    github: "https://github.com/Akshaysisodia25/AndroidConnect",
  },
  {
    number: "09",
    title: "CrestRun GT",
    category: "Browser racing game",
    description: "I built a 3D racing circuit with a castle, roadside buildings and moving cars. The game renders the track, vehicle shadows and a course map in the browser.",
    technologies: ["JavaScript", "Three.js", "WebGL"],
  },
  {
    number: "10",
    title: "Studio Reference",
    category: "3D headphone configurator",
    description: "Visitors can rotate a headphone model and compare obsidian, titanium and copper finishes. Scroll animations guide them through the product details.",
    technologies: ["React", "TypeScript", "Three.js", "GSAP"],
  },
  {
    number: "11",
    image: "/assets/projects/akshark.webp",
    title: "Akshark",
    category: "Fitness storefront",
    description: "I built a Gymshark-inspired storefront interface to practice arranging fitness products, category navigation and shopping controls with HTML and CSS.",
    technologies: ["HTML", "CSS", "Font Awesome"],
    github: "https://github.com/Akshaysisodia25/Gymshark-by-akshay",
  },
  {
    number: "12",
    title: "Streaming Homepage",
    category: "Frontend study",
    description: "I recreated a streaming catalogue layout with a navigation bar for movies, TV shows and live TV, plus rows of artwork.",
    technologies: ["HTML", "CSS"],
    github: "https://github.com/Akshaysisodia25/s-n-w",
  },
  {
    number: "13",
    title: "JavaScript Mini Apps",
    category: "Browser interactions",
    description: "I practiced DOM events by building a to-do list, a password length indicator and interactive image controls that respond to clicks.",
    technologies: ["JavaScript", "HTML", "DOM"],
  },
];

export const TECH_STACK = [
  {
    category: "FRONTEND",
    description: "Building responsive, tactile, and high-performance interfaces.",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "React Native", "Expo", "Tailwind CSS", "Responsive Design"]
  },
  {
    category: "BACKEND",
    description: "Architecting structured APIs, middleware, and server workflows.",
    skills: ["Node.js", "Express.js", "REST APIs", "Session Authentication", "JWT Security", "Middleware Architecture"]
  },
  {
    category: "DATABASE",
    description: "Relational modeling, migrations, and query execution.",
    skills: ["SQL", "PostgreSQL", "SQLite", "Supabase", "Prisma ORM", "Relational Schema Design"]
  },
  {
    category: "PROGRAMMING",
    description: "Core languages for algorithmic execution and systems design.",
    skills: ["Python", "JavaScript", "TypeScript", "Swift"]
  },
  {
    category: "COMPUTER SCIENCE",
    description: "Foundational pillars of algorithmic efficiency and clean architecture.",
    skills: [
      "Data Structures",
      "Algorithms",
      "Problem Solving",
      "Object-Oriented Programming (OOP)",
      "DBMS Fundamentals",
      "Complexity Analysis (Big-O)"
    ]
  },
  {
    category: "DEVELOPER TOOLS",
    description: "Environment, version control, and production workflows.",
    skills: ["Git", "GitHub", "Vite", "Postman", "VS Code", "Vercel", "Railway"]
  }
];

export const HOW_I_THINK_STEPS = [
  {
    step: "01",
    phase: "PROBLEM",
    title: "Deconstruct the Objective",
    description: "Isolate the core constraints, edge cases, input domains, and user expectations before writing a single line of code."
  },
  {
    step: "02",
    phase: "UNDERSTAND",
    title: "Algorithmic & Domain Clarity",
    description: "Determine time and space trade-offs, state lifecycles, and architectural bottlenecks at the white-board level."
  },
  {
    step: "03",
    phase: "DESIGN",
    title: "System Architecture",
    description: "Structure modular components, normalized database schemas, predictable data flows, and clean API contracts."
  },
  {
    step: "04",
    phase: "BUILD",
    title: "Disciplined Implementation",
    description: "Write clean, readable, and maintainable code adhering to solid patterns, idiomatic conventions, and strict typing logic."
  },
  {
    step: "05",
    phase: "TEST",
    title: "Stress Testing & Verification",
    description: "Verify boundary conditions, failure paths, responsiveness across viewports, and unexpected payloads."
  },
  {
    step: "06",
    phase: "IMPROVE",
    title: "Refactor & Optimize",
    description: "Profile bottlenecks, optimize bundle sizes, refactor queries, and polish micro-interactions to perfection."
  }
];

export const DISCIPLINE_DATA = {
  years: "6+",
  sport: "TAEKWONDO",
  statement: "Beyond the screen, I have spent more than six years training and competing in Taekwondo.",
  narrative: "Combat sports teach lessons that cannot be learned through syntax alone. Over six years of intensive sparring, physical conditioning, and competing in district, state, and international-level tournaments, the mat demanded absolute presence and resilience.",
  pillars: [
    {
      title: "DISCIPLINE",
      desc: "Showing up on difficult days. Pushing through heavy conditioning routines when motivation fades."
    },
    {
      title: "CONSISTENCY",
      desc: "Small daily technical repetitions compounding over years into natural reflexes."
    },
    {
      title: "LEADERSHIP & TEAMWORK",
      desc: "Elevating sparring partners, training junior athletes, and communicating clearly in intense environments."
    },
    {
      title: "PERFORMING UNDER PRESSURE",
      desc: "Staying composed and making split-second tactical decisions when the stakes and adrenaline are highest."
    },
    {
      title: "HARD WORK",
      desc: "Respecting the effort required to master complex fundamentals rather than looking for shortcuts."
    }
  ],
  levels: ["DISTRICT TOURNAMENTS", "STATE LEVEL CHAMPIONSHIPS", "INTERNATIONAL COMPETITIONS"]
};

export const EDUCATION_DATA = [
  {
    institution: "Newton School of Technology (SVYASA)",
    degree: "Bachelor of Technology — Computer Science",
    period: "2025 – 2029",
    grade: "Grade: 7.5 / 10.0",
    highlight: "Focused on Software Development, Data Structures & Algorithms, Backend Engineering, and Computer Science fundamentals."
  },
  {
    institution: "The Gurukul Nilokheri, Karnal",
    degree: "Senior Secondary (Class XII — CBSE)",
    period: "2024 – 2025",
    grade: "Score: 83.5%",
    highlight: "Disciplined residential education fostering independence, academic rigor, and athletic training."
  },
  {
    institution: "The Gurukul Nilokheri, Karnal",
    degree: "Secondary Education (Class X — CBSE)",
    period: "2022 – 2023",
    grade: "Score: 84.0%",
    highlight: "Strong foundations in mathematics, physical sciences, and computer literacy."
  }
];

export const RIGHT_NOW = [
  {
    label: "BUILDING",
    detail: "Full-stack web applications and robust client-server architectures with React, Node.js, and Prisma."
  },
  {
    label: "LEARNING",
    detail: "Scalable backend systems, database indexing, and distributed application fundamentals."
  },
  {
    label: "SOLVING",
    detail: "Data Structures & Algorithms, optimizing time-space complexities and pattern recognition."
  },
  {
    label: "EXPLORING",
    detail: "Cinematic, editorial web interactions, 3D graphics on the web, and high-craft digital experiences."
  }
];

