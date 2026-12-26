import { useEffect, useRef, useState } from "react";
import { playNameIntro } from "./nameTimeline";

const LINES = ["Shahryar", "Amjad"];
// Surname shades, white easing into violet
const TINTS = ["#f1ebff", "#ddd0ff", "#c8b4ff", "#b59bff", "#a78bfa"];
const BALL_COLOR = TINTS[2];

/* eslint-disable react/prop-types */
const NameIntro = ({ play, onOpen }) => {
  const title = useRef(null);
  const jay = useRef(null);
  const stem = useRef(null);
  const ball = useRef(null);
  const flash = useRef(null);
  const baseline = useRef(null);
  // waiting: hidden until measured. playing: ball and stem stand in for the "j". done: plain text
  const [stage, setStage] = useState(play ? "waiting" : "done");

  useEffect(() => {
    if (!play) return;
    let cancelled = false;
    let intro;
    const skip = () => intro?.skip();
    const events = ["wheel", "touchmove", "keydown", "resize"];
    const stopListening = () => events.forEach((name) => window.removeEventListener(name, skip));

    const font = document.fonts?.load('800 100px "Archivo Expanded"', "Shahryar Amjad") ?? Promise.resolve();
    Promise.race([font, new Promise((done) => setTimeout(done, 1200))])
      .catch(() => {})
      .then(() => {
        if (cancelled) return;
        intro = playNameIntro({
          title: title.current,
          letters: [...title.current.querySelectorAll("[data-letter]")],
          jay: jay.current,
          stem: stem.current,
          ball: ball.current,
          flash: flash.current,
          baseline: baseline.current,
          onOpen,
          onDone: () => {
            stopListening();
            setStage("done");
          },
        });
        setStage("playing");
        events.forEach((name) => window.addEventListener(name, skip, { passive: true }));
      });

    return () => {
      cancelled = true;
      intro?.stop();
      stopListening();
    };
  }, [play, onOpen]);

  const acting = stage !== "done";

  return (
    <h1
      ref={title}
      aria-label={LINES.join(" ")}
      className={`hero-name relative w-max text-white leading-[0.96] tracking-[-0.045em] text-[11.2vw] sm:text-[clamp(46px,6.6vw,120px)] ${
        stage === "waiting" ? "opacity-0" : ""
      }`}
    >
      {LINES.map((line, row) => (
        <span key={line} aria-hidden="true" className="block whitespace-nowrap">
          {[...line].map((letter, i) => {
            const color = row ? TINTS[i] : undefined;
            if (letter !== "j") {
              return (
                <span key={i} data-letter className="inline-block" style={{ color }}>
                  {letter}
                </span>
              );
            }
            return (
              <span key={i} ref={jay} className="relative inline-block" style={{ color }}>
                <span ref={baseline} className="inline-block w-0 h-0" />
                {acting && (
                  <span
                    ref={flash}
                    className="absolute -z-10 rounded-full opacity-0"
                    style={{
                      width: "9em",
                      height: "9em",
                      left: "-4.35em",
                      top: "-4.1em",
                      background: "radial-gradient(circle, rgba(145,94,255,0.34), transparent 65%)",
                    }}
                  />
                )}
                <span
                  ref={stem}
                  className="inline-block"
                  // While the ball plays the dot, only the lower part of the letter shows
                  style={acting ? { clipPath: "inset(0.24em -1em -1em -1em)", transformOrigin: "0.1535em 0.81em" } : undefined}
                >
                  j
                </span>
                {acting && (
                  <span
                    ref={ball}
                    className="absolute rounded-full"
                    style={{
                      width: "0.2em",
                      height: "0.2em",
                      left: "0.0535em",
                      top: "0.71em",
                      background: BALL_COLOR,
                    }}
                  />
                )}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
};

export default NameIntro;
