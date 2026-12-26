// Draws the portrait out of words: every mark is a letter from a technology
// Shahryar works with, written in one by one the way a language model writes tokens.
// Scrolling down lifts the words off the portrait; scrolling back up returns them.

const INTRO_MS = 1700;
const RADIUS = 95;
const FLIGHT = 0.4; // share of the scroll range one word spends in the air
const FOLLOW = 0.3; // how far the portrait trails the page, so it stays in view longer

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

const shade = (light, alpha) => {
  const [from, to, t] =
    light < 0.5
      ? [[66, 50, 150], [158, 136, 248], light * 2]
      : [[158, 136, 248], [255, 255, 255], light * 2 - 1];
  const [r, g, b] = from.map((c, i) => Math.round(c + (to[i] - c) * t));
  return `rgba(${r},${g},${b},${alpha})`;
};

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });

export const createHeroScene = ({ paper, light, air, portrait, words, intro, still }) => {
  const ink = paper.getContext("2d");
  const glow = light.getContext("2d");
  const sky = air.getContext("2d");
  const frameBox = paper.parentElement;
  const section = air.parentElement;
  const master = document.createElement("canvas");
  let image;
  let cells = [];
  let phrases = [];
  let chunks = [];
  let origin = { x: 0, y: 0 };
  let ratio = 1;
  let scatter = 0;
  let goal = 0;
  let mastered = false;
  let small = false;
  let glowing = false;
  let pace = 16;
  let tooSlow = false;
  let queue = [];
  let written = 0;
  let lit = new Set();
  let size = { width: 0, height: 0, w: 6, h: 9 };
  let start = 0;
  let last = 0;
  let frame = 0;
  let timer = 0;
  let visible = true;
  let stopped = false;
  let animateIntro = intro && !still;

  const font = () => `700 ${size.h * 1.02}px ui-monospace, Menlo, Consolas, monospace`;

  // Lays the words out along each row, skipping everything outside the figure
  const compose = () => {
    const cols = Math.floor(size.width / size.w);
    const rows = Math.floor(size.height / size.h);
    const sheet = document.createElement("canvas");
    sheet.width = cols;
    sheet.height = rows;
    const pen = sheet.getContext("2d", { willReadFrequently: true });
    pen.imageSmoothingQuality = "high";
    pen.drawImage(image, 0, 0, cols, rows);
    const { data } = pen.getImageData(0, 0, cols, rows);

    cells = [];
    phrases = [];
    let word = 0;
    let letter = 0;
    let phrase = [];
    let chunk = null;
    chunks = [];
    const closePhrase = () => {
      if (phrase.length > 2) phrases.push(phrase);
      phrase = [];
    };
    for (let row = 0; row < rows; row++) {
      closePhrase();
      chunk = null;
      letter = 0;
      for (let col = 0; col < cols; col++) {
        const value = data[(row * cols + col) * 4] / 255;
        if (value < 0.045) {
          chunk = null;
          if (letter) {
            closePhrase();
            letter = 0;
          }
          continue;
        }
        const text = words[word % words.length];
        const cell = {
          x: col * size.w,
          y: row * size.h,
          value,
          char: text[letter] || "",
          heat: 0,
          due: (row / rows) * INTRO_MS * 0.72 + (col / cols) * 240 + Math.random() * 230,
        };
        cells.push(cell);
        if (!chunk) {
          const drop = row / rows;
          chunk = {
            x: cell.x,
            y: cell.y,
            w: 0,
            // Matches the CSS mask that fades the portrait's lower edge
            alpha: clamp((0.98 - drop) / 0.36),
            from: (Math.random() * 0.7 + (1 - drop) * 0.3) * (1 - FLIGHT),
            dx: (col / cols - 0.5) * size.width * 0.55 + (Math.random() - 0.5) * 170,
            dy: -(30 + Math.random() * 190),
            light: 0,
            cells: 0,
            lifted: false,
          };
          chunks.push(chunk);
        }
        chunk.w += size.w;
        chunk.light += value;
        chunk.cells += 1;
        // Phones lift longer strips instead of single words: far fewer pieces to move
        if (small && chunk.cells >= 16) chunk = null;
        if (cell.char) phrase.push(cell);
        letter += 1;
        if (letter > text.length) {
          closePhrase();
          if (!small) chunk = null;
          letter = 0;
          word += 1;
        }
      }
    }
    phrases = phrases.filter((p) => p.reduce((sum, c) => sum + c.value, 0) / p.length > 0.2);
    // Marks this dark are invisible in motion, so they simply disappear
    chunks.forEach((c) => {
      if (c.light / c.cells < (small ? 0.24 : 0.12)) c.alpha = 0;
    });
    queue = [...cells].sort((a, b) => a.due - b.due);
    written = 0;
    mastered = false;
  };

  const write = (cell) => {
    // The tile behind each letter carries the tone, so the face stays readable at any size
    const tone = clamp((cell.value - 0.1) / 0.8) ** 1.15;
    ink.fillStyle = shade(tone, 0.12 + tone * 0.68);
    ink.fillRect(cell.x, cell.y, size.w, size.h);
    if (!cell.char) return;
    ink.fillStyle = shade(clamp(tone * 1.15 + 0.1), 0.22 + tone * 0.7);
    ink.fillText(cell.char, cell.x + size.w / 2, cell.y + size.h * 0.54);
  };

  // Only words in the air are drawn each frame; the rest is one copy of the finished portrait
  const drawScatter = () => {
    if (!mastered) {
      while (written < queue.length) write(queue[written++]);
      master.width = paper.width;
      master.height = paper.height;
      master.getContext("2d").drawImage(paper, 0, 0);
      mastered = true;
    }
    sky.clearRect(0, 0, air.width, air.height);

    const shift = scatter * section.offsetHeight * 0.75 * FOLLOW;
    chunks.forEach((c) => {
      const t = (scatter - c.from) / FLIGHT;
      // The portrait itself changes only where a word has just left or come back
      if (t > 0 !== c.lifted) {
        c.lifted = t > 0;
        if (c.lifted) ink.clearRect(c.x, c.y, c.w, size.h);
        else ink.drawImage(master, c.x * ratio, c.y * ratio, c.w * ratio, size.h * ratio, c.x, c.y, c.w, size.h);
      }
      if (t <= 0) return;
      if (t >= 1 || !c.alpha) return;
      const ease = t * t * (3 - 2 * t);
      sky.globalAlpha = c.alpha * (1 - t * t);
      sky.drawImage(
        master,
        c.x * ratio,
        c.y * ratio,
        c.w * ratio,
        size.h * ratio,
        origin.x + c.x + c.dx * ease,
        origin.y + shift + c.y + c.dy * ease,
        c.w,
        size.h
      );
    });
    sky.globalAlpha = 1;
  };

  const readScroll = () => {
    if (tooSlow) return;
    const box = section.getBoundingClientRect();
    goal = clamp(-box.top / (box.height * 0.75));
  };

  const tick = (now) => {
    frame = 0;
    if (stopped) return;
    const gap = now - last;
    const step = Math.min(gap, 50) / 1000;
    last = now;

    const elapsed = animateIntro ? now - start : Infinity;
    while (written < queue.length && queue[written].due <= elapsed) {
      const cell = queue[written++];
      write(cell);
      if (animateIntro && Math.random() < 0.35) {
        cell.heat = 1;
        cell.fresh = true;
        lit.add(cell);
      }
    }

    if (scatter !== goal) {
      // On a device that can't keep up, let the portrait settle and leave it whole
      pace += (Math.min(gap, 200) - pace) * 0.08;
      if (pace > 48) {
        tooSlow = true;
        goal = 0;
      }
      scatter += (goal - scatter) * (1 - Math.exp(-step * 14));
      if (Math.abs(goal - scatter) < 0.0015) scatter = goal;
      animateIntro = false;
      lit.clear();
      frameBox.style.translate = `0 ${scatter * section.offsetHeight * 0.75 * FOLLOW}px`;
      drawScatter();
    }

    if (glowing) glow.clearRect(0, 0, size.width, size.height);
    glowing = lit.size > 0;
    lit.forEach((cell) => {
      cell.heat -= step * (cell.fresh ? 3.4 : 1.15);
      if (cell.heat <= 0) {
        cell.fresh = false;
        lit.delete(cell);
        return;
      }
      glow.globalAlpha = Math.min(1, cell.heat * 1.4);
      if (cell.fresh) {
        glow.fillStyle = "#e4dcff";
        glow.fillRect(cell.x, cell.y, size.w - 1, size.h - 1);
        return;
      }
      glow.fillStyle = "#6d3df0";
      glow.fillRect(cell.x, cell.y, size.w, size.h);
      glow.fillStyle = "#ffffff";
      glow.fillText(cell.char, cell.x + size.w / 2, cell.y + size.h * 0.54);
    });
    glow.globalAlpha = 1;

    // Nothing left to draw: stop completely until a word lights up or the cursor moves
    if (visible && (written < queue.length || lit.size || scatter !== goal)) wake();
  };

  const wake = () => {
    if (!frame && !stopped) frame = requestAnimationFrame(tick);
  };
  const resume = () => {
    if (!frame) last = performance.now();
    wake();
  };

  const heat = (cell, amount) => {
    if (cell.fresh || cell.heat >= amount) return;
    cell.heat = amount;
    lit.add(cell);
  };

  const layout = () => {
    const box = paper.getBoundingClientRect();
    small = box.width < 600;
    const area = section.getBoundingClientRect();
    ratio = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    // Whole device pixels, so a word can be lifted off without leaving a seam
    const snap = (value) => Math.max(1, Math.round(value * ratio)) / ratio;
    const h = snap(clamp(box.height / 124, 4.4, 9));
    size = { width: box.width, height: box.height, h, w: snap(h * 0.64) };
    frameBox.style.translate = "none";
    const rest = paper.getBoundingClientRect();
    origin = { x: rest.left - area.left, y: rest.top - area.top };
    scatter = 0;
    // Words in flight are moving and fading, so their layer can be drawn at normal sharpness
    [[paper, box, ratio], [light, box, ratio], [air, area, 1]].forEach(([canvas, room, density]) => {
      canvas.width = Math.round(room.width * density);
      canvas.height = Math.round(room.height * density);
      const pen = canvas.getContext("2d");
      pen.setTransform(density, 0, 0, density, 0, 0);
      pen.font = font();
      pen.textAlign = "center";
      pen.textBaseline = "middle";
    });
    lit = new Set();
    compose();
  };

  const onPointer = (event) => {
    if (written < queue.length || scatter || goal) return;
    const box = paper.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    if (x < -RADIUS || y < -RADIUS || x > box.width + RADIUS || y > box.height + RADIUS) return;
    phrases.forEach((phrase) => {
      const middle = phrase[phrase.length >> 1];
      const near = 1 - Math.hypot(middle.x - x, middle.y - y) / RADIUS;
      if (near > 0.25 && Math.random() < near * 0.45) phrase.forEach((c) => heat(c, 0.35 + near * 0.6));
    });
    if (lit.size) resume();
  };

  const highlight = () => {
    if (visible && !document.hidden && !scatter && !goal && written >= queue.length && phrases.length) {
      phrases[Math.floor(Math.random() * phrases.length)].forEach((c) => heat(c, 1));
      resume();
    }
    timer = setTimeout(highlight, 650);
  };

  const resizing = new ResizeObserver(() => {
    const box = paper.getBoundingClientRect();
    // The page is changing and the canvas is already gone
    if (!box.width || !box.height) return;
    if (Math.abs(box.width - size.width) < 2 && Math.abs(box.height - size.height) < 2) return;
    animateIntro = false;
    layout();
    resume();
  });
  const watching = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && (written < queue.length || lit.size || scatter !== goal)) resume();
  });

  const onScroll = () => {
    readScroll();
    if (visible && image && scatter !== goal) resume();
  };

  loadImage(portrait)
    .then((loaded) => {
      if (stopped) return;
      image = loaded;
      layout();
      start = performance.now();
      if (!still) readScroll();
      resume();
      resizing.observe(paper);
      watching.observe(paper);
      if (still) return;
      window.addEventListener("scroll", onScroll, { passive: true });
      timer = setTimeout(highlight, INTRO_MS + 900);
      if (window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener("pointermove", onPointer, { passive: true });
      }
    })
    .catch(() => {});

  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    resizing.disconnect();
    watching.disconnect();
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("scroll", onScroll);
    frameBox.style.translate = "none";
  };
};
