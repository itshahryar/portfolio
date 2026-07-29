import React from "react";
import { useNavigate } from "react-router-dom";
import { experiences } from "../../constants";
import { motion } from "framer-motion";
import parseDescription from "../../utils/parseDescription.jsx";

const ExperiencePreviewCard = ({ experience }) => {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group relative bg-gradient-to-br from-[#1d1836] to-black/40 rounded-2xl p-6 border border-purple-500/10 hover:border-purple-500/25 shadow-lg hover:shadow-purple-800/10 transition-all duration-500 backdrop-blur-sm w-full text-left"
    >
      {/* ── Header ────────────────────────────────── */}
      <div className="flex items-start gap-4 mb-5">
        {/* Icon */}
        <div
          className="flex-shrink-0 w-12 h-12 rounded-xl shadow-md flex items-center justify-center"
          style={{ background: experience.iconBg }}
        >
          <img
            src={experience.icon}
            alt={experience.company_name}
            className="w-6 h-6 object-contain"
          />
        </div>

        {/* Title Block */}
        <div className="flex-1 min-w-0">
          <h3 className="text-white text-base font-semibold leading-tight truncate">
            {experience.title}
          </h3>
          <p className="text-purple-400 text-sm font-medium mt-0.5">
            {experience.company_name}
          </p>
          <p className="text-gray-500 text-xs mt-1 font-mono tracking-wide">
            {experience.date}
          </p>
        </div>
      </div>

      {/* ── Divider ───────────────────────────────── */}
      <div className="border-t border-white/5 mb-4" />

      {/* ── Preview Points ────────────────────────── */}
      <ul className="space-y-2.5">
        {experience.points.slice(0, 2).map((point, index) => (
          <li
            key={`experience-preview-point-${index}`}
            className="text-gray-400 text-sm leading-relaxed flex items-start gap-3"
          >
            <span className="flex-shrink-0 w-1 h-1 bg-purple-500 rounded-full mt-2" />
            <span className="flex-1">{parseDescription(point)}</span>
          </li>
        ))}
      </ul>

      {/* ── More Indicator ────────────────────────── */}
      {experience.points.length > 2 && (
        <p className="text-purple-500/50 text-xs font-medium mt-4 pl-4">
          +{experience.points.length - 2} more
        </p>
      )}
    </motion.div>
  );
};

const Exp = () => {
  const navigate = useNavigate();

  return (
    <section id="home-experience" className="mt-24 px-6 md:px-12 text-center max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="mb-16">
        <p className="text-secondary uppercase text-sm tracking-wider mb-2">
          What I have done so far
        </p>
        <h2 className="text-white text-3xl font-bold">Work Experience</h2>
        <div className="w-16 h-1 bg-purple-500 mx-auto mt-3 rounded-full"></div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {/* Show first 3 experiences */}
        {experiences.slice(0, 3).map((experience, index) => (
          <ExperiencePreviewCard key={index} experience={experience} />
        ))}
      </div>

      {/* View All Button */}
      <div className="flex justify-center mt-10">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/experience")}
          className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg shadow-lg hover:shadow-purple-800/30 transition-all duration-300 flex items-center gap-2"
        >
          View All Experience
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </motion.button>
      </div>
    </section>
  );
};

export default Exp;