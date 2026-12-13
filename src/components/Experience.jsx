import React from "react";
import { motion } from "framer-motion";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import parseDescription from "../utils/parseDescription.jsx";

const ExperienceCard = ({ experience, index, isLast }) => {
  const isCurrent = experience.date.includes("Present");

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-10 items-start relative"
    >
      {/* ── Left: date + badge ── */}
      <div className="flex md:flex-col items-center md:items-end justify-between md:justify-start gap-1.5 md:pr-8 md:pt-5 text-left md:text-right">
        <span className="text-[13px] font-mono text-white/50 leading-tight">
          {isCurrent
            ? experience.date.split("Present").map((part, i, arr) =>
                i < arr.length - 1
                  ? <span key={i}>{part}<span className="text-green-400">Present</span></span>
                  : <span key={i}>{part}</span>
              )
            : experience.date}
        </span>
      </div>

      {/* ── Spine dot ── */}
      <div className="hidden md:block absolute left-[200px] top-6 z-10 -translate-x-1/2">
        <div
          className="w-3 h-3 rounded-full ring-4 ring-[#050816] bg-[#915EFF]"
        />
      </div>

      {/* ── Right: card ── */}
      <div
        className={`rounded-xl border p-5 flex flex-col gap-4 transition-colors duration-200 ${
          isCurrent
            ? "bg-[#1a0f2e] border-[#915EFF]/30 hover:border-[#915EFF]/50"
            : "bg-[#110e22] border-white/[0.07] hover:border-white/15"
        }`}
      >
        {/* Card header */}
        <header className="flex items-center gap-4">
          <div>
            <h2 className="text-white text-[15px] font-semibold leading-tight">
              {experience.title}
            </h2>
            <span className="text-[#915EFF] text-sm font-medium">
              {experience.company_name}
            </span>
          </div>
        </header>

        {/* Divider */}
        <div className="border-t border-white/[0.06]" />

        {/* Bullet points */}
        <ul className="flex flex-col gap-3">
          {experience.points.map((point, i) => (
            <li key={i} className="flex items-start gap-3">
              <svg
                className="w-4 h-4 text-[#915EFF] flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
              <p className="text-white/55 text-sm leading-relaxed flex-1">
                {parseDescription(point)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
};

const Experience = () => {
  return (
    <>
      {/* ── Section header ── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/[0.07] mb-10">
        <div>
          <p className="text-[#915EFF] uppercase text-[11px] tracking-[0.25em] font-semibold mb-2">
            What I have done so far
          </p>
          <h1 className="text-white text-2xl md:text-3xl font-bold tracking-tight">
            Work Experience.
          </h1>
        </div>
      </div>

      {/* ── Timeline ── */}
      <div className="relative">
        {/* Vertical spine */}
        <div className="hidden md:block absolute left-[200px] top-6 bottom-6 w-px bg-gradient-to-b from-[#915EFF]/30 via-white/10 to-transparent" />

        <div className="flex flex-col gap-8">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={`exp-${index}`}
              experience={experience}
              index={index}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");
