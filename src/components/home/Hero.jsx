import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaUser, FaChevronDown } from "react-icons/fa";
import portrait from "../../assets/hero-portrait.webp";
import { skillAreas } from "../../constants";
import { createHeroScene } from "./heroScene";
import NameIntro from "./NameIntro";
import "./hero.css";

const words = [...new Set(skillAreas.flatMap((area) => area.technologies))];

// The intro runs once per visit, not every time someone returns to the home page
let introPlayed = false;

const scrollToAbout = () =>
  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });

const Hero = () => {
  const paper = useRef(null);
  const light = useRef(null);
  const air = useRef(null);
  const reducedMotion = Boolean(useReducedMotion());
  const [firstVisit] = useState(() => !introPlayed);
  const animate = firstVisit && !reducedMotion;

  // The name comes first; the portrait and the rest follow once it is built
  const [open, setOpen] = useState(!animate);
  const handleOpen = useCallback(() => {
    introPlayed = true;
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const stop = createHeroScene({
      paper: paper.current,
      light: light.current,
      air: air.current,
      portrait,
      words,
      intro: animate,
      still: reducedMotion,
    });
    return stop;
  }, [open, animate, reducedMotion]);

  const enter = (delay) => ({
    initial: animate ? { opacity: 0 } : false,
    animate: { opacity: open ? 1 : 0 },
    transition: { duration: 0.7, delay },
  });

  return (
    <section className="relative isolate w-full h-[100svh] min-h-[560px] sm:min-h-[460px] max-h-[1200px] overflow-hidden bg-[#04050f]">
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-20 transition-opacity duration-1000 ${open ? "opacity-100" : "opacity-0"}`}
        style={{
          background:
            "radial-gradient(ellipse 46% 62% at 72% 44%, rgba(86,58,190,0.34), transparent 75%)",
        }}
      />

      <div
        role="img"
        aria-label="Portrait of Shahryar Amjad, written in the names of the technologies he uses"
        className="absolute -z-10 aspect-[330/304] top-[76px] h-[54%] left-1/2 -translate-x-1/2 sm:top-auto sm:bottom-0 sm:h-[90%] sm:left-[72%]"
        style={{
          maskImage: "linear-gradient(to bottom, black 62%, transparent 98%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 62%, transparent 98%)",
        }}
      >
        <canvas ref={paper} className="absolute inset-0 w-full h-full" />
        <canvas ref={light} className="absolute inset-0 w-full h-full" />
      </div>
      {/* Words in flight. Direct child of the section: heroScene measures its parent */}
      <canvas
        ref={air}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 w-full h-full"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-primary via-primary/60 to-transparent"
      />

      <div className="absolute inset-x-0 bottom-[92px] sm:bottom-[88px] px-6 sm:px-12 max-w-[1500px] mx-auto">
        <NameIntro play={animate} onOpen={handleOpen} />

        <motion.div
          {...enter(0.5)}
          className="mt-5 sm:mt-6 flex flex-col items-start gap-5 [@media(min-width:640px)_and_(max-height:540px)]:flex-row [@media(min-width:640px)_and_(max-height:540px)]:items-center"
        >
          <div>
            <p className="text-white-100/85 text-xl sm:text-2xl font-semibold tracking-tight">
              Full-Stack &amp; AI Engineer
            </p>
            <p className="mt-1.5 max-w-md text-[#cfcbe2] text-sm sm:text-base leading-relaxed">
              Turning complex ideas into fast, reliable software—from clean
              architecture to production launch.
            </p>
          </div>
          <button
            type="button"
            onClick={scrollToAbout}
            className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white hover:bg-[#ddd3ff] text-[#050816] text-[13px] font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816] focus-visible:ring-[#a78bfa]"
          >
            <FaUser className="text-[11px] text-[#7a4de6]" />
            About
          </button>
        </motion.div>
      </div>

      <motion.div {...enter(0.9)} className="absolute bottom-6 inset-x-0 flex justify-center">
        <button
          type="button"
          onClick={scrollToAbout}
          aria-label="Scroll to about section"
          className="flex items-center gap-2.5 px-4 py-2 rounded-lg text-[#cfcbe2] hover:text-white text-base font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]"
        >
          Scroll
          <motion.span
            animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: 5, ease: "easeInOut" }}
          >
            <FaChevronDown className="text-[#a78bfa]" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;
