import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { FaCode, FaMobileAlt, FaRobot, FaBrain, FaEye } from "react-icons/fa";
import { skillAreas } from "../constants";

const iconMap = {
  web:      <FaCode />,
  app:      <FaMobileAlt />,
  rag:      <FaBrain />,
  agentic:  <FaRobot />,
  cv:       <FaEye />,
};

const Skills = () => {
  const [activeId, setActiveId] = useState("web");
  const active = skillAreas.find((s) => s.id === activeId);

  return (
    <section className="pt-8 pb-20">
      {/* Header */}
      <div className="mb-10">
        <p className="text-secondary uppercase text-xs tracking-[0.25em] mb-2">
          Expertise
        </p>
        <h1 className="text-white text-2xl md:text-3xl font-bold tracking-tight">
          A practical,{" "}
          <span className="text-[#915EFF]">product-focused</span> skillset.
        </h1>
        <p className="mt-2 text-secondary text-[14px] max-w-2xl leading-relaxed">
          Full-stack web and mobile development, AI integrations, agentic workflows,
          and computer vision — built to ship real products.
        </p>
      </div>

      {/* Two-panel layout */}
      <div className="flex flex-col md:flex-row gap-5 min-h-[520px]">

        {/* ── Left sidebar ── */}
        <div className="md:w-[260px] flex-shrink-0 flex flex-col gap-1.5">
          <p className="text-[#915EFF] uppercase text-[11px] tracking-[0.2em] font-semibold mb-2 px-1">
            Skill Areas
          </p>

          {skillAreas.map((area) => {
            const isActive = area.id === activeId;
            return (
              <button
                key={area.id}
                onClick={() => setActiveId(area.id)}
                className={`w-full text-left rounded-xl px-3 py-3 transition-all duration-300 flex items-start gap-2.5 group
                  ${
                    isActive
                      ? "bg-[#1a0f2e] border border-[#915EFF]/60 shadow-lg shadow-[#915EFF]/15"
                      : "bg-white/[0.03] hover:bg-white/[0.07] border border-white/10"
                  }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0 mt-0.5
                    ${isActive ? "bg-[#915EFF]/20 text-[#915EFF]" : "bg-white/5 text-secondary group-hover:bg-[#915EFF]/15 group-hover:text-[#915EFF]"}`}
                >
                  {iconMap[area.id]}
                </span>

                <div>
                  <p className={`text-sm font-semibold leading-tight ${isActive ? "text-white" : "text-white/80 group-hover:text-white"}`}>
                    {area.title}
                  </p>
                  <p className={`text-[11px] mt-1 leading-relaxed line-clamp-2 ${isActive ? "text-[#aaa6c3]" : "text-white/35 group-hover:text-white/55"}`}>
                    {area.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* ── Right detail panel ── */}
        <div className="flex-1 bg-white/[0.03] border border-white/10 rounded-2xl p-5 md:p-6 flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-5 h-full"
            >
              {/* Panel header */}
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-xl bg-[#915EFF]/20 border border-[#915EFF]/40 flex items-center justify-center text-2xl text-[#915EFF]">
                  {iconMap[active.id]}
                </span>
                <div>
                  <h2 className="text-white text-xl font-bold leading-tight">
                    {active.title}
                  </h2>
                  <p className="text-white/50 text-[13px] mt-0.5 leading-relaxed">
                    {active.subtitle}
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-white/10" />

              {/* Key Capabilities */}
              <div>
                <p className="text-[#915EFF] uppercase text-[11px] tracking-[0.2em] font-semibold mb-3">
                  Key Capabilities
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {active.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="flex items-center gap-2 bg-white/[0.05] border border-white/10 rounded-lg px-3 py-2 hover:border-[#915EFF]/40 transition-colors duration-200"
                    >
                      <svg
                        className="w-3.5 h-3.5 text-[#915EFF] flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-white/80 text-[12px]">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Technologies */}
              <div>
                <p className="text-[#915EFF] uppercase text-[11px] tracking-[0.2em] font-semibold mb-3">
                  Core Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {active.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-[#915EFF]/10 border border-[#915EFF]/25 text-white/75 text-[12px] hover:bg-[#915EFF]/20 hover:text-white hover:border-[#915EFF]/50 transition-all duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="mt-auto pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-white hover:bg-white/90 text-black text-xs font-semibold px-4 py-2 rounded-lg shadow hover:shadow-md transition-all duration-200"
                >
                  Get started with {active.title}
                </a>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default SectionWrapper(Skills, "expertise");
