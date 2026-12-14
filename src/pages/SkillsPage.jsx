import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "../hoc";
import {
  FaCode,
  FaMobileAlt,
  FaRobot,
  FaBrain,
  FaEye,
  FaArrowRight,
} from "react-icons/fa";
import { skillAreas } from "../constants";

const iconMap = {
  web: FaCode,
  app: FaMobileAlt,
  rag: FaBrain,
  agentic: FaRobot,
  cv: FaEye,
};

const Skills = () => {
  const [activeId, setActiveId] = useState("web");
  const navigate = useNavigate();
  const active = skillAreas.find((s) => s.id === activeId) || skillAreas[0];
  const ActiveIcon = iconMap[active.id];

  const handleContactClick = () => {
    navigate("/");
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  return (
    <section className="pt-8 pb-20">
      {/* ── Editorial Header ──────────────────────── */}
      <div className="mb-10">
        <p className="text-secondary uppercase text-sm tracking-wider">
          Expertise
        </p>
        <h1 className="text-white text-3xl font-bold mt-1">Skills.</h1>
        <p className="mt-3 text-secondary text-[16px] max-w-2xl leading-relaxed">
          Practical engineering across full-stack web and mobile apps, AI systems,
          chatbots, agentic workflows, and computer vision.
        </p>
      </div>

      {/* ── Connected Two-Panel Layout ────────────── */}
      <div className="flex flex-col md:flex-row gap-6 items-stretch">
        {/* Left Sidebar */}
        <div className="md:w-[270px] flex-shrink-0 flex flex-col gap-2">
          {skillAreas.map((area) => {
            const Icon = iconMap[area.id];
            const isActive = area.id === activeId;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => setActiveId(area.id)}
                className={`w-full text-left rounded-xl px-3.5 py-3.5 transition-all duration-200 flex items-start gap-3 border group ${
                  isActive
                    ? "bg-[#100d25] border-[#915EFF]/50 shadow-lg shadow-black/20"
                    : "bg-white/[0.02] hover:bg-white/[0.05] border-white/[0.07] hover:border-white/15"
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0 mt-0.5 transition-colors ${
                    isActive
                      ? "bg-[#915EFF]/20 text-[#915EFF]"
                      : "bg-white/[0.05] text-secondary group-hover:text-white"
                  }`}
                >
                  {Icon && <Icon />}
                </span>

                <div className="min-w-0">
                  <p
                    className={`text-sm font-semibold leading-snug transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-white-100/80 group-hover:text-white"
                    }`}
                  >
                    {area.title}
                  </p>
                  <p className="text-xs text-secondary/75 mt-1 leading-relaxed line-clamp-2">
                    {area.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Detail Panel */}
        <div className="flex-1 rounded-2xl bg-[#100d25]/80 border border-white/[0.08] p-6 md:p-8 flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6 h-full"
            >
              {/* Panel Header */}
              <div className="flex items-start gap-4">
                <span className="w-12 h-12 rounded-xl bg-[#915EFF]/15 border border-[#915EFF]/35 flex items-center justify-center text-xl text-[#915EFF] flex-shrink-0">
                  {ActiveIcon && <ActiveIcon />}
                </span>
                <div>
                  <h2 className="text-white text-xl font-bold leading-snug">
                    {active.title}
                  </h2>
                  <p className="text-secondary text-sm mt-1 leading-relaxed max-w-2xl">
                    {active.subtitle}
                  </p>
                </div>
              </div>

              <div className="h-[1px] w-full bg-white/[0.08]" />

              {/* Capabilities */}
              <div>
                <p className="text-secondary uppercase text-[11px] tracking-[0.18em] font-medium mb-3.5">
                  Capabilities
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {active.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-white-100/85 text-sm leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#915EFF] mt-2 flex-shrink-0" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Core Technologies */}
              <div>
                <p className="text-secondary uppercase text-[11px] tracking-[0.18em] font-medium mb-3">
                  Core Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {active.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-secondary text-xs hover:text-white hover:border-white/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="mt-auto pt-4 border-t border-white/[0.06]">
                <button
                  type="button"
                  onClick={handleContactClick}
                  className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/15 hover:border-[#915EFF]/60 bg-white/[0.03] hover:bg-[#915EFF]/10 text-white-100 hover:text-white text-xs font-medium transition-all duration-300"
                >
                  <span>Start a project in {active.title}</span>
                  <FaArrowRight className="text-[10px] text-[#915EFF] transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default SectionWrapper(Skills, "skills");
