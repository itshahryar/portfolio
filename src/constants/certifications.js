import {
  v3_letter,
  portusx2,
  hpCybersecurity,
  hpResume,
  chineseCourse,
  englishProef,
  unicefCertificate,
  workshop,
  bootcamp,
  word,
  pp,
  gender,
  gender2,
  cui,
} from "../assets";

export const certifications = [
  {
    title: "React Native Internship Completion Letter",
    date: "July 2023 - 01 September 2023",
    issuedBy: "V3 Solutions (Private Limited)",
    image: v3_letter,
    type: "experience",
    downloadTo: "/certificates/react-native-internship.pdf"
  },
  {
    title: "MERN Stack Developer Experience Letter",
    date: "20 July 2024 - 20 September 2024",
    issuedBy: "Portus X",
    image: portusx2,
    type: "experience",
    downloadTo: "/certificates/mern-stack-experience.pdf"
  },
  {
    title: "HP LIFE Cybersecurity Awareness",
    date: "17 August 2025",
    issuedBy: "HP LIFE",
    image: hpCybersecurity,
    type: "credential",
    downloadTo: "/certificates/hp-cybersecurity.pdf"
  },
  {
    title: "HP LIFE Resume Writing",
    date: "9 September 2025",
    issuedBy: "HP LIFE",
    image: hpResume,
    type: "credential",
    downloadTo: "/certificates/hp-resume-writing.pdf"
  },
  {
    title: "Beginners' Chinese: A Taster Course",
    date: "15 February 2025",
    issuedBy: "OpenLearn",
    image: chineseCourse,
    type: "language",
    downloadTo: "/certificates/chinese-course.pdf"
  },
  {
    title: "English Proficiency Certificate",
    date: "14 January 2026",
    issuedBy: "COMSATS University Islamabad",
    image: englishProef,
    type: "language",
    downloadTo: "/certificates/english-proficiency.pdf"
  },
  {
    title: "Child Protection Systems Strengthening",
    date: "2025",
    issuedBy: "UNICEF",
    image: unicefCertificate,
    type: "social-impact",
    downloadTo: "/certificates/unicef-child.pdf"
  },
  {
    title: "Build with AI – Workshop",
    date: "21 April 2025",
    issuedBy: "Google Developer Groups on Campus (GDGoC) - CUI",
    image: workshop,
    type: "workshop",
    downloadTo: "/certificates/gdgoc-ai-workshop.pdf"
  },
  {
    title: "Web Bootcamp with LLM Workflows",
    date: "23 May 2025",
    issuedBy: "GDGoC - CUI",
    certificateId: "3e61c74f-07b0-4979-bc23-188e4e008224",
    image: bootcamp,
    type: "workshop",
    downloadTo: "/certificates/gdgoc-web-bootcamp.pdf"
  },
  {
    title: "Microsoft Specialist: Word (Office 2016)",
    date: "15 November 2020",
    issuedBy: "Microsoft",
    image: word,
    type: "credential",
    downloadTo: "/certificates/ms-word.pdf"
  },
  {
    title: "Microsoft Specialist: PowerPoint (Office 2016)",
    date: "07 January 2021",
    issuedBy: "Microsoft",
    image: pp,
    type: "credential",
    downloadTo: "/certificates/ms-powerpoint.pdf"
  },
  {
    title: "An Introduction to Gender Equality for UN staff",
    date: "28 July 2023",
    issuedBy: "United Nations",
    image: gender,
    type: "social-impact",
    downloadTo: "/certificates/un-gender-equality.pdf"
  },
  {
    title: "Building Gender IQ - Gender Equality",
    date: "July 2023",
    issuedBy: "UN Women",
    image: gender2,
    type: "social-impact",
    downloadTo: "/certificates/un-women-gender.pdf"
  },
  {
    title: "Letter of Recommendation",
    date: "2026",
    issuedBy: "COMSATS University Islamabad",
    image: cui,
    type: "recommendation",
    downloadTo: "/certificates/recommendation-1.pdf"
  },
  {
    title: "Letter of Recommendation",
    date: "2026",
    issuedBy: "COMSATS University Islamabad",
    image: cui,
    type: "recommendation",
    downloadTo: "/certificates/recommendation-2.pdf"
  },
];

export const companyLogos = [
  { name: "Microsoft", logo: "/logos/microsoft.png" },
  { name: "HP", logo: "/logos/hp.png" },
  { name: "UNICEF", logo: "/logos/unicef.png" },
  { name: "Google Developers", logo: "/logos/google-developers.png" },
  { name: "UN Women", logo: "/logos/un-women.png" },
  { name: "OpenLearn", logo: "/logos/open.png" },
  { name: "COMSATS", logo: "/logos/cui-nobg.png" },
];

export const certificationCategories = [
  { key: "All", label: "All" },
  { key: "experience", label: "Experience Letters" },
  { key: "workshop", label: "Workshops" },
  { key: "credential", label: "Credentials" },
  { key: "social-impact", label: "Social Impact" },
  { key: "language", label: "Language" },
];

export const certificationGroupLabels = {
  experience: "Experience Letters",
  workshop: "Workshops & Bootcamps",
  credential: "Credentials & Learnings",
  "social-impact": "Social Impact & Awareness",
  language: "Language Proficiency",
};
