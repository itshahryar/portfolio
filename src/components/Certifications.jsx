import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { certifications } from "../constants";
import { FaDownload, FaBuilding, FaCalendarAlt } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

// ── Company logos slider ──────────────────────────────────────────────────
const companyLogos = [
  { name: 'Microsoft',         logo: '/logos/microsoft.png' },
  { name: 'HP',                logo: '/logos/hp.png' },
  { name: 'UNICEF',            logo: '/logos/unicef.png' },
  { name: 'Google Developers', logo: '/logos/google-developers.png' },
  { name: 'UN Women',          logo: '/logos/un-women.png' },
  { name: 'OpenLearn',         logo: '/logos/open.png' },
  { name: 'COMSATS',           logo: '/logos/cui-nobg.png' },
];

const CompanyLogosSlider = () => (
  <div className="relative overflow-hidden py-6">
    <Swiper
      modules={[Autoplay]}
      spaceBetween={48}
      slidesPerView={2}
      breakpoints={{
        480:  { slidesPerView: 3 },
        768:  { slidesPerView: 4 },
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
          <div className="flex items-center justify-center h-14 hover:opacity-80 transition-opacity duration-300">
            <img
              src={co.logo}
              alt={co.name}
              className={`object-contain ${co.name === 'Microsoft' ? 'h-14 w-40' : 'h-14 w-32'}`}
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
);

// ── Type config ────────────────────────────────────────────────────────────
const typeConfig = {
  experience:    { label: "Experience Letters",          color: "bg-blue-500/15 text-blue-300 border-blue-500/25" },
  workshop:      { label: "Workshop & Bootcamp",         color: "bg-orange-500/15 text-orange-300 border-orange-500/25" },
  credential:    { label: "Credential",                  color: "bg-purple-500/15 text-purple-300 border-purple-500/25" },
  "social-impact": { label: "Social Impact",            color: "bg-green-500/15 text-green-300 border-green-500/25" },
  language:      { label: "Language",                    color: "bg-cyan-500/15 text-cyan-300 border-cyan-500/25" },
  recommendation:{ label: "Recommendation",             color: "bg-pink-500/15 text-pink-300 border-pink-500/25" },
};

const categories = [
  { key: "All",          label: "All" },
  { key: "experience",   label: "Experience Letters" },
  { key: "workshop",     label: "Workshops" },
  { key: "credential",   label: "Credentials" },
  { key: "social-impact",label: "Social Impact" },
  { key: "language",     label: "Language" },
];

// ── Card ──────────────────────────────────────────────────────────────────
const CertificationCard = ({ title, date, issuedBy, image, downloadTo, type }) => {
  const badge = typeConfig[type] || typeConfig.credential;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = downloadTo;
    link.target = '_blank';
    link.download = title.replace(/[^a-z0-9]/gi, '_').toLowerCase() + '.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.3 }}
      className="group bg-[#110e22] border border-white/[0.07] hover:border-[#915EFF]/30 rounded-xl overflow-hidden flex flex-col transition-colors duration-200"
    >
      {/* Image */}
      <div className="relative w-full h-[200px] bg-[#0d0b1a] flex items-center justify-center p-4 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="max-w-full max-h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-white text-[14px] font-semibold leading-snug flex-1">
          {title}
        </h3>

        <div className="border-t border-white/[0.06] mt-3 mb-3" />

        <div className="space-y-1.5">
          <p className="text-[12px] flex items-center gap-2 text-white/40">
            <FaBuilding className="text-[#915EFF] flex-shrink-0" />
            {issuedBy}
          </p>
          <p className="text-[12px] flex items-center gap-2 text-white/40">
            <FaCalendarAlt className="text-[#915EFF] flex-shrink-0" />
            {date}
          </p>
        </div>

        <button
          onClick={handleDownload}
          className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-white/[0.04] border border-white/[0.07] hover:bg-[#915EFF]/15 hover:border-[#915EFF]/40 text-white/60 hover:text-white text-[12px] font-medium transition-all duration-200"
        >
          <FaDownload className="text-xs" />
          Download
        </button>
      </div>
    </motion.div>
  );
};

// ── Section divider ───────────────────────────────────────────────────────
const SectionDivider = ({ title }) => (
  <div className="flex items-center gap-4 mb-6 mt-12">
    <div className="flex-1 h-px bg-white/[0.07]" />
    <span className="text-white/50 text-[11px] font-semibold uppercase tracking-[0.2em]">{title}</span>
    <div className="flex-1 h-px bg-white/[0.07]" />
  </div>
);

// ── Main component ────────────────────────────────────────────────────────
const Certifications = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? null
    : certifications.filter(c => c.type === activeFilter);

  const grouped = {
    experience:    certifications.filter(c => c.type === "experience"),
    workshop:      certifications.filter(c => c.type === "workshop"),
    credential:    certifications.filter(c => c.type === "credential"),
    "social-impact": certifications.filter(c => c.type === "social-impact"),
    language:      certifications.filter(c => c.type === "language"),
  };

  const groupLabels = {
    experience:      "Experience Letters",
    workshop:        "Workshops & Bootcamps",
    credential:      "Credentials & Learnings",
    "social-impact": "Social Impact & Awareness",
    language:        "Language Proficiency",
  };

  return (
    <section className="bg-transparent pt-[120px] pb-20">
      <div className="px-6 sm:px-16 max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <p className="text-[#915EFF] uppercase text-[11px] tracking-[0.25em] font-semibold mb-2">
            Documents & Credentials
          </p>
          <h1 className="text-white text-2xl md:text-3xl font-bold tracking-tight">
            Credentials & Certifications
          </h1>
          <p className="text-secondary text-[14px] max-w-2xl leading-relaxed mt-2">
            Experience letters, certifications, workshops, and credentials documenting my professional and academic journey.
          </p>
        </div>

        {/* Issuer logos strip */}
        <div className="mb-10 border-y border-white/[0.05] -mx-6 sm:-mx-16 px-6 sm:px-16">
          <p className="text-white/20 text-[10px] uppercase tracking-[0.25em] font-semibold text-center pt-4 mb-2">Issued by</p>
          <CompanyLogosSlider />
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveFilter(key)}
              className={`px-4 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-200 ${
                activeFilter === key
                  ? 'bg-[#915EFF] text-white shadow-lg shadow-[#915EFF]/20'
                  : 'bg-white/[0.04] border border-white/[0.07] text-white/50 hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              {label}
              {key !== 'All' && (
                <span className={`ml-1.5 text-[11px] ${activeFilter === key ? 'text-white/70' : 'text-white/25'}`}>
                  {certifications.filter(c => c.type === key).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="text-white/25 text-[12px] mb-8">
          Showing <span className="text-white/60 font-medium">{filtered ? filtered.length : certifications.length}</span> documents
        </p>

        {/* Grid — filtered */}
        {activeFilter !== 'All' && (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence>
              {filtered.map((cert, i) => (
                <CertificationCard key={`f-${i}`} {...cert} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Grid — grouped (All) */}
        {activeFilter === 'All' && Object.entries(grouped).map(([key, items]) => {
          if (!items.length) return null;
          return (
            <div key={key}>
              <SectionDivider title={groupLabels[key]} />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
