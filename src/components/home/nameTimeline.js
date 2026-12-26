// Choreography for the opening: a ball drops and bounces, lands as the dot of the "j" in
// Amjad, and the "j" swings left and right, tossing out every other letter of the name.
// The finished name then glides to its place in the layout.

// Where the "j" sits in the display font, in ems from the letter's left edge and baseline
const J = { center: 0.1535, dotBottom: 0.6, dotMiddle: 0.662, stemTop: 0.527, ball: 0.2 };

const T = {
  land: 0.42,
  second: 0.84,
  perch: 1.26,
  kickLeft: 1.54,
  kickRight: 1.96,
  flight: 0.6,
  stagger: 0.05,
  upright: 2.3,
  glide: 2.85,
  end: 3.65,
};
const TILT = 34;
const STEP = 1 / 40;

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const part = (t, from, to) => clamp((t - from) / (to - from));
const pulse = (t, at, width) => Math.exp(-(((t - at) / width) ** 2));

const path = (stops) => (t) => {
  if (t <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) {
    if (t <= stops[i][0]) {
      return mix(stops[i - 1][1], stops[i][1], smooth(part(t, stops[i - 1][0], stops[i][0])));
    }
  }
  return stops[stops.length - 1][1];
};

const tilt = path([
  [T.perch + 0.08, 0],
  [T.kickLeft - 0.1, 9],
  [T.kickLeft, -TILT],
  [T.kickLeft + 0.2, -TILT + 4],
  [T.kickRight - 0.1, -TILT - 5],
  [T.kickRight, TILT],
  [T.kickRight + 0.18, TILT - 4],
  [T.upright, -7],
  [T.upright + 0.14, 3],
  [T.upright + 0.26, 0],
]);

