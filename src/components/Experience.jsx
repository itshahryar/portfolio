import React from "react";
import { motion } from "framer-motion";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";

const renderPoint = (text) =>
  text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="text-[#a78bfa] font-medium">
        {part}
      </span>
    ) : (
      part
    )
  );

const ExperienceCard = ({ experience, index }) => {
  const isCurrent = experience.date.includes("Present");

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-3 md:gap-8 items-start relative"
    >
      {/* ── Left: date ── */}
      <div className="flex md:flex-col items-center md:items-end justify-between md:justify-start gap-1.5 md:pr-6 md:pt-6 text-left md:text-right">
        <span className="text-[13px] font-mono text-white/55 leading-tight">
          {isCurrent
            ? experience.date.split("Present").map((part, i, arr) =>
                i < arr.length - 1 ? (
                  <span key={i}>
                    {part}
                    <span className="text-green-400">Present</span>
                  </span>
                ) : (
                  <span key={i}>{part}</span>
                )
              )
            : experience.date}
        </span>
      </div>

      {/* ── Spine dot ── */}
      <div className="hidden md:block absolute left-[180px] top-7 z-10 -translate-x-1/2">
        <div className="w-3 h-3 rounded-full ring-4 ring-[#050816] bg-[#915EFF]" />
      </div>

      {/* ── Right: card ── */}
      <div
        className={`rounded-xl border p-6 md:p-7 flex flex-col gap-4 transition-colors duration-200 ${
          isCurrent
            ? "bg-[#1a0f2e] border-[#915EFF]/30 hover:border-[#915EFF]/50"
            : "bg-[#110e22] border-white/[0.07] hover:border-white/15"
        }`}
      >
        {/* Card header */}
        <header>
          <h2 className="text-white text-base font-semibold leading-snug">
            {experience.title}
          </h2>
          <span className="text-[#915EFF] text-sm font-medium mt-0.5 inline-block">
            {experience.company_name}
          </span>
        </header>

        {/* Divider */}
        <div className="border-t border-white/[0.06]" />

        {/* Bullet points */}
        <ul className="flex flex-col gap-2.5">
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
              <p className="text-white/65 text-sm leading-relaxed flex-1">
                {renderPoint(point)}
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
    <section className="pt-6 pb-16">
      {/* ── Section header ── */}
      <div className="pb-7 border-b border-white/[0.07] mb-10">
        <p className="text-secondary uppercase text-sm tracking-wider">
          What I have done so far
        </p>
        <h1 className="text-white text-3xl font-bold mt-1">
          Work Experience.
        </h1>
        <p className="mt-3 text-secondary text-[16px] max-w-2xl leading-relaxed">
          Roles across AI engineering, full-stack web and mobile development,
          and production product delivery.
        </p>
      </div>

      {/* ── Timeline ── */}
      <div className="relative">
        {/* Vertical spine */}
        <div className="hidden md:block absolute left-[180px] top-7 bottom-7 w-px bg-gradient-to-b from-[#915EFF]/30 via-white/10 to-transparent" />

        <div className="flex flex-col gap-6">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={`exp-${index}`}
              experience={experience}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionWrapper(Experience, "work");
