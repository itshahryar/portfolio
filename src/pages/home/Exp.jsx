import React from "react";
import { useNavigate } from "react-router-dom";
import { experiences } from "../../constants";
import { motion } from "framer-motion";

const Exp = () => {
  const navigate = useNavigate();

  return (
    <section id="home-experience" className="mt-24 px-6 md:px-12 max-w-7xl mx-auto">

      {/* Section Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="text-secondary uppercase text-xs tracking-[0.25em] mb-2">
            What I have done so far
          </p>
          <h2 className="text-white text-2xl md:text-3xl font-bold tracking-tight">
            Work Experience.
          </h2>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate("/experience")}
          className="inline-flex items-center gap-2 bg-white hover:bg-white/90 text-black text-xs font-semibold px-4 py-2 rounded-lg shadow hover:shadow-md transition-all duration-200 flex-shrink-0"
        >
          View All Experience
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </motion.button>
      </div>

      {/* Timeline strip */}
      <div className="relative">
        {/* Vertical spine */}
        <div className="hidden md:block absolute left-[180px] top-3 bottom-3 w-px bg-gradient-to-b from-[#915EFF]/40 via-white/10 to-transparent" />

        <div className="flex flex-col gap-5">
          {experiences.slice(0, 2).map((exp, index) => {
            const isCurrent = exp.date.includes("Present");

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-3 md:gap-8 items-center"
              >
                {/* Left: date */}
                <div className="md:text-right md:pr-8">
                  <span className="text-[12px] font-mono text-white/40 leading-tight">
                    {isCurrent
                      ? exp.date.split("Present").map((part, i, arr) =>
                          i < arr.length - 1
                            ? <span key={i}>{part}<span className="text-green-400">Present</span></span>
                            : <span key={i}>{part}</span>
                        )
                      : exp.date}
                  </span>
                </div>

                {/* Spine dot */}
                <div className="hidden md:block absolute left-[180px] -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#915EFF] ring-4 ring-[#050816] z-10" />

                {/* Right: role info */}
                <div className="flex items-center justify-between gap-4 bg-[#110e22] border border-white/[0.07] hover:border-[#915EFF]/25 rounded-xl px-4 py-3.5 transition-colors duration-200">
                  <div>
                    <p className="text-white text-[14px] font-semibold leading-tight">
                      {exp.title}
                    </p>
                    <p className="text-[#915EFF] text-[13px] mt-0.5">
                      {exp.company_name}
                    </p>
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

export default Exp;
