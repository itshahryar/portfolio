import {
  web2,
  web3,
  backend,
  compV,
} from "../assets";

export const services = [
  {
    title: "Full Stack Web Developer",
    subtitle: "(MERN, Next.js & FastAPI)",
    icon: web2,
  },
  {
    title: "Frontend - App Developer",
    subtitle: "(React Native)",
    icon: web3,
  },
  {
    title: "AI & ML Solutions",
    subtitle: "(Intelligent Applications)",
    icon: backend,
  },
  {
    title: "Computer Vision Projects",
    subtitle: "(YOLO & OpenCV)",
    icon: compV,
  },
];

import {
  FaGlobe,
  FaShoppingCart,
  FaBrain,
  FaCode,
  FaServer,
  FaBriefcase,
  FaChartBar,
  FaRobot,
  FaProjectDiagram,
} from "react-icons/fa";

export const serviceGroups = [
  {
    icon: FaCode,
    title: "MERN Applications",
    subtitle: "Full-stack web applications with MongoDB, Express, React, and Node.js.",
    category: "web",
  },
  {
    icon: FaServer,
    title: "Next.js Applications",
    subtitle: "Server-side rendered applications with Next.js framework.",
    category: "web",
  },
  {
    icon: FaShoppingCart,
    title: "E-Commerce Platforms",
    subtitle: "Online stores with payment integration and inventory management.",
    category: "web",
  },
  {
    icon: FaBriefcase,
    title: "Business Applications",
    subtitle: "Custom solutions for business processes and workflows.",
    category: "web",
  },
  {
    icon: FaGlobe,
    title: "Portfolio Websites",
    subtitle: "Personal and professional portfolio sites with modern design.",
    category: "web",
  },
  {
    icon: FaChartBar,
    title: "Dashboard Solutions",
    subtitle: "Data visualization and analytics dashboards.",
    category: "web",
  },
  {
    icon: FaRobot,
    title: "AI Chatbots",
    subtitle: "Intelligent conversational assistants with LLM integration.",
    category: "ai",
  },
  {
    icon: FaBrain,
    title: "AI Analytics",
    subtitle: "Predictive analytics and data-driven insights.",
    category: "ai",
  },
  {
    icon: FaProjectDiagram,
    title: "AI Integration",
    subtitle: "Embedding AI models into existing applications.",
    category: "ai",
  },
];
