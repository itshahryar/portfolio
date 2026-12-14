import React from "react";
import { motion } from "framer-motion";
import { FaUser, FaChevronDown } from "react-icons/fa";

const Hero = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden px-6 sm:px-12 pt-24 pb-16">
      {/* ── Subtle Ambient Backdrop ───────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#915EFF]/14 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-primary to-transparent" />
      </div>

      {/* ── Centered Editorial Content ────────────── */}
      <div className="relative z-10 max-w-4xl mx-auto w-full text-center flex flex-col items-center">
        {/* Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="text-4xl sm:text-5xl lg:text-[60px] font-bold tracking-tight text-white leading-[1.1]"
        >
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-white via-white-100 to-[#a78bfa] bg-clip-text text-transparent">
            Shahryar Amjad
          </span>
          .
          <span className="block mt-2 text-white-100/85 font-semibold text-2xl sm:text-3xl lg:text-[38px] leading-[1.2]">
            Full-Stack &amp; AI Engineer.
          </span>
        </motion.h1>

        {/* Crisp Value Proposition */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="mt-6 text-secondary text-base sm:text-lg max-w-xl leading-relaxed"
        >
          Turning complex ideas into fast, reliable software—from clean
          architecture to production launch.
        </motion.p>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="mt-9 flex justify-center"
        >
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            className="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-tertiary/90 hover:bg-[#1d1642] border border-white/15 hover:border-[#915EFF]/60 text-white-100 hover:text-white text-sm font-medium tracking-tight transition-all duration-200 shadow-lg shadow-black/30 hover:-translate-y-0.5"
          >
            <FaUser className="text-[11px] text-[#a78bfa]" />
            <span>About</span>
          </button>
        </motion.div>

      </div>

      {/* ── Minimal Scroll Cue ────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <button
          type="button"
          onClick={() => scrollToSection("about")}
          aria-label="Scroll to about section"
          className="group flex flex-col items-center gap-2 text-secondary/60 hover:text-white transition-colors"
        >
          <span className="text-[10px] uppercase tracking-[0.25em]">Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <FaChevronDown className="text-xs text-[#a78bfa] group-hover:text-white transition-colors" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;
