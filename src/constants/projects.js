import {
  jobit,
  flood,
  legal,
  aiCareerCover,
  financeCover,
  carrent,
  bio,
  doctorPortfolioImage,
  artistPortfolioImage,
  hamnaPortfolioImage,
  portfolioCover,
  fypCoverImage,
  fypPpe1,
  floodAwareCover,
  hci,
} from "../assets";

export const projects = [
  {
    id: "safesiteplus",
    name: "FYP - SafeSitePlus",
    shortDescription:
      "AI-driven construction safety platform for PPE compliance monitoring, incident detection, and prioritized alerts.",
    description:
      "SafeSitePlus is an **AI-driven** construction safety platform that helps supervisors **detect incidents early**, monitor **PPE compliance**, and respond faster through **prioritized alerts**. It combines **computer vision**, guided reporting, and policy-aware assistance to improve on-site safety operations.",
    tags: [
      {
        name: "React",
        color: "cyan-text-gradient",
      },
      {
        name: "Node.js",
        color: "green-text-gradient",
      },
      {
        name: "Express.js",
        color: "blue-text-gradient",
      },
      {
        name: "Python",
        color: "yellow-text-gradient",
      },
      {
        name: "MongoDB",
        color: "green-text-gradient",
      },
      {
        name: "LangChain",
        color: "orange-text-gradient",
      },
      {
        name: "OpenCV",
        color: "green-text-gradient",
      },
      {
        name: "YOLOv8",
        color: "violet-text-gradient",
      },
      {
        name: "AI Tools",
        color: "red-text-gradient",
      },
      {
        name: "Tailwind CSS",
        color: "pink-text-gradient",
      },
      {
        name: "Material UI",
        color: "purple-text-gradient",
      },
      {
        name: "Postman",
        color: "orange-text-gradient",
      },
      {
        name: "GitHub",
        color: "black-text-gradient",
      },
      {
        name: "DuckDuckGo",
        color: "orange-text-gradient",
      },
    ],
    image: fypCoverImage,
    cardImages: [fypCoverImage, fypPpe1],
    source_code_link: "https://github.com/Zamin-Raza/SafeSitePlus",
    isLive: false,
    type: "academic",
    details: {
      problemIntro: "Construction sites face numerous safety challenges that require **innovative solutions**.",
      problemPoints: [
        "**Incident detection** is often manual and delayed",
        "**Compliance monitoring** is inefficient and inconsistent",
        "**Communication gaps** exist between supervisors and workers",
        "**Traditional monitoring methods** are reactive rather than proactive"
      ],
      solutionIntro: "SafeSitePlus provides an **AI-driven** platform that enhances construction site safety through **intelligent monitoring** and communication.",
      solutionPoints: [
        "**Computer vision** for real-time incident detection (fire, falls, missing PPE)",
        "**Policy-based chatbot** for instant safety guidance",
        "**Automated reporting** with screenshots for documentation",
        "**Forecasting capabilities** for risk anticipation and planning",
        "**Prioritized alerts** and comprehensive oversight tools"
      ],
      scopeIntro: "SafeSite Plus is designed to provide construction site supervisors and admins with a robust platform to manage safety efficiently.",
      scopePoints: [
        "Multi-device accessible interface",
        "Incident reporting and notifications",
        "User management with access control",
        "Comprehensive reporting and analytics",
        "Weather forecasting integration",
        "AI assistant chatbot for safety guidance"
      ],
      tools: [
        { name: "VS Code", color: "blue-text-gradient" },
        { name: "GitHub", color: "cyan-text-gradient" },
        { name: "Postman", color: "orange-text-gradient" },
        { name: "Google Colab", color: "green-text-gradient" },
        { name: "Figma", color: "pink-text-gradient" }
      ],
      video: "/videos/safesiteplus-demo.mp4",
      videoPoster: "/images/safesiteplus-poster.jpg",
      images: [
        "/images/safesiteplus-dashboard.jpg",
        "/images/safesiteplus-incident.jpg",
        "/images/safesiteplus-chatbot.jpg",
        "/images/safesiteplus-reporting.jpg"
      ]
    }
  },
  {
    id: "floodaware",
    name: "FloodAware",
    shortDescription:
      "AI prototype for early flood-risk assessment and preparedness guidance using terrain images or coordinates.",
    description:
      "FloodAware is a prototype **AI system** for early **flood-risk assessment**. Users can upload images or provide coordinates to receive **risk insights** and **preparedness guidance**, making flood intelligence more accessible for communities and response teams.",
    tags: [
      {
        name: "Next.js",
        color: "blue-text-gradient",
      },
      {
        name: "Tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "FastAPI",
        color: "green-text-gradient",
      },
      {
        name: "Python",
        color: "yellow-text-gradient",
      },
      {
        name: "Gemini",
        color: "cyan-text-gradient",
      },
    ],
    image: floodAwareCover,
    source_code_link: "https://github.com/itshahryar/flood-risk-frontend/",
    isLive: false,
    type: "solo",
    details: {
      problemIntro: "Communities often lack **timely information** about flood risks, leading to inadequate preparation.",
      problemPoints: [
        "**Delayed flood risk information** reaches communities",
        "**Inadequate preparation** for flood emergencies",
        "**Traditional monitoring systems** are expensive",
        "**Limited accessibility** to flood risk data for all communities"
      ],
      solutionIntro: "FloodAware provides an **AI-powered system** that helps communities assess and prepare for flood risks.",
      solutionPoints: [
        "**Image upload functionality** for flood risk analysis",
        "**Coordinate-based risk assessment** system",
        "**Intelligent AI algorithms** for risk evaluation",
        "**Safety recommendations** based on risk levels",
        "**Accessible platform** for all communities"
      ],
      scopeIntro: "FloodAware is designed to provide communities and emergency responders with accessible flood risk assessment tools.",
      scopePoints: [
        "User-friendly interface for non-technical users",
        "Real-time flood risk analysis and reporting",
        "Integration with weather forecasting services",
        "Multi-language support for diverse communities",
        "Mobile accessibility for field use",
        "Data visualization for risk communication"
      ],
      tools: [
        { name: "VS Code", color: "blue-text-gradient" },
        { name: "Vercel", color: "cyan-text-gradient" },
        { name: "GitHub", color: "orange-text-gradient" }
      ],
      images: [
        "/images/floodaware-upload.jpg",
        "/images/floodaware-analysis.jpg",
        "/images/floodaware-dashboard.jpg"
      ]
    }
  },
  {
    id: "legal-chatbot",
    name: "LLM-Powered Legal Chatbot",
    shortDescription:
      "Full-stack RAG legal chatbot that searches case law by meaning using natural language queries.",
    description:
      "A **full-stack** Legal LLM chatbot that lets you **search legal case** using **natural language** and instantly find the most **relevant case law**. Built on a **RAG pipeline** — documents are **chunked**, **embedded**, and stored in **Pinecone**. At query time, your question is matched by **meaning**, not by exact words.",
    tags: [
      {
        name: "Next.js",
        color: "blue-text-gradient",
      },
      {
        name: "LangChain",
        color: "orange-text-gradient",
      },
      {
        name: "Pinecone",
        color: "green-text-gradient",
      },
      {
        name: "Voyage Embeddings",
        color: "purple-text-gradient",
      },
      {
        name: "Tailwind CSS",
        color: "pink-text-gradient",
      },
    ],
    image: legal,
    source_code_link: "https://github.com/itshahryar/legal-semantic-webapp",
    isLive: true,
    liveLink: "https://legal-semantic-search-kappa.vercel.app/",
    type: "llm-rag",
    details: {
      problemIntro: "Legal professionals and researchers often struggle to efficiently search through **vast amounts of legal documents** and case law to find relevant information.",
      problemPoints: [
        "**Time-consuming manual search** through legal databases",
        "**Difficulty finding relevant case law** for specific legal queries",
        "**Inefficient keyword-based search** that misses semantic meaning",
        "**Lack of natural language interface** for legal research"
      ],
      solutionIntro: "A full-stack Legal LLM chatbot that enables **semantic search** of legal cases using natural language queries, powered by **RAG architecture**.",
      solutionPoints: [
        "**Natural language interface** for querying legal documents",
        "**RAG pipeline** for semantic search and retrieval",
        "**Vector embeddings** for meaning-based matching",
        "**Instant retrieval** of most relevant case law",
        "**Scalable document processing** and storage"
      ],
      scopeIntro: "The Legal Chatbot is designed to provide legal professionals, researchers, and students with an intelligent tool for efficient legal research.",
      scopePoints: [
        "Document chunking and embedding pipeline",
        "Vector database storage with Pinecone",
        "Semantic search with Voyage Embeddings",
        "User-friendly chatbot interface",
        "Real-time query processing and response",
        "Scalable architecture for large document collections"
      ],
      tools: [
        { name: "VS Code", color: "blue-text-gradient" },
        { name: "GitHub", color: "gray-text-gradient" },
        { name: "Vercel", color: "black-text-gradient" }
      ],
      images: [
        "/images/legal-chatbot-home.jpg",
        "/images/legal-chatbot-search.jpg",
        "/images/legal-chatbot-results.jpg",
        "/images/legal-chatbot-architecture.jpg"
      ]
    }
  },
  {
    id: "aicareercoach",
    name: "AI Career Coach",
    shortDescription:
      "Job-readiness platform for resume building, tailored cover letters, and AI-powered interview practice.",
    description:
      "AI Career Coach is a **job-readiness platform** that supports **resume building**, **personalized cover letter generation**, and **interview practice** with **AI feedback**. It also offers practical career insights to help users make better next-step decisions.",
    tags: [
      {
        name: "Next.js",
        color: "blue-text-gradient",
      },
      {
        name: "Tailwind CSS",
        color: "pink-text-gradient",
      },
      {
        name: "Shadcn UI",
        color: "red-text-gradient",
      },
      {
        name: "Prisma",
        color: "purple-text-gradient",
      },
      {
        name: "NeonDB",
        color: "green-text-gradient",
      },
      {
        name: "Clerk",
        color: "orange-text-gradient",
      },
      {
        name: "Gemini AI",
        color: "cyan-text-gradient",
      },
      {
        name: "Inngest",
        color: "yellow-text-gradient",
      },
      {
        name: "vercel",
        color: "black-text-gradient",
      },
    ],
    image: aiCareerCover,
    source_code_link: "https://github.com/itshahryar/Mern-ai-career-coach",
    isLive: false,
    type: "solo",
    details: {
      problemIntro: "Job seekers often struggle with creating **professional application materials** and preparing for interviews.",
      problemPoints: [
        "**Difficulty creating professional resumes**",
        "**Challenges writing tailored cover letters**",
        "**Limited access to interview preparation resources**",
        "**Lack of personalized career guidance** and feedback"
      ],
      solutionIntro: "AI Career Coach is an **AI-powered platform** that helps users build professional application materials and prepare for interviews.",
      solutionPoints: [
        "**Professional resume building tools**",
        "**Personalized cover letter generation**",
        "**Interview practice** with real-time AI feedback",
        "**Career insights** and industry trends",
        "**Job recommendations** based on user profile"
      ],
      scopeIntro: "AI Career Coach is designed to provide comprehensive career development tools for job seekers at all levels.",
      scopePoints: [
        "User profile management with career history",
        "Resume and cover letter templates",
        "AI-powered content generation and optimization",
        "Mock interview simulations with feedback",
        "Career path recommendations",
        "Integration with job boards and LinkedIn"
      ],
      tools: [
        { name: "VS Code", color: "blue-text-gradient" },
        { name: "Notion", color: "gray-text-gradient" },
        { name: "Vercel", color: "black-text-gradient" },
        { name: "Clerk", color: "orange-text-gradient" }
      ],
      video: "/videos/careercoach-demo.mp4",
      videoPoster: "/images/careercoach-poster.jpg",
      images: [
        "/images/careercoach-dashboard.jpg",
        "/images/careercoach-resume.jpg",
        "/images/careercoach-interview.jpg",
        "/images/careercoach-insights.jpg"
      ]
    }
  },
  {
    id: "aifinanceplatform",
    name: "AI Finance Platform",
    shortDescription:
      "Full-stack finance platform combining account management with AI-assisted insights and automated tracking.",
    description:
      "A **full-stack** finance platform that combines **secure account management** with **AI-assisted insights**, **analytics**, and **automation**. It is built to make financial tracking and decision-making clearer, faster, and more reliable.",
    tags: [
      {
        name: "next.js",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind css",
        color: "pink-text-gradient",
      },
      {
        name: "prisma",
        color: "purple-text-gradient",
      },
      {
        name: "gemini-ai",
        color: "orange-text-gradient",
      },
      {
        name: "Shadcn UI",
        color: "red-text-gradient",
      },
      {
        name: "clerk",
        color: "red-text-gradient",
      },
      {
        name: "vercel",
        color: "black-text-gradient",
      },
      {
        name: "inngest",
        color: "green-text-gradient",
      },
    ],
    image: financeCover,
    source_code_link: "https://github.com/itshahryar/next-ai-finance",
    isLive: false,
    type: "solo",
    details: {
      problemIntro: "Managing personal finances can be overwhelming with **multiple accounts** and investments to track.",
      problemPoints: [
        "**Difficulty tracking multiple financial accounts**",
        "**Complex investment portfolio management**",
        "**Lack of real-time financial insights**",
        "**Limited tools** for informed financial decision-making"
      ],
      solutionIntro: "The AI Finance Platform is a **full-stack solution** offering real-time financial insights and analytics.",
      solutionPoints: [
        "**Real-time financial insights** and analytics",
        "**Secure user management** and data protection",
        "**Intelligent automation** for routine tasks",
        "**Expense tracking** and categorization",
        "**Investment analysis** and recommendations"
      ],
      scopeIntro: "The AI Finance Platform is designed to provide individuals with comprehensive financial management tools.",
      scopePoints: [
        "Account aggregation from multiple financial institutions",
        "Budget creation and expense tracking",
        "Investment portfolio analysis",
        "Financial goal setting and tracking",
        "AI-powered financial insights and recommendations",
        "Secure data encryption and privacy protection"
      ],
      tools: [
        { name: "VS Code", color: "blue-text-gradient" },
        { name: "Postman", color: "orange-text-gradient" },
        { name: "Clerk", color: "red-text-gradient" },
        { name: "Vercel", color: "black-text-gradient" }
      ],
      images: [
        "/images/finance-dashboard.jpg",
        "/images/finance-analytics.jpg",
        "/images/finance-investments.jpg",
        "/images/finance-budget.jpg"
      ]
    }
  },
  {
    id: "mernreal-estate",
    name: "MERN Real-Estate",
    shortDescription:
      "Full-stack real estate marketplace for buying, selling, and renting properties with clean listing discovery.",
    description:
      "SherryEstate is a **full-stack real estate application** for buying, selling, and renting properties. It focuses on **intuitive property discovery**, clean listing management, and reliable backend workflows with **Firebase** and **MongoDB integration**.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "Node.js",
        color: "green-text-gradient",
      },
      {
        name: "Firebase",
        color: "orange-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/itshahryar/mern-realEstate",
    isLive: false,
    type: "solo",
    details: {
      problemIntro: "The real estate market often lacks **transparency and efficiency** in property transactions.",
      problemPoints: [
        "**Limited transparency** in property transactions",
        "**Inefficient processes** for buyers and sellers",
        "**Difficulty finding suitable properties**",
        "**Complex navigation** of real estate procedures"
      ],
      solutionIntro: "SherryEstate is a **comprehensive real estate application** that simplifies property transactions.",
      solutionPoints: [
        "**Intuitive property search interface**",
        "**Streamlined buying**, selling, and renting processes",
        "**Powerful filtering** and search functionality",
        "**Seamless integration** with Firebase and MongoDB",
        "**User-friendly dashboard** for property management"
      ],
      scopeIntro: "SherryEstate is designed to provide a complete property management solution for buyers, sellers, and agents.",
      scopePoints: [
        "Property listing and search functionality",
        "User authentication and profile management",
        "Saved searches and favorites",
        "Property comparison tools",
        "Messaging system for buyer-seller communication",
        "Document management for transactions"
      ],
      tools: [
        { name: "VS Code", color: "blue-text-gradient" },
        { name: "Postman", color: "orange-text-gradient" },
        { name: "GitHub", color: "orange-text-gradient" },
        { name: "Firebase", color: "orange-text-gradient" }
      ],
      images: [
        "/images/realestate-home.jpg",
        "/images/realestate-search.jpg",
        "/images/realestate-property.jpg",
        "/images/realestate-dashboard.jpg"
      ]
    }
  },
  {
    id: "proteoaging-oocytes",
    name: "ProteoAging-Oocytes",
    shortDescription:
      "Bioinformatics platform helping researchers analyze gene expression and DEGs via interactive visualizations.",
    description:
      "A **client-focused bioinformatics platform** that helps students and researchers **analyze gene expression** and interpret **DEGs** through **interactive visualizations** and **structured data exploration**. The UI is designed to make complex biological analysis more approachable.",
    tags: [
      { name: "Bioinformatics", color: "green-text-gradient" },
      { name: "Data Visualization", color: "blue-text-gradient" },
      { name: "React", color: "cyan-text-gradient" },
      { name: "Tailwind CSS", color: "pink-text-gradient" },
      { name: "JavaScript", color: "yellow-text-gradient" },
      { name: "GitHub", color: "black-text-gradient" },
      { name: "Responsive UI", color: "orange-text-gradient" }
    ],
    image: bio,
    source_code_link: "https://github.com/itshahryar/ProteoAging-Oocytes",
    isLive: false,
    type: "client-project",
    details: {
      problemIntro: "Researchers and students in biology often struggle with analyzing **complex gene expression data** and visualizing differentially expressed genes in an intuitive way.",
      problemPoints: [
        "**Difficulty interpreting raw gene/proteomics data**",
        "**Challenges creating meaningful visualizations** of biological data",
        "**Limited tools for non-programmers** to analyze gene expression",
        "**Need for structured presentation** of complex biological datasets"
      ],
      solutionIntro: "A user-friendly bioinformatics platform that transforms raw gene expression data into **interactive visualizations** and structured tables.",
      solutionPoints: [
        "**Gene search functionality** with detailed information retrieval",
        "**Interactive visualizations** for differentially expressed genes",
        "**Structured data tables** with filtering and analysis capabilities",
        "**Dark mode** for comfortable extended research sessions",
        "**Responsive design** for use on various devices"
      ],
      scopeIntro: "A comprehensive bioinformatics platform designed to make gene expression analysis accessible to students and researchers without programming knowledge.",
      scopePoints: [
        "Gene database with search and retrieval capabilities",
        "Visualization tools for gene expression patterns",
        "Data analysis and filtering options",
        "Export functionality for research data",
        "User-friendly interface optimized for research workflows",
        "Dark mode support for extended use"
      ],
      tools: [
        { name: "VS Code", color: "blue-text-gradient" },
        { name: "GitHub", color: "gray-text-gradient" }
      ],
      images: [
        "/images/proteoaging-home.jpg",
        "/images/proteoaging-search.jpg",
        "/images/proteoaging-visualization.jpg",
        "/images/proteoaging-data.jpg"
      ]
    }
  },
  {
    id: "client-portfolios",
    name: "Portfolio Websites",
    shortDescription:
      "Custom responsive portfolio websites crafted for a medical professional, a digital artist, and a graphic designer.",
    description:
      "A collection of **three custom portfolio websites** built for a **medical professional**, a **digital artist**, and a **graphic designer**. Each site is tailored to its owner's domain—balancing **trust-focused storytelling**, **visual-first galleries**, and **responsive performance**.",
    tags: [
      { name: "React", color: "cyan-text-gradient" },
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "Vite", color: "blue-text-gradient" },
      { name: "Tailwind CSS", color: "pink-text-gradient" },
      { name: "JavaScript", color: "yellow-text-gradient" },
      { name: "Responsive Design", color: "green-text-gradient" },
      { name: "UI/UX", color: "orange-text-gradient" }
    ],
    image: portfolioCover,
    isLive: false,
    type: "client-portfolio",
    subProjects: [
      {
        title: "Medical Portfolio",
        description:
          "Trust-focused portfolio presenting clinical rotations, research publications, credentials, and achievements.",
        image: doctorPortfolioImage,
        source_code_link: "https://github.com/itshahryar/doctor-portfolio",
        liveLink: "https://dr-ibtisam.vercel.app/"
      },
      {
        title: "Digital Artist Portfolio",
        description:
          "Visual-first portfolio spotlighting illustration galleries, personal storytelling, and commission inquiries.",
        image: artistPortfolioImage,
        source_code_link: "https://github.com/itshahryar/Artist-portfolio",
        liveLink: "https://artist-portfolio-azure.vercel.app/"
      },
      {
        title: "Graphic Designer Portfolio",
        description:
          "Modern responsive portfolio showcasing design case studies, skills, experience, and client testimonials.",
        image: hamnaPortfolioImage,
        source_code_link: "https://github.com/itshahryar/client-portfolio",
        liveLink: "https://hamnas-portfolio.vercel.app/"
      }
    ],
    details: {
      problemIntro: "Professionals across **medicine, illustration, and graphic design** each need a digital presence tailored to their audience—generic templates rarely capture domain credibility or visual identity.",
      problemPoints: [
        "**Medical professionals** need structured presentation of clinical rotations, research, and academic credentials",
        "**Digital artists** need distraction-free galleries and clear commission inquiry flows",
        "**Graphic designers** need cohesive case-study hierarchy across desktop, tablet, and mobile",
        "**Consistent performance** and responsive layouts without sacrificing custom branding"
      ],
      solutionIntro: "Designed and built **three bespoke, responsive portfolio websites**, each shaped around its client's industry, content structure, and conversion goals.",
      solutionPoints: [
        "**Medical Portfolio:** Academic profile, research publications, clinical rotations, and networking links",
        "**Artist Portfolio:** Visual-first artwork gallery, creative biography, testimonials, and commission inquiries",
        "**Graphic Designer Portfolio:** Categorized project showcase, skills, experience timeline, and client contact",
        "**Tailored visual hierarchy** and mobile-first responsiveness across all three builds"
      ],
      scopeIntro: "End-to-end design and frontend development for three distinct client websites—from content architecture and UI design to deployment on Vercel.",
      scopePoints: [
        "Domain-specific content architecture and storytelling",
        "Responsive layouts built with React, Next.js, and Tailwind CSS",
        "Custom galleries, timelines, and credential showcases",
        "Commission and client inquiry contact flows",
        "Performance optimization and Vercel deployment",
        "Clean, maintainable component structure"
      ],
      tools: [
        { name: "VS Code", color: "blue-text-gradient" },
        { name: "GitHub", color: "gray-text-gradient" },
        { name: "Vercel", color: "cyan-text-gradient" }
      ],
      images: [
        "/images/doctor-portfolio-home.jpg",
        "/images/artist-portfolio-home.jpg",
        "/images/graphic-designer-home.jpg"
      ]
    }
  },
  {
    id: "mealmentor-ui",
    name: "MealMentor - UI",
    shortDescription:
      "UI/UX concept simplifying meal planning for busy parents with personalized recipes and grocery flows.",
    description:
      "MealMentor is a **UI/UX concept** focused on reducing **meal-planning friction** for busy parents through **personalized recipes**, **dietary-aware recommendations**, **grocery planning**, and guided cooking flows.",
    tags: [
      {
        name: "Figma",
        color: "pink-text-gradient",
      },
    ],
    image: hci,
    source_code_link:
      "https://www.figma.com/design/QlqOhw2cJg8llLHrX7S4ib/MealMentor-HCI-Lab-Terminal?node-id=0-1&p=f&t=YSSEaiYXV8GAu70L-0",
    isLive: false,
    type: "ui-ux",
    details: {
      problemIntro: "Busy parents often struggle with **meal planning** and finding recipes that match their dietary needs.",
      problemPoints: [
        "**Difficulty planning meals** for busy schedules",
        "**Challenges finding recipes** for specific dietary needs",
        "**Inefficient grocery list management**",
        "**Lack of personalized meal recommendations**"
      ],
      solutionIntro: "MealMentor simplifies meal planning by offering **personalized recipes** and grocery management tools.",
      solutionPoints: [
        "**Personalized recipe recommendations** based on ingredients",
        "**Dietary-specific meal planning options**",
        "**Integrated grocery list management**",
        "**Meal reminders** and planning calendar",
        "**Visual cooking guides** and instructions"
      ],
      scopeIntro: "MealMentor is designed to provide a complete meal planning solution for busy individuals and families.",
      scopePoints: [
        "User profile with dietary preferences and restrictions",
        "Recipe database with filtering options",
        "Weekly meal planning calendar",
        "Automated grocery list generation",
        "Nutritional information tracking",
        "Integration with grocery delivery services"
      ],
      tools: [
        { name: "Figma", color: "pink-text-gradient" },
      ],
      images: [
        "/images/mealmentor-home.jpg",
        "/images/mealmentor-recipes.jpg",
        "/images/mealmentor-grocery.jpg",
        "/images/mealmentor-planning.jpg"
      ]
    }
  },
];
