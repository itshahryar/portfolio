import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";

import { creator } from "../../assets";
import { SectionWrapper } from "../../hoc";

const About = () => {
  const navigate = useNavigate();

  const handleCollaborateClick = (e) => {
    e.preventDefault();
    navigate("/", { state: { scrollTo: "contact" } });
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <section className="py-10 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* ── Left: Clean Portrait Frame ──────────── */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5 flex justify-center lg:justify-start"
        >
          <div className="relative w-full max-w-sm aspect-[4/4.6] rounded-2xl overflow-hidden bg-[#100d25]/80 border border-white/[0.08] shadow-2xl shadow-black/40">
            <img
              src={creator}
              alt="Shahryar Amjad"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/70 via-transparent to-transparent pointer-events-none" />
          </div>
        </motion.div>

        {/* ── Right: Editorial Bio & Actions ──────── */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="lg:col-span-7"
        >
          <p className="text-secondary uppercase text-sm tracking-wider">
            About the Engineer
          </p>

          <h2 className="text-white text-2xl sm:text-3xl font-bold tracking-tight mt-1">
            Building software that scales and thinks.
          </h2>

          <div className="mt-5 space-y-4 text-secondary text-[15px] md:text-base leading-relaxed max-w-2xl">
            <p>
              I&apos;m a{" "}
              <span className="text-[#a78bfa] font-medium">
                Full-Stack &amp; AI Engineer
              </span>{" "}
              focused on building reliable{" "}
              <span className="text-[#a78bfa] font-medium">
                web and mobile
              </span>{" "}
              applications. From responsive frontends to scalable backends, I
              care about clean architecture and real-world performance.
            </p>
            <p>
              Alongside product engineering, I integrate{" "}
              <span className="text-[#a78bfa] font-medium">
                LLM &amp; RAG
              </span>{" "}
              pipelines, custom{" "}
              <span className="text-[#a78bfa] font-medium">
                chatbots
              </span>
              , and{" "}
              <span className="text-[#a78bfa] font-medium">
                agentic AI workflows
              </span>{" "}
              into everyday software.
            </p>
          </div>

          {/* Meta Row */}
          <div className="mt-7 pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-secondary/70 font-medium">
                Education
              </p>
              <p className="text-white-100 text-sm font-medium mt-1.5">
                BSCS, COMSATS (2025)
              </p>
              <p className="text-secondary text-xs mt-0.5">
                MSCS, NUML (Ongoing)
              </p>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-secondary/70 font-medium">
                Core Focus
              </p>
              <p className="text-white-100 text-sm font-medium mt-1.5">
                Web, Mobile &amp; AI Systems
              </p>
              <p className="text-secondary text-xs mt-0.5">
                Architecture, Automation &amp; Delivery
              </p>
            </div>
          </div>

          {/* Consistent Pill Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-white text-black text-xs font-semibold shadow hover:shadow-md hover:bg-white/90 transition-all duration-200"
            >
              View all work
            </Link>

            <button
              type="button"
              onClick={handleCollaborateClick}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-white/15 hover:border-white/35 bg-white/[0.03] hover:bg-white/[0.07] text-white-100 hover:text-white text-xs font-medium transition-all duration-200"
            >
              Let&apos;s collaborate
            </button>

            <a
              href="/Shahryar_Amjad_Resume.pdf"
              download="Shahryar_Amjad_Resume.pdf"
              className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-tertiary/90 hover:bg-[#1d1642] border border-white/15 hover:border-[#915EFF]/60 text-white-100 hover:text-white text-xs font-medium transition-all duration-200"
            >
              <FaDownload className="text-[11px] text-[#a78bfa] transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>Grab Resume</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SectionWrapper(About, "about");
