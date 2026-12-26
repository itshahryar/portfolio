import { useEffect, useMemo, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { FaJs } from "react-icons/fa";
import { educationData, experiences, projects } from "../../constants";
import "./codeCard.css";

const CHARS_PER_SECOND = 75;

const COLORS = {
  keyword: "#c792ea",
  name: "#82aaff",
  key: "#a78bfa",
  string: "#b8e6a3",
  plain: "#b9b5cf",
};

const plain = (text) => ["plain", text];
const string = (text) => ["string", `"${text}"`];
const field = (key, ...value) => [plain("  "), ["key", key], plain(": "), ...value, plain(",")];

// Long lists break onto their own lines so they fit a phone screen
const list = (key, items) => [
  [plain("  "), ["key", key], plain(": [")],
  ...items.map((item) => [plain("    "), string(item), plain(",")]),
  [plain("  "), plain("],")],
];

// Collections count each site inside them. Rounded down to the ten: 11 builds read as "10+"
const builds = projects.reduce((sum, p) => sum + (p.subProjects?.length || 1), 0);
const projectCount = builds < 10 ? String(builds) : `${Math.floor(builds / 10) * 10}+`;

const buildLines = () => {
  const current = experiences.filter((e) => e.date.includes("Present"));
  const studying = educationData.find((e) => e.year.includes("Present"));
  return [
    [["keyword", "const "], ["name", "shahryar"], plain(" = {")],
    field("role", string("Full-Stack & AI Engineer")),
    ...list("workingAt", current.map((e) => e.company_name)),
    ...(studying ? [field("studying", string(`${studying.program} at ${studying.school.split(" ")[0]}`))] : []),
    ...list("builds", ["Web & mobile apps", "RAG chatbots", "AI agents", "Computer vision"]),
    field("projects", string(projectCount)),
    [plain("};")],
    [],
    [["keyword", "export default "], ["name", "shahryar"], plain(";")],
  ];
};

const CodeCard = () => {
  const card = useRef(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(card, { once: true, amount: 0.35 });
  const lines = useMemo(buildLines, []);
  const total = useMemo(() => lines.flat().reduce((sum, [, text]) => sum + text.length, 0), [lines]);
  const [typed, setTyped] = useState(0);
  const shown = reducedMotion ? total : typed;

  useEffect(() => {
    if (!inView || reducedMotion) return;
    const start = performance.now();
    let frame = requestAnimationFrame(function type(now) {
      const count = Math.min(total, Math.floor(((now - start) / 1000) * CHARS_PER_SECOND));
      setTyped(count);
      if (count < total) frame = requestAnimationFrame(type);
    });
    return () => cancelAnimationFrame(frame);
  }, [inView, reducedMotion, total]);

  let position = 0;
  let caretPlaced = false;

  return (
    <div
      ref={card}
      role="img"
      aria-label={`Code editor introducing Shahryar: ${lines.flat().map(([, text]) => text).join("")}`}
      className="code-card w-full max-w-md rounded-xl overflow-hidden bg-[#0b0919] border border-white/[0.12] shadow-2xl shadow-[#915EFF]/10 text-left"
    >
      <div className="flex items-center bg-[#131027] border-b border-white/[0.08]">
        <span className="flex items-center gap-2 px-4 py-3 text-[13px] text-white bg-[#0b0919] border-t-2 border-[#a78bfa]">
          <FaJs className="text-[#f7df1e]" />
          shahryar.js
        </span>
      </div>

      <div className="py-5 pr-4 overflow-x-auto text-[12.5px] sm:text-[14px] leading-[1.75]">
        {lines.map((line, row) => {
          const lineStart = position;
          const content = line.map(([kind, text], i) => {
            const visible = Math.max(0, Math.min(text.length, shown - position));
            position += text.length;
            const caretHere = !caretPlaced && shown < position;
            if (caretHere) caretPlaced = true;
            return (
              <span key={i} style={{ color: COLORS[kind] }}>
                {text.slice(0, visible)}
                {caretHere && <Caret />}
                <span className="opacity-0">{text.slice(visible)}</span>
              </span>
            );
          });
          const reached = shown > lineStart || row === 0 || shown === total;
          return (
            <div key={row} className="flex whitespace-pre">
              <span
                className={`w-11 sm:w-12 pr-4 flex-shrink-0 text-right select-none transition-colors duration-300 ${
                  reached ? "text-white/40" : "text-white/10"
                }`}
              >
                {row + 1}
              </span>
              <span>
                {content}
                {shown === total && row === lines.length - 1 && <Caret blink={!reducedMotion} />}
                {!line.length && " "}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// eslint-disable-next-line react/prop-types
const Caret = ({ blink = false }) => (
  <span className="relative inline-block w-0">
    <span
      className={`absolute -top-[0.95em] left-px w-[2px] h-[1.2em] bg-[#a78bfa] ${blink ? "animate-pulse" : ""}`}
    />
  </span>
);

export default CodeCard;
