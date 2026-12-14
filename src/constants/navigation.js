import {
  FaInstagram,
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaCertificate,
  FaCode,
} from "react-icons/fa";

export const navLinks = [
  { label: "Home", to: "/", key: "Home" },
  { label: "Experience", to: "/experience", key: "Experience" },
  { label: "Expertise", to: "/skills", key: "Skills" },
  { label: "Projects", to: "/projects", key: "Works" },
  { label: "Credentials", to: "/certifications", key: "Certifications" },
];

export const socialLinks = [
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-shahryar-amjad-270185364/",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/itshahryar",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    href: "https://www.instagram.com/shahryar.ig/",
  },
  {
    icon: FaFacebook,
    label: "Facebook",
    href: "https://www.facebook.com/share/1Ao4ESuB99/",
  },
];

export const quickLinks = [
  {
    icon: FaCertificate,
    title: "Credentials & Certifications",
    description:
      "Academic credentials, certifications, experience letters, workshops, and recommendation letters for admissions and scholarships.",
    path: "/certifications",
  },
  {
    icon: FaCode,
    title: "Expertise",
    description:
      "Web development, app development, AI integrations, agentic workflows, LLM RAG, and computer vision.",
    path: "/skills",
  },
];
