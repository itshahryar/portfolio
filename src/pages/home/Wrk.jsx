import React from "react";
import { useNavigate } from "react-router-dom";
import { projects } from "../../constants";
import { motion } from "framer-motion";
import ProjectCard from "../../components/ProjectCard";

const Wrk = () => {
  const navigate = useNavigate();

  return (
    <section id="home-projects" className="mt-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="mb-16 text-center">
        <p className="text-secondary uppercase text-sm tracking-wider mb-2">
          My Work
        </p>
        <h2 className="text-white text-3xl font-bold">Projects</h2>
        <div className="w-16 h-1 bg-purple-500 mx-auto mt-3 rounded-full"></div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
        {/* Show first 2 projects */}
        {projects.slice(0, 2).map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>

      {/* View All Button */}
      <div className="flex justify-center mt-14">
        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("/projects")}
          className="group inline-flex items-center gap-3 px-6 py-3 rounded-full border border-white/15 hover:border-[#915EFF]/60 bg-white/[0.03] hover:bg-[#915EFF]/10 text-white-100 hover:text-white text-sm font-medium transition-all duration-300 shadow-lg shadow-black/20"
        >
          <span>View all projects</span>
          <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-white/10 text-secondary group-hover:text-white group-hover:bg-[#915EFF]/30 transition-colors">
            {projects.length}
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-[#915EFF] transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </motion.button>
      </div>
    </section>
  );
};

export default Wrk;

