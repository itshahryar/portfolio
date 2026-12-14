import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";

import { styles } from "../style";
import { creator } from "../assets";
import { SectionWrapper } from "../hoc";

const About = () => {
  const navigate = useNavigate();

  const handleCollaborateClick = (e) => {
    e.preventDefault();
    navigate("/", { state: { scrollTo: "contact" } });
  };

  return (
    <section className="mt-4 lg:mt-12">
      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
        {/* Left card */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-sm bg-tertiary rounded-2xl border border-purple-500/15 shadow-lg px-6 py-7 flex flex-col items-center"
        >
          <div className="w-full aspect-[4.5/5] rounded-xl bg-black-100 flex items-center justify-center mb-4 overflow-hidden">
            <img
              src={creator}
              alt="Shahryar illustration"
              className="w-3/4 h-auto object-contain opacity-90"
            />
          </div>

          <div className="w-full bg-black-100 rounded-xl px-4 py-3 flex flex-col gap-1">
            <p className="text-white text-sm font-semibold">
              Full-Stack & AI Engineer
            </p>
            <p className="text-secondary text-xs leading-relaxed">
              Building scalable <span className="text-[#915EFF]">web</span> and <span className="text-[#915EFF]">mobile</span> applications, intelligent <span className="text-[#915EFF]">chatbots</span> and <span className="text-[#915EFF]">AI integrations</span>, focused on performance, efficiency and real-world impact.
            </p>
          </div>
        </motion.div>

        {/* Right content */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="flex-1"
        >
          <p
            className={`${styles.sectionSubText} font-mono tracking-[0.25em] text-xs`}
          >
            ABOUT THE ENGINEER
          </p>

          <h2 className="text-white text-xl md:text-2xl lg:text-3xl font-bold tracking-tight mt-2">
            Building <span className="text-[#915EFF]">Software.</span> Integrating <span className="text-[#915EFF]">Intelligence.</span>
          </h2>

          <div className="mt-4 space-y-3 text-secondary text-[14px] md:text-[15px] leading-[24px] max-w-2xl py-4">
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-[#915EFF] mt-2 flex-shrink-0"></span>
                <span><span className="text-[#915EFF]">Software Engineer</span> & <span className="text-[#915EFF]">Full-Stack Developer</span> focused on building scalable and user-friendly full-stack (web & mobile) applications.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-[#915EFF] mt-2 flex-shrink-0"></span>
                <span>Experienced in <span className="text-[#915EFF]">AI Integration</span>, including <span className="text-[#915EFF]">LLM & RAG</span>, chatbots and <span className="text-[#915EFF]">agentic AI</span> workflows.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-[#915EFF] mt-2 flex-shrink-0"></span>
                <span><span className="text-[#915EFF]">BSCS</span>, COMSATS (2025) | <span className="text-[#915EFF]">MSCS</span>, NUML (Ongoing)</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-white text-black text-sm font-semibold shadow hover:shadow-md hover:bg-white/90 transition-all"
            >
              View all work
            </Link>

            <button
              type="button"
              onClick={handleCollaborateClick}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-purple-500/40 text-white text-sm font-semibold hover:bg-purple-500/10 transition-all"
            >
              Let&apos;s collaborate
            </button>

            <a
              href="/Shahryar_Amjad_Resume.pdf"
              download="Shahryar_Amjad_Resume.pdf"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-tertiary border border-white/15 hover:border-[#915EFF]/60 text-white-100 hover:text-white text-sm font-medium transition-all"
            >
              <FaDownload className="text-xs text-[#a78bfa] transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>Grab Resume</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SectionWrapper(About, "about");

