import React from 'react';
import { motion } from 'framer-motion';
import { educationData } from "../../constants";

const Education = () => {
  return (
    <section id="education" className="mt-24 px-6 md:px-12 max-w-7xl mx-auto">

      {/* Section Header */}
      <div className="mb-10">
        <p className="text-secondary uppercase text-xs tracking-[0.25em] mb-2">
          My Educational Journey
        </p>
        <h2 className="text-white text-2xl md:text-3xl font-bold tracking-tight">
          Education.
        </h2>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical spine */}
        <div className="hidden md:block absolute left-[180px] top-3 bottom-3 w-px bg-gradient-to-b from-[#915EFF]/40 via-white/10 to-transparent" />

        <div className="flex flex-col gap-5">
          {educationData.map((edu, index) => {
            const isCurrent = edu.year && edu.year.includes("Present");

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-3 md:gap-8 items-center"
              >
                {/* Left: year */}
                <div className="md:text-right md:pr-8">
                  <span className="text-[12px] font-mono text-white/40 leading-tight">
                    {isCurrent
                      ? edu.year.split("Present").map((part, i, arr) =>
                          i < arr.length - 1
                            ? <span key={i}>{part}<span className="text-green-400">Present</span></span>
                            : <span key={i}>{part}</span>
                        )
                      : edu.year}
                  </span>
                </div>

                {/* Spine dot */}
                <div className="hidden md:block absolute left-[180px] -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#915EFF] ring-4 ring-[#050816] z-10" />

                {/* Card */}
                <div className="flex items-center gap-4 bg-[#110e22] border border-white/[0.07] hover:border-[#915EFF]/25 rounded-xl px-4 py-3.5 transition-colors duration-200">
                  <div>
                    <p className="text-white text-[14px] font-semibold leading-tight">
                      {edu.school}
                    </p>
                    <p className="text-[#915EFF] text-[13px] mt-0.5">
                      {edu.level}
                    </p>
                    {(edu.percentage || edu.marks) && (
                      <p className="text-white/30 text-[12px] mt-0.5 font-mono">
                        {edu.percentage ? `${edu.percentage}%` : edu.marks}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

    </section>
  );
};

export default Education;
