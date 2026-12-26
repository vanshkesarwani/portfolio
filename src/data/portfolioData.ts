export interface SkillDomain {
  id: string;
  index: string;
  name: string;
  summary: string;
  focusTag: string;
  skills: string[];
}

export interface ProjectHighlight {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  shortSubtitle: string;
  category: "ai" | "fullstack" | "analytics";
  year: string;
  statusLabel: string;
  technologies: string[];
  description: string;
  features: string[];
  architectureHighlights: ProjectHighlight[];
  liveUrl?: string;
  githubUrl?: string;
  supportsSimulator?: boolean;
  previewType: "ai-matcher" | "velura" | "wanderlust" | "revenue-analytics";
}

export interface ExperiencePosition {
  title: string;
  period: string;
  summary: string;
  stack: string[];
}

export interface ExperienceCompany {
  id: string;
  company: string;
  location: string;
  positions: ExperiencePosition[];
}

export interface EducationItem {
  id: string;
  degree: string;
  shortDegree: string;
  specialization?: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
  status: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  category: string;
  scope: string;
  skills: string[];
  url: string;
  previewUrl: string;
}

export interface ResumeTrack {
  id: "ase" | "aiml" | "analyst";
  badge: string;
  role: string;
  nameLabel: string;
  subtitle: string;
  file: string;
  downloadName: string;
}

