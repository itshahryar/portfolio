import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const ProjectCard = ({
  id,
  name,
  shortDescription,
  description,
  image,
  cardImages,
  subProjects,
  source_code_link,
  isLive,
  liveLink,
}) => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  const gallery = React.useMemo(() => {
    if (Array.isArray(cardImages) && cardImages.length > 0) {
      return cardImages;
    }
    if (Array.isArray(subProjects) && subProjects.length > 0) {
      const subImgs = subProjects.map((s) => s.image).filter(Boolean);
      return [image, ...subImgs.filter((img) => img !== image)].filter(Boolean);
    }
    return image ? [image] : [];
  }, [image, cardImages, subProjects]);

  const hasMultiple = gallery.length > 1;
  const activeImage = gallery[currentIndex] || image;

  const goToDetails = () => {
    navigate(`/project/${id}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      goToDetails();
    }
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  const handleSelectSlide = (e, idx) => {
    e.stopPropagation();
    setCurrentIndex(idx);
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={goToDetails}
      onKeyDown={handleKeyDown}
      className="group cursor-pointer w-full text-left flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#915EFF]/60 rounded-2xl"
    >
      {/* ── Uniform 16:10 Visual / Slider ──────────── */}
      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-black/40">
        <img
          src={activeImage}
          alt={`${name} preview ${currentIndex + 1}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous ${name} image`}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 text-white/90 border border-white/15 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              <FaChevronLeft className="text-[11px]" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next ${name} image`}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 text-white/90 border border-white/15 backdrop-blur-sm flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity duration-200"
            >
              <FaChevronRight className="text-[11px]" />
            </button>
          </>
        )}
      </div>

      {/* ── Segmented Slider / Accent Indicator ────── */}
      {hasMultiple ? (
        <div className="mt-3.5 flex items-center gap-1.5">
          {gallery.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => handleSelectSlide(e, idx)}
              aria-label={`Show ${name} image ${idx + 1}`}
              className={`h-[2px] flex-1 rounded-full transition-colors duration-300 ${
                idx === currentIndex
                  ? "bg-white-100 group-hover:bg-[#915EFF]"
                  : "bg-white/15 hover:bg-white/35"
              }`}
            />
          ))}
        </div>
      ) : (
        <div className="mt-3.5 h-[2px] w-full bg-white/[0.08] rounded-full overflow-hidden">
          <div className="h-full w-1/3 group-hover:w-full bg-white/40 group-hover:bg-[#915EFF] transition-all duration-500 ease-out rounded-full" />
        </div>
      )}

      {/* ── Split Editorial Footer ─────────────────── */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start">
        {/* Left: Project Title */}
        <div className="sm:col-span-5">
          <h3 className="text-white-100 text-base md:text-lg font-semibold leading-snug group-hover:text-white transition-colors">
            {name}
          </h3>
        </div>

        {/* Right: Summary + Links */}
        <div className="sm:col-span-7 flex flex-col items-start">
          <p className="text-secondary text-sm leading-relaxed">
            {(shortDescription || description || "").replace(/\*\*(.*?)\*\*/g, "$1")}
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white-100 group-hover:text-white transition-colors">
              Read case study
              <FaArrowRight className="text-[10px] text-[#915EFF] transition-transform duration-300 group-hover:translate-x-1" />
            </span>

            {isLive && liveLink && (
              <a
                href={liveLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${name} live project`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary hover:text-white transition-colors"
              >
                <span>View project</span>
                <FaExternalLinkAlt className="text-[10px]" />
              </a>
            )}

            {source_code_link && (
              <a
                href={source_code_link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${name} source code`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary hover:text-white transition-colors"
              >
                <FaGithub className="text-xs" />
                <span>Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
