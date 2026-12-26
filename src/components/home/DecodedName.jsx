import { useEffect, useRef } from "react";

const LETTERS = "ABDEHKMNRSXZabdehkmnrsxz";
// Surname shades, white easing into violet
const TINTS = ["#f1ebff", "#ddd0ff", "#c8b4ff", "#b59bff", "#a78bfa"];
const HOLD = 350;
const PER_LETTER = 95;

// Each letter flickers through random ones, then locks in from left to right.
// The real letters always hold the space, so nothing shifts while it runs.
// eslint-disable-next-line react/prop-types
const DecodedName = ({ lines, play }) => {
  const root = useRef(null);

  useEffect(() => {
    if (!play) return;
    const slots = [...root.current.querySelectorAll("[data-slot]")];
    const start = performance.now();
    let frame = 0;
    let swapped = 0;

    const show = (slot, done) => {
      slot.firstChild.style.opacity = done ? 1 : 0;
      slot.lastChild.style.opacity = done ? 0 : 1;
    };
    slots.forEach((slot) => show(slot, false));

    const tick = (now) => {
      const swap = now - swapped > 55;
      if (swap) swapped = now;
      let running = false;
      slots.forEach((slot, i) => {
        const age = now - start - i * PER_LETTER;
        if (age > HOLD + 300) return show(slot, true);
        running = true;
        if (age < 0) slot.lastChild.textContent = "";
        else if (swap) slot.lastChild.textContent = LETTERS[Math.floor(Math.random() * LETTERS.length)];
      });
      if (running) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      slots.forEach((slot) => show(slot, true));
    };
  }, [play]);

  return (
    <h1
      ref={root}
      // eslint-disable-next-line react/prop-types
      aria-label={lines.join(" ")}
      className="hero-name text-white leading-[0.96] tracking-[-0.045em] text-[11.2vw] sm:text-[clamp(46px,6.6vw,120px)]"
    >
      {/* eslint-disable-next-line react/prop-types */}
      {lines.map((line, row) => (
        <span key={line} aria-hidden="true" className="block whitespace-nowrap">
          {[...line].map((letter, i) => (
            <span key={i} data-slot className="relative inline-block">
              <span style={row ? { color: TINTS[Math.min(i, TINTS.length - 1)] } : undefined}>{letter}</span>
              <span className="absolute inset-0 text-center text-[#a78bfa] opacity-0" />
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
};

export default DecodedName;