export const portfolioData = {
  personal: {
    name: "Vansh Kumar Kesarwani",
    firstName: "Vansh",
    lastName: "Kesarwani",
    monogram: "VK",
    availability: "Open to Ship · Available for Opportunities",
    designationLine:
      "Associate Software Engineer • MERN Stack • React Native • AI & ML",
    identities: [
      "Associate Software Engineer",
      "MERN Stack Developer",
      "React Native Developer",
      "AI & Machine Learning Enthusiast",
    ],
    aboutCardBio:
      "BCA grad & MCA (AI & ML) scholar obsessed with clean architecture, sharp UI motion, and AI that actually ships. From MERN & React Native products to semantic search and 110K+ row analytics, I turn complex specs into fast, human-first software.",
    beyondBio:
      "Always learning, always shipping — mixing engineering rigor with creative craft so every pixel and endpoint earns its place.",
    vibeStates: [
      { label: "Building", value: "Next.js + Applied AI Systems" },
      { label: "Exploring", value: "RAG Pipelines & 3D Web Motion" },
      { label: "Mode", value: "Deep Focus · Ready to Collab" },
    ],
    marqueeItems: [
      "FULL-STACK CRAFT",
      "AI & DATA",
      "3D INTERFACES",
      "OPEN FOR COLLABS",
      "MERN & NEXT.JS",
      "REACT NATIVE",
    ],
    location: "Pratapgarh, Uttar Pradesh, India",
    contact: {
      email: "vanshkesarwanivk02@gmail.com",
      phone: "+91-8756433837",
      phoneRaw: "+918756433837",
      github: "https://github.com/vanshkesarwani",
      linkedin: "https://www.linkedin.com/in/vansh-kumar-kesarwani",
      resumePdf: "/resume.pdf",
    },
  },

  homeSkills: [
    { id: "react", label: "React.js" },
    { id: "nextjs", label: "Next.js" },
    { id: "react-native", label: "React Native" },
    { id: "python", label: "Python" },
    { id: "ml", label: "Machine Learning" },
    { id: "analytics", label: "Data Analytics" },
    { id: "docker", label: "Docker" },
    { id: "cicd", label: "CI/CD" },
    { id: "sql", label: "SQL" },
  ] as const,

  skillDomains: [
    {
      id: "development",
      index: "01",
      name: "Development",
      focusTag: "Web, Mobile & API Engineering",
      summary:
        "End-to-end application engineering across Next.js, React.js, React Native, Node.js, Express.js, and Python.",
      skills: [
        "JavaScript",
        "Python",
        "Java",
        "React.js",
        "React Native",
        "Next.js",
        "Node.js",
        "Express.js",
        "HTML",
        "CSS",
        "Tailwind CSS",
      ],
    },
    {
      id: "database",
      index: "02",
      name: "Database",
      focusTag: "Relational & Document Persistence",
      summary:
        "Schema modeling, ODM validation, aggregation pipelines, and relational querying.",
      skills: ["MongoDB", "Mongoose", "MySQL", "SQL"],
    },
    {
      id: "ai-ml",
      index: "03",
      name: "AI & Machine Learning",
      focusTag: "Embeddings, LLMs & Applied ML",
      summary:
        "Semantic matching systems, RAG pipelines, and predictive ML grounded in MCA AI/ML coursework.",
      skills: [
        "Machine Learning",
        "Generative AI",
        "LLMs",
        "Prompt Engineering",
        "RAG",
        "LangChain",
        "PyTorch",
        "Scikit-learn",
      ],
    },
    {
      id: "analytics",
      index: "04",
      name: "Data Analytics",
      focusTag: "Statistical & BI Storytelling",
      summary:
        "Transforming transactional datasets into RFM cohorts, CLV analysis, and Power BI dashboards.",
      skills: [
        "Python",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
        "Power BI",
        "Advanced Excel",
      ],
    },
    {
      id: "devops",
      index: "05",
      name: "Tools & DevOps",
      focusTag: "Shipping, Testing & Containers",
      summary:
        "Collaborative Git workflows, Docker containers, CI/CD checks, and Vercel deployments.",
      skills: [
        "Git",
        "GitHub",
        "Docker",
        "CI/CD",
        "Postman",
        "VS Code",
        "Vercel",
      ],
    },
  ] satisfies SkillDomain[],

  projects: [
    {
      id: "resume-job-matcher",
      index: "01",
      title: "Resume-to-Job Matcher with AI",
      shortTitle: "Resume-to-Job Matcher",
      subtitle: "Semantic Candidate Ranking & Skill Gap Engine",
      shortSubtitle: "AI-Powered Job Matching",
      category: "ai",
      year: "2026",
      statusLabel: "AI + Full Stack",
      technologies: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Python",
        "FastAPI",
        "Sentence Transformers",
        "PyTorch",
        "MongoDB",
        "JWT",
        "ReportLab",
      ],
      description:
        "An AI-driven talent matching platform that parses resumes, computes semantic similarity with Sentence Transformers and PyTorch, detects skill gaps, ranks candidates, and exports structured PDF match reports.",
      features: [
        "Resume parsing",
        "AI-powered job matching",
        "Skill gap detection",
        "Candidate-job matching and ranking",
        "Embedding-based semantic comparison",
        "PDF report generation",
      ],
      architectureHighlights: [
        {
          label: "Semantic Vector Engine",
          detail:
            "Uses Sentence Transformers on PyTorch to compute cosine similarity beyond keyword matching.",
        },
        {
          label: "FastAPI + MongoDB Pipeline",
          detail:
            "JWT-authenticated FastAPI endpoints persist parsed profiles, match scores, and skill gap breakdowns.",
        },
        {
          label: "ReportLab PDF Export",
          detail:
            "Generates downloadable evaluation reports summarizing match scores and missing skills.",
        },
      ],
      previewType: "ai-matcher",
    },
    {
      id: "velura-ecommerce",
      index: "02",
      title: "Velura — Luxury E-Commerce",
      shortTitle: "Velura",
      subtitle: "Production MERN Storefront & RBAC Admin Suite",
      shortSubtitle: "Luxury E-Commerce",
      category: "fullstack",
      year: "2025",
      statusLabel: "Live on Vercel",
      technologies: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "Cloudinary",
      ],
      description:
        "A production-deployed luxury e-commerce web application featuring product search, cart and wishlist management, coupon discounts, order tracking, Cloudinary media storage, and a role-based admin dashboard.",
      features: [
        "Product browsing and search",
        "Shopping cart and wishlist",
        "Coupons and order placement",
        "Order tracking",
        "Admin dashboard",
        "Authentication and role-based access",
      ],
      architectureHighlights: [
        {
          label: "Admin RBAC Separation",
          detail:
            "Role-based access control governs products, banners, users, and order lifecycle updates.",
        },
        {
          label: "Commerce State Flow",
          detail:
            "Cart, wishlist, coupon validation, checkout placement, and order tracking.",
        },
        {
          label: "Cloudinary Media CDN",
          detail:
            "Cloud image upload and optimized delivery across product and banner assets.",
        },
      ],
      liveUrl: "https://e-commerce-five-xi-63.vercel.app/",
      githubUrl: "https://github.com/vanshkesarwani/e-commerce",
      supportsSimulator: true,
      previewType: "velura",
    },
    {
      id: "wanderlust-rental",
      index: "03",
      title: "Wanderlust — Vacation Rental Platform",
      shortTitle: "Wanderlust",
      subtitle: "Geolocation Marketplace with Host Management",
      shortSubtitle: "Vacation Rental",
      category: "fullstack",
      year: "2024",
      statusLabel: "Live on Vercel",
      technologies: [
        "React",
        "Vite",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "Passport.js",
        "Cloudinary",
        "Mapbox",
      ],
      description:
        "A full-stack vacation rental platform enabling property discovery, search and filtering, interactive Mapbox location maps, Passport.js session authorization, and host listing management.",
      features: [
        "Property discovery",
        "Search and filtering",
        "Host property listings",
        "Authentication and authorization",
        "Map-based location discovery",
      ],
      architectureHighlights: [
        {
          label: "Mapbox Geocoding",
          detail:
            "Converts host-entered addresses into geographic coordinates for interactive map pins.",
        },
        {
          label: "Passport.js Authorization",
          detail:
            "Ensures only verified property owners can edit or delete their listings and reviews.",
        },
        {
          label: "Host CRUD & Media",
          detail:
            "Mongoose data modeling paired with Cloudinary image storage.",
        },
      ],
      liveUrl: "https://wanderlust-six-vert.vercel.app/",
      githubUrl: "https://github.com/vanshkesarwani/wanderlust",
      supportsSimulator: true,
      previewType: "wanderlust",
    },
    {
      id: "ecommerce-revenue-analytics",
      index: "04",
      title: "E-Commerce Customer Revenue Analytics",
      shortTitle: "E-Commerce Analytics",
      subtitle: "110K+ Order RFM Segmentation & CLV Intelligence",
      shortSubtitle: "Data Insights",
      category: "analytics",
      year: "2025",
      statusLabel: "Data & BI",
      technologies: ["Python", "SQL", "Pandas", "Power BI"],
      description:
        "End-to-end revenue analytics across 110K+ e-commerce orders using Python, SQL, and Pandas to perform customer segmentation, RFM scoring, Customer Lifetime Value modeling, and interactive Power BI reporting.",
      features: [
        "Analysis of 110K+ orders",
        "Customer segmentation",
        "RFM analysis",
        "Customer Lifetime Value analysis",
        "Interactive Power BI dashboard",
        "Business insights",
      ],
      architectureHighlights: [
        {
          label: "110K+ Order Pipeline",
          detail:
            "Cleaned and aggregated transactional order datasets with SQL and Pandas.",
        },
        {
          label: "RFM & CLV Modeling",
          detail:
            "Scored Recency, Frequency, and Monetary percentiles across customer cohorts.",
        },
        {
          label: "Executive Power BI",
          detail:
            "Interactive Power BI views surfacing revenue concentration and retention insights.",
        },
      ],
      previewType: "revenue-analytics",
    },
  ] satisfies ProjectItem[],

  experienceTimeline: {
    id: "vastoratech",
    company: "VastoraTech",
    location: "Onsite · Web & Mobile Engineering",
    positions: [
      {
        title: "Associate Software Engineer — Internship",
        period: "September 2026 – December 2026",
        summary:
          "Built full-stack MERN Stack web platforms and React Native mobile features across MongoDB, Express.js, React.js, and Node.js with clean REST API and Git workflows.",
        stack: [
          "MERN Stack",
          "React Native",
          "MongoDB",
          "Express.js",
          "React.js",
          "Node.js",
          "REST APIs",
          "Git/GitHub",
        ],
      },
    ],
  } satisfies ExperienceCompany,

  education: [
    {
      id: "mca",
      degree: "Master of Computer Applications",
      shortDegree: "MCA",
      specialization: "AI & Machine Learning",
      institution: "Amity University Online",
      location: "Online",
      period: "2025 – 2027",
      cgpa: "8.82",
      status: "In Progress",
      description:
        "Graduate specialization in Artificial Intelligence, Machine Learning, Generative AI, and scalable software systems.",
    },
    {
      id: "bca",
      degree: "Bachelor of Computer Applications",
      shortDegree: "BCA",
      institution: "Amity University Lucknow",
      location: "Lucknow, Uttar Pradesh",
      period: "2022 – 2025",
      cgpa: "8.61",
      status: "Completed",
      description:
        "Undergraduate degree covering computer science fundamentals, DSA in Java, DBMS, and web engineering.",
    },
  ] satisfies EducationItem[],

  certifications: [
    {
      id: "apna-mern",
      index: "01",
      title: "Full Stack Web Development",
      issuer: "Apna College",
      category: "MERN Stack & Backend Engineering",
      scope:
        "Comprehensive full-stack engineering covering responsive UI, REST APIs, database modeling, and production authentication workflows.",
      skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Git & GitHub"],
      url: "https://drive.google.com/file/d/1ThsvI_blLCtd-6mlK_5YdjeSXW8d1PB4/view",
      previewUrl:
        "https://drive.google.com/file/d/1ThsvI_blLCtd-6mlK_5YdjeSXW8d1PB4/preview",
    },
    {
      id: "cwh-analytics",
      index: "02",
      title: "AI-Powered Data Analytics",
      issuer: "CodeWithHarry",
      category: "Data Analytics & AI Workflows",
      scope:
        "End-to-end data cleaning, exploratory analysis, SQL querying, BI dashboarding, and AI-assisted analytical workflows.",
      skills: ["Python", "Pandas", "NumPy", "SQL", "Power BI", "AI Workflows"],
      url: "https://drive.google.com/file/d/1leWI4uJOYaAxvqI8bp8SbK-xOer44viY/view",
      previewUrl:
        "https://drive.google.com/file/d/1leWI4uJOYaAxvqI8bp8SbK-xOer44viY/preview",
    },
    {
      id: "apna-dsa",
      index: "03",
      title: "Data Structures & Algorithms in Java",
      issuer: "Apna College",
      category: "Algorithmic Problem Solving",
      scope:
        "Core computer science problem solving across recursion, dynamic structures, trees, graphs, and time/space optimization.",
      skills: ["Java", "Arrays", "Linked Lists", "Trees", "Graphs", "Complexity"],
      url: "https://drive.google.com/file/d/1Y5EcrUWaGN70JJUh_M1-h54jSyw9-v8S/view",
      previewUrl:
        "https://drive.google.com/file/d/1Y5EcrUWaGN70JJUh_M1-h54jSyw9-v8S/preview",
    },
    {
      id: "vastora-cert",
      index: "04",
      title: "Associate Software Engineer — Internship",
      issuer: "Vastora Tech Pvt. Ltd.",
      category: "Industry Internship Verification",
      scope:
        "Verified industry internship completion (September 2026 – December 2026) building MERN Stack & React Native applications.",
      skills: ["MERN Stack", "React Native", "MongoDB", "Express.js", "Node.js"],
      url: "https://drive.google.com/file/d/12jk7po1nFPBnFoHImH_tD0FrarevTA8e/view",
      previewUrl:
        "https://drive.google.com/file/d/12jk7po1nFPBnFoHImH_tD0FrarevTA8e/preview",
    },
  ] satisfies CertificationItem[],

  resumes: [
    {
      id: "ase",
      badge: "SWE",
      role: "Associate Software Engineer",
      nameLabel: "Vansh Kumar Kesarwani",
      subtitle: "React.js · React Native · Node.js · Express · MongoDB",
      file: "/resumes/vansh-associate-software-engineer-resume.pdf",
      downloadName: "Vansh_Kumar_Kesarwani_Associate_Software_Engineer_Resume.pdf",
    },
    {
      id: "aiml",
      badge: "AI / ML",
      role: "AI & Machine Learning",
      nameLabel: "Vansh K. Kesarwani",
      subtitle: "LLMs · RAG · LangChain · PyTorch · FastAPI",
      file: "/resumes/vansh-aiml-resume.pdf",
      downloadName: "Vansh_K_Kesarwani_AI_ML_Resume.pdf",
    },
    {
      id: "analyst",
      badge: "DATA",
      role: "Data Analyst",
      nameLabel: "Vansh Kesarwani",
      subtitle: "Python · SQL · Power BI · Pandas · Excel",
      file: "/resumes/vansh-data-analyst-resume.pdf",
      downloadName: "Vansh_Kesarwani_Data_Analyst_Resume.pdf",
    },
  ] satisfies ResumeTrack[],
};
