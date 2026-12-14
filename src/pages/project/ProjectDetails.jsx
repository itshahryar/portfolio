import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaArrowRight,
  FaGithub,
  FaExternalLinkAlt,
  FaCheck,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { projects } from "../../constants";

const renderHighlightedText = (text) => {
  if (!text) return text;
  return text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="text-[#a78bfa] font-medium">
        {part}
      </span>
    ) : (
      part
    )
  );
};

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [slideIndex, setSlideIndex] = useState(0);

  const projectIndex = projects.findIndex((p) => p.id === id);
  const project = projectIndex >= 0 ? projects[projectIndex] : null;
  const nextProject =
    projectIndex >= 0 ? projects[(projectIndex + 1) % projects.length] : null;

  useEffect(() => {
    setSlideIndex(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const gallery = useMemo(() => {
    if (!project) return [];
    if (Array.isArray(project.cardImages) && project.cardImages.length > 0) {
      return project.cardImages;
    }
    if (Array.isArray(project.subProjects) && project.subProjects.length > 0) {
      const subImgs = project.subProjects.map((s) => s.image).filter(Boolean);
      return [project.image, ...subImgs.filter((img) => img !== project.image)].filter(Boolean);
    }
    return project.image ? [project.image] : [];
  }, [project]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <h2 className="text-white text-2xl font-bold mb-4">Project not found</h2>
          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="text-secondary hover:text-white text-sm inline-flex items-center gap-2 transition-colors"
          >
            <FaArrowLeft /> Back to Projects
          </button>
        </div>
      </div>
    );
  }

  const hasMultiple = gallery.length > 1;
  const activeImage = gallery[slideIndex] || project.image;
  const overviewText = project.description || project.details?.solutionIntro;

  return (
    <section
      id="project-details"
      className="relative pt-28 px-6 md:px-12 max-w-5xl mx-auto pb-24"
    >
      {/* ── Back Link ─────────────────────────────── */}
      <button
        type="button"
        onClick={() => navigate("/projects")}
        className="group text-secondary hover:text-white inline-flex items-center gap-2 text-sm font-medium transition-colors mb-8"
      >
        <FaArrowLeft className="text-xs transition-transform duration-200 group-hover:-translate-x-1" />
        <span>Back to Projects</span>
      </button>

      {/* ── Editorial Case Study Hero ─────────────── */}
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <p className="text-secondary uppercase text-xs tracking-[0.22em]">
          Case Study
        </p>
        <h1 className="text-white text-3xl md:text-4xl font-bold tracking-tight mt-2">
          {project.name}
        </h1>
        <p className="text-secondary text-base md:text-[17px] leading-relaxed mt-4 max-w-3xl">
          {renderHighlightedText(overviewText)}
        </p>

        {(project.source_code_link || (project.isLive && project.liveLink)) && (
          <div className="flex flex-wrap items-center gap-3 mt-6">
            {project.isLive && project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#915EFF] hover:bg-[#7c4dff] text-white text-xs font-semibold transition-colors shadow-lg shadow-[#915EFF]/20"
              >
                <span>Live Demo</span>
                <FaExternalLinkAlt className="text-[10px]" />
              </a>
            )}
            {project.source_code_link && (
              <a
                href={project.source_code_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 hover:border-white/35 bg-white/[0.03] hover:bg-white/[0.06] text-white-100 hover:text-white text-xs font-medium transition-colors"
              >
                <FaGithub className="text-xs" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        )}
      </motion.header>

      {/* ── Hero Visual / Gallery ─────────────────── */}
      {gallery.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="mt-10"
        >
          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#0b0818] border border-white/[0.08] shadow-2xl shadow-black/40 flex items-center justify-center">
            <img
              src={activeImage}
              alt={`${project.name} preview ${slideIndex + 1}`}
              className="w-full h-full object-contain"
            />

            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex((prev) =>
                      prev === 0 ? gallery.length - 1 : prev - 1
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/15 backdrop-blur-sm flex items-center justify-center transition-colors"
                >
                  <FaChevronLeft className="text-xs" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex((prev) =>
                      prev === gallery.length - 1 ? 0 : prev + 1
                    )
                  }
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/15 backdrop-blur-sm flex items-center justify-center transition-colors"
                >
                  <FaChevronRight className="text-xs" />
                </button>
              </>
            )}
          </div>

          {hasMultiple && (
            <div className="mt-3.5 flex items-center gap-2">
              {gallery.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`h-[2px] flex-1 rounded-full transition-colors duration-300 ${
                    idx === slideIndex
                      ? "bg-[#915EFF]"
                      : "bg-white/15 hover:bg-white/35"
                  }`}
                />
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* ── Case Study Breakdown ──────────────────── */}
      <div className="mt-14 space-y-8">
        {/* Included Sub-Projects (e.g. Portfolio Websites) */}
        {project.subProjects && project.subProjects.length > 0 && (
          <div>
            <div className="mb-5">
              <p className="text-secondary uppercase text-xs tracking-[0.2em]">
                Included Builds
              </p>
              <h2 className="text-white text-xl font-bold mt-1">
                Websites in this collection
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {project.subProjects.map((sub, idx) => (
                <article
                  key={idx}
                  className="rounded-2xl border border-white/[0.08] hover:border-white/20 bg-[#100d25]/75 overflow-hidden flex flex-col transition-colors"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#0b0818] flex items-center justify-center">
                    <img
                      src={sub.image}
                      alt={sub.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-white-100 text-base font-semibold">
                      {sub.title}
                    </h3>
                    <p className="text-secondary text-xs leading-relaxed mt-2 flex-1">
                      {sub.description}
                    </p>
                    <div className="flex items-center gap-4 mt-4 pt-3 border-t border-white/[0.06]">
                      {sub.liveLink && (
                        <a
                          href={sub.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-white-100 hover:text-[#a78bfa] transition-colors"
                        >
                          <span>Live demo</span>
                          <FaExternalLinkAlt className="text-[10px]" />
                        </a>
                      )}
                      {sub.source_code_link && (
                        <a
                          href={sub.source_code_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary hover:text-white transition-colors"
                        >
                          <FaGithub className="text-xs" />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* 01 & 02 — Challenge & Solution (Editorial Split) */}
        <div className="border-t border-white/[0.08] pt-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0 md:divide-x md:divide-white/[0.08]">
          <div className="md:pr-10">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="text-xs font-mono text-rose-400/90">01</span>
              <h2 className="text-white text-xl font-semibold tracking-tight">
                The Challenge
              </h2>
            </div>
            <p className="text-secondary text-sm leading-relaxed mb-6">
              {renderHighlightedText(project.details?.problemIntro)}
            </p>
            <ul className="space-y-3.5">
              {project.details?.problemPoints?.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-white-100/85 text-sm leading-relaxed"
                >
                  <span className="text-rose-400/80 font-mono text-xs mt-0.5 select-none">
                    —
                  </span>
                  <span>{renderHighlightedText(point)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:pl-10">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="text-xs font-mono text-emerald-400/90">02</span>
              <h2 className="text-white text-xl font-semibold tracking-tight">
                The Solution
              </h2>
            </div>
            <p className="text-secondary text-sm leading-relaxed mb-6">
              {renderHighlightedText(project.details?.solutionIntro)}
            </p>
            <ul className="space-y-3.5">
              {project.details?.solutionPoints?.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-white-100/85 text-sm leading-relaxed"
                >
                  <FaCheck className="text-emerald-400/80 text-[10px] mt-1.5 flex-shrink-0" />
                  <span>{renderHighlightedText(point)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 03 — Delivery Scope (Asymmetric Editorial Row) */}
        <div className="border-t border-white/[0.08] pt-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="text-xs font-mono text-[#a78bfa]">03</span>
              <h2 className="text-white text-xl font-semibold tracking-tight">
                Delivery Scope
              </h2>
            </div>
            <p className="text-secondary text-sm leading-relaxed">
              {project.details?.scopeIntro}
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {project.details?.scopePoints?.map((point, index) => (
              <div
                key={index}
                className="flex items-start gap-3 pb-3 border-b border-white/[0.06]"
              >
                <span className="text-[#a78bfa]/80 text-xs font-mono mt-0.5 flex-shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-white-100/85 text-sm leading-relaxed">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 04 — Stack & Tooling (Asymmetric Editorial Row) */}
        <div className="border-t border-white/[0.08] pt-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="text-xs font-mono text-[#a78bfa]">04</span>
              <h2 className="text-white text-xl font-semibold tracking-tight">
                Stack & Tooling
              </h2>
            </div>
            <p className="text-secondary text-sm leading-relaxed">
              Core technologies and development tools used to build and ship this project.
            </p>
          </div>

          <div className="md:col-span-8 space-y-6">
            <div>
              <p className="text-secondary uppercase text-[11px] tracking-[0.18em] font-medium mb-3">
                Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] border border-white/10 hover:border-[#915EFF]/50 text-white-100/90 transition-colors"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>

            {project.details?.tools && project.details.tools.length > 0 && (
              <div>
                <p className="text-secondary uppercase text-[11px] tracking-[0.18em] font-medium mb-3">
                  Development Tools
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.details.tools.map((tool, index) => (
                    <span
                      key={index}
                      className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.03] border border-white/[0.08] text-secondary"
                    >
                      {tool.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Next Project Navigation ───────────────── */}
      {nextProject && nextProject.id !== project.id && (
        <div className="mt-14 pt-8 border-t border-white/[0.08] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="text-secondary hover:text-white text-xs font-medium transition-colors"
          >
            All projects
          </button>

          <button
            type="button"
            onClick={() => navigate(`/project/${nextProject.id}`)}
            className="group inline-flex items-center gap-2.5 text-sm font-medium text-white-100 hover:text-white transition-colors"
          >
            <span className="text-secondary text-xs">Next:</span>
            <span>{nextProject.name}</span>
            <FaArrowRight className="text-xs text-[#915EFF] transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      )}
    </section>
  );
};

export default ProjectDetails;