const turn = (x, y, degrees) => {
  const a = (degrees * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};

// Plays a function of time as one native browser animation
const play = (element, frame) => {
  const frames = [];
  const count = Math.round(T.end / STEP);
  for (let i = 0; i <= count; i++) frames.push(frame((i / count) * T.end));
  return element.animate(frames, { duration: T.end * 1000, fill: "both" });
};

export const playNameIntro = ({ title, letters, jay, stem, ball, flash, baseline, onOpen, onDone }) => {
  const em = parseFloat(getComputedStyle(title).fontSize);
  const home = title.getBoundingClientRect();
  const boxes = letters.map((l) => l.getBoundingClientRect());
  const jBox = jay.getBoundingClientRect();
  const ground = baseline.getBoundingClientRect().bottom - home.top;
  const view = title.closest("section").getBoundingClientRect();

  // Everything below is measured from the foot of the "j", where it pivots
  const foot = { x: jBox.left - home.left + J.center * em, y: ground };
  const left = Math.min(...boxes.map((b) => b.left), jBox.left) - home.left;
  const right = Math.max(...boxes.map((b) => b.right), jBox.right) - home.left;
  const scale = clamp(
    Math.min((view.width * 0.84) / (right - left), (view.height * 0.5) / home.height),
    1,
    1.75
  );
  const stage = {
    x: view.left + view.width / 2 - home.left - ((left + right) / 2) * scale,
    y: view.top + view.height * 0.5 - home.top - (home.height / 2) * scale,
  };

  const animations = [];
  const run = (element, frame) => animations.push(play(element, frame));

  title.style.transformOrigin = "0 0";
  run(title, (t) => {
    const g = smooth(part(t, T.glide, T.end));
    return {
      transform: `translate(${mix(stage.x, 0, g)}px, ${mix(stage.y, 0, g)}px) scale(${mix(scale, 1, g)})`,
    };
  });

  const rest = -J.dotMiddle * em;
  const floor = -(J.ball / 2) * em;
  const above = -(foot.y + (home.top - view.top + stage.y) / scale) - em * 0.3;
  const ballY = (t) => {
    if (t < T.land) return mix(above, floor, (t / T.land) ** 2);
    if (t < T.second) {
      const p = part(t, T.land, T.second);
      return floor - em * 1.05 * 4 * p * (1 - p);
    }
    const p = part(t, T.second, T.perch);
    const bob = t > T.perch ? Math.exp(-(t - T.perch) * 14) * Math.sin((t - T.perch) * 38) * em * 0.05 : 0;
    return mix(floor, rest, p) - em * 0.75 * 4 * p * (1 - p) + bob;
  };
  run(ball, (t) => {
    const squash = 0.45 * pulse(t, T.land, 0.05) + 0.32 * pulse(t, T.second, 0.045) + 0.2 * pulse(t, T.perch, 0.04);
    const stretch = 0.18 * part(t, 0, T.land) * (1 - part(t, T.land - 0.05, T.land));
    const settle = smooth(part(t, T.glide, T.glide + 0.35));
    // Arrives larger, then shrinks to the size of the dot it becomes
    const size = mix(1.7, 1, smooth(part(t, T.second, T.perch)));
    const lift = (size - 1) * (J.ball / 2) * em;
    const [x, y] = turn(0, ballY(t) - lift + squash * em * J.ball * 0.4 * size, tilt(t));
    return {
      transform: `translate(${x}px, ${y}px) rotate(${tilt(t)}deg) scale(${size * mix(1 + squash * 0.7 - stretch * 0.6, 0.895, settle)}, ${size * mix(1 - squash + stretch, 0.62, settle)})`,
      borderRadius: `${mix(50, 0, settle)}%`,
    };
  });

  run(stem, (t) => {
    const p = part(t, T.second + 0.06, T.perch - 0.06);
    const grow = p <= 0 ? 0 : 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2;
    const press = 0.12 * pulse(t, T.perch + 0.03, 0.05);
    return {
      transform: `rotate(${tilt(t)}deg) scale(1, ${Math.max(0, grow - press)})`,
      opacity: p > 0 ? 1 : 0,
    };
  });

  // Letters nearest the "j" leave first; the farthest travel over them
  const flights = letters.map((letter, i) => {
    const x = boxes[i].left + boxes[i].width / 2 - home.left - foot.x;
    const y = boxes[i].top + boxes[i].height / 2 - home.top - foot.y;
    return { letter, x, y, side: x < 0 ? -1 : 1 };
  });
  [-1, 1].forEach((side) => {
    flights
      .filter((f) => f.side === side)
      .sort((a, b) => Math.abs(a.x) - Math.abs(b.x))
      .forEach((f, order) => {
        const start = (side < 0 ? T.kickLeft : T.kickRight) - 0.03 + order * T.stagger;
        const [fromX, fromY] = turn(0, -(J.stemTop + 0.1) * em, side * TILT);
        const spin = side * (150 + order * 22);
        const height = em * (0.55 + order * 0.06);
        run(f.letter, (t) => {
          const p = part(t, start, start + T.flight);
          const landed = t - start - T.flight;
          const bounce = landed > 0 ? Math.exp(-landed * 13) * Math.abs(Math.sin(landed * 21)) * em * 0.1 : 0;
          const x = mix(fromX, f.x, 1 - (1 - p) ** 1.5) - f.x;
          const y = mix(fromY, f.y, p) - height * 4 * p * (1 - p) - f.y - bounce;
          return {
            transform: `translate(${x}px, ${y}px) rotate(${-spin * (1 - p) ** 1.4}deg) scale(${mix(0.35, 1, clamp(p * 1.8))})`,
            opacity: clamp(p * 7),
          };
        });
      });
  });

  run(flash, (t) => ({
    opacity: clamp(
      0.75 * pulse(t, T.land, 0.12) +
        0.5 * pulse(t, T.second, 0.1) +
        0.7 * pulse(t, T.perch, 0.12) +
        pulse(t, T.kickLeft + 0.05, 0.17) +
        pulse(t, T.kickRight + 0.05, 0.17)
    ),
  }));

  const opening = setTimeout(onOpen, (T.glide + 0.1) * 1000);
  let finished = false;
  const stop = () => {
    if (finished) return;
    finished = true;
    clearTimeout(opening);
    animations.forEach((a) => a.cancel());
    title.style.transformOrigin = "";
  };
  const complete = () => {
    if (finished) return;
    stop();
    onOpen();
    onDone();
  };
  animations[0].finished.then(complete).catch(() => {});

  // skip: someone who starts scrolling or typing gets the finished layout straight away
  return { stop, skip: complete };
};
