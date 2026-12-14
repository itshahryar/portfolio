import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certifications } from "../constants";
import { FaDownload, FaBuilding, FaCalendarAlt } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

// ── Company logos slider ──────────────────────────────────────────────────
const companyLogos = [
  { name: "Microsoft", logo: "/logos/microsoft.png" },
  { name: "HP", logo: "/logos/hp.png" },
  { name: "UNICEF", logo: "/logos/unicef.png" },
  { name: "Google Developers", logo: "/logos/google-developers.png" },
  { name: "UN Women", logo: "/logos/un-women.png" },
  { name: "OpenLearn", logo: "/logos/open.png" },
  { name: "COMSATS", logo: "/logos/cui-nobg.png" },
];

const CompanyLogosSlider = () => (
  <div className="relative overflow-hidden py-5">
    <Swiper
      modules={[Autoplay]}
      spaceBetween={48}
      slidesPerView={2}
      breakpoints={{
        480: { slidesPerView: 3 },
        768: { slidesPerView: 4 },
        1024: { slidesPerView: 6 },
      }}
      loop
      speed={2500}
      autoplay={{ delay: 0, disableOnInteraction: false }}
      allowTouchMove={false}
      className="w-full"
    >
      {[...companyLogos, ...companyLogos].map((co, i) => (
        <SwiperSlide key={i}>
          <div className="flex items-center justify-center h-14 opacity-80 hover:opacity-100 transition-opacity duration-300">
            <img
              src={co.logo}
              alt={co.name}
              className={`object-contain ${
                co.name === "Microsoft" ? "h-14 w-40" : "h-14 w-32"
              }`}
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
);

const categories = [
  { key: "All", label: "All" },
  { key: "experience", label: "Experience Letters" },
  { key: "workshop", label: "Workshops" },
  { key: "credential", label: "Credentials" },
  { key: "social-impact", label: "Social Impact" },
  { key: "language", label: "Language" },
];

// ── Card ──────────────────────────────────────────────────────────────────
const CertificationCard = ({ title, date, issuedBy, image, downloadTo }) => {

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = downloadTo;
    link.target = "_blank";
    link.download = title.replace(/[^a-z0-9]/gi, "_").toLowerCase() + ".pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.28 }}
      className="group rounded-2xl bg-[#100d25]/75 border border-white/[0.08] hover:border-white/20 overflow-hidden flex flex-col transition-colors duration-300"
    >
      {/* Image */}
      <div className="relative w-full aspect-[16/10] bg-[#0b0818] flex items-center justify-center p-4 overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="max-w-full max-h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-white-100 text-[15px] font-semibold leading-snug group-hover:text-white transition-colors">
          {title}
        </h3>

        <div className="mt-3 space-y-1.5 flex-1">
          <p className="text-xs flex items-center gap-2 text-secondary">
            <FaBuilding className="text-[#915EFF] flex-shrink-0 text-[11px]" />
            <span className="truncate">{issuedBy}</span>
          </p>
          <p className="text-xs flex items-center gap-2 text-secondary/80">
            <FaCalendarAlt className="text-[#915EFF] flex-shrink-0 text-[11px]" />
            <span>{date}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-white/[0.04] border border-white/[0.07] hover:bg-[#915EFF]/15 hover:border-[#915EFF]/40 text-white/60 hover:text-white text-[12px] font-medium transition-all duration-200"
        >
          <FaDownload className="text-xs" />
          Download
        </button>
      </div>
    </motion.article>
  );
};

// ── Section divider ───────────────────────────────────────────────────────
const SectionDivider = ({ title }) => (
  <div className="flex items-center gap-4 mb-6 mt-12">
    <span className="text-secondary text-xs font-medium uppercase tracking-[0.2em]">
      {title}
    </span>
    <div className="flex-1 h-px bg-white/[0.07]" />
  </div>
);

// ── Main component ────────────────────────────────────────────────────────
const Certifications = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? null
      : certifications.filter((c) => c.type === activeFilter);

  const grouped = {
    experience: certifications.filter((c) => c.type === "experience"),
    workshop: certifications.filter((c) => c.type === "workshop"),
    credential: certifications.filter((c) => c.type === "credential"),
    "social-impact": certifications.filter((c) => c.type === "social-impact"),
    language: certifications.filter((c) => c.type === "language"),
  };

  const groupLabels = {
    experience: "Experience Letters",
    workshop: "Workshops & Bootcamps",
    credential: "Credentials & Learnings",
    "social-impact": "Social Impact & Awareness",
    language: "Language Proficiency",
  };

  return (
    <section className="bg-transparent pt-[120px] pb-20">
      <div className="px-6 sm:px-16 max-w-7xl mx-auto">
        {/* ── Editorial Header ──────────────────── */}
        <div className="mb-10">
          <p className="text-secondary uppercase text-sm tracking-wider">
            Documents & Credentials
          </p>
          <h1 className="text-white text-3xl font-bold mt-1">
            Certifications.
          </h1>
          <p className="mt-3 text-secondary text-[16px] max-w-2xl leading-relaxed">
            Experience letters, certifications, workshops, and credentials
            documenting my professional and academic journey.
          </p>
        </div>

        {/* ── Issuer Logos Strip ────────────────── */}
        <div className="mb-10 border-y border-white/[0.06] -mx-6 sm:-mx-16 px-6 sm:px-16">
          <p className="text-secondary/50 text-[10px] uppercase tracking-[0.25em] font-semibold text-center pt-4 mb-1">
            Issued by
          </p>
          <CompanyLogosSlider />
        </div>

        {/* ── Clean Filter Pills ────────────────── */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(({ key, label }) => {
            const isActive = activeFilter === key;
            const count =
              key === "All"
                ? certifications.length
                : certifications.filter((c) => c.type === key).length;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveFilter(key)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 border ${
                  isActive
                    ? "bg-[#915EFF]/15 border-[#915EFF]/60 text-white"
                    : "bg-white/[0.03] border-white/10 text-secondary hover:text-white hover:border-white/25"
                }`}
              >
                <span>{label}</span>
                <span
                  className={`text-[11px] ${
                    isActive ? "text-[#a78bfa]" : "text-secondary/60"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Grid — Filtered ───────────────────── */}
        {activeFilter !== "All" && (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filtered.map((cert, i) => (
                <CertificationCard key={`${cert.title}-${i}`} {...cert} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ── Grid — Grouped (All) ──────────────── */}
        {activeFilter === "All" &&
          Object.entries(grouped).map(([key, items]) => {
            if (!items.length) return null;
            return (
              <div key={key}>
                <SectionDivider title={groupLabels[key]} />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((cert, i) => (
                    <CertificationCard key={`${key}-${i}`} {...cert} />
                  ))}
                </div>
              </div>
            );
          })}
      </div>
    </section>
  );
};

export default Certifications;
