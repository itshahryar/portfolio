import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaCertificate, FaCode, FaArrowRight } from "react-icons/fa";

const quickLinks = [
  {
    icon: FaCertificate,
    title: "Credentials & Certifications",
    description: "Academic credentials, certifications, experience letters, workshops, and recommendation letters for admissions and scholarships.",
    path: "/certifications",
  },
  {
    icon: FaCode,
    title: "Expertise",
    description: "Web development, app development, AI integrations, agentic workflows, LLM RAG, and computer vision.",
    path: "/skills",
  },
];

const QuickLinks = () => {
  const navigate = useNavigate();

  return (
    <section id="quick-links" className="mt-24 px-6 md:px-12 max-w-7xl mx-auto pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

        {/* Left: editorial header */}
        <motion.header
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-4 flex flex-col gap-2"
        >
          <span className="text-[#915EFF] uppercase text-[11px] tracking-[0.25em] font-semibold">
            Explore More
          </span>
          <h2 className="text-white text-2xl md:text-3xl font-bold tracking-tight">
            Explore Further.
          </h2>
          <p className="text-secondary text-[14px] leading-relaxed mt-1">
            Move through the key sections of my portfolio with quick, focused paths.
          </p>
        </motion.header>

        {/* Right: destination strips */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {quickLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <motion.button
                key={link.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                onClick={() => navigate(link.path)}
                className="group w-full text-left bg-[#110e22] border border-white/[0.07] hover:border-[#915EFF]/50 rounded-xl p-5 flex items-center justify-between gap-5 transition-colors duration-200"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="w-11 h-11 rounded-lg bg-[#915EFF]/10 border border-[#915EFF]/25 text-[#915EFF] flex items-center justify-center flex-shrink-0">
                    <Icon className="text-base" />
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="text-white text-[15px] font-semibold leading-tight group-hover:text-[#915EFF] transition-colors duration-200">
                      {link.title}
                    </h3>
                    <p className="text-secondary text-[13px] mt-1 leading-relaxed">
                      {link.description}
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <div className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/10 group-hover:bg-[#915EFF] group-hover:border-[#915EFF] flex items-center justify-center flex-shrink-0 transition-all duration-200">
                  <FaArrowRight className="text-white/50 group-hover:text-white text-xs transition-colors duration-200" />
                </div>
              </motion.button>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default QuickLinks;
