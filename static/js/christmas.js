// christmas.js — Interactive holiday effects for Edge Medical
// Runs only when <body class="xmas">. Remove that class to switch everything off.
document.addEventListener("DOMContentLoaded", () => {
  if (!document.body.classList.contains("xmas")) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── 1. FESTIVE SCROLL PROGRESS BAR ────────────────────────
  const scrollBar = document.createElement("div");
  scrollBar.className = "xmas-scroll-bar";
  scrollBar.setAttribute("aria-hidden", "true");
  document.body.appendChild(scrollBar);

  const updateScrollBar = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    scrollBar.style.width = `${pct}%`;
  };
  window.addEventListener("scroll", updateScrollBar, { passive: true });
  updateScrollBar();

  // ── 2. AUTO-INJECT INTERACTIVE HERO BAUBLES ───────────────
  const hero = document.querySelector(".hero");
  if (hero && !hero.querySelector(".xmas-ornaments")) {
    const compact = hero.offsetHeight > 0 && hero.offsetHeight < 520;
    const presets = compact
      ? [
          { left: "4%",  len: 34, size: 22, c: "#c8102e", dur: 3.7, d: -0.4 },
          { left: "10%", len: 62, size: 18, c: "#f5c542", dur: 4.3, d: -1.5 },
          { left: "90%", len: 58, size: 18, c: "#1f8a4c", dur: 4.1, d: -0.9 },
          { left: "96%", len: 36, size: 22, c: "#00aaff", dur: 3.5, d: -2.0 }
        ]
      : [
          { left: "6%",  len: 72,  size: 32, c: "#c8102e", dur: 3.8, d: -0.5 },
          { left: "13%", len: 122, size: 24, c: "#f5c542", dur: 4.4, d: -1.8 },
          { left: "21%", len: 54,  size: 20, c: "#1f8a4c", dur: 3.4, d: -1.1 },
          { left: "79%", len: 58,  size: 22, c: "#00aaff", dur: 4.1, d: -0.9 },
          { left: "87%", len: 118, size: 34, c: "#c8102e", dur: 4.6, d: -2.2 },
          { left: "94%", len: 74,  size: 26, c: "#f5c542", dur: 3.6, d: -0.3 }
        ];

    const wrap = document.createElement("div");
    wrap.className = "xmas-ornaments";
    wrap.setAttribute("aria-hidden", "true");

    presets.forEach(p => {
      const orn = document.createElement("span");
      orn.className = "orn";
      orn.style.cssText = `left:${p.left};--len:${p.len}px;--size:${p.size}px;--c:${p.c};--dur:${p.dur}s;--d:${p.d}s;`;
      orn.innerHTML = "<i></i>";

      // playful swing nudge on hover or click
      const nudge = () => {
        if (reducedMotion) return;
        orn.classList.remove("nudge");
        void orn.offsetWidth;
        orn.classList.add("nudge");
      };
      orn.addEventListener("mouseenter", nudge);
      orn.addEventListener("click", nudge);
      orn.addEventListener("animationend", e => {
        if (e.animationName === "xmasSwingBig") orn.classList.remove("nudge");
      });

      wrap.appendChild(orn);
    });

    hero.appendChild(wrap);
  }

  // Stop here if user prefers reduced motion
  if (reducedMotion) return;

  // ── 3. SANTA'S SLEIGH PERIODIC FLYBY ──────────────────────
  const sleigh = document.createElement("div");
  sleigh.className = "xmas-sleigh";
  sleigh.setAttribute("aria-hidden", "true");
  sleigh.innerHTML = `
    <svg viewBox="0 0 240 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- stardust trail -->
      <circle cx="8"  cy="38" r="1.6" fill="#f5c542" opacity="0.5"/>
      <circle cx="20" cy="34" r="2.1" fill="#8ad4ff" opacity="0.65"/>
      <circle cx="32" cy="40" r="1.4" fill="#f5c542" opacity="0.75"/>
      <!-- sleigh -->
      <path d="M40 46 Q60 50 96 46 Q104 45 107 39" stroke="#f5c542" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M52 46 L56 38 M82 46 L84 38" stroke="#f5c542" stroke-width="2"/>
      <path d="M45 38 L92 38 Q97 38 96 32 L85 32 Q80 26 70 28 L55 28 Q47 22 44 26 Z" fill="#c8102e"/>
      <circle cx="64" cy="23" r="5" fill="#fff"/>
      <path d="M60 20 Q65 12 72 17 L68 21 Z" fill="#c8102e"/>
      <!-- reins -->
      <path d="M92 33 Q125 36 155 29 Q175 26 202 25" stroke="#f5c542" stroke-width="1" stroke-dasharray="3 2" opacity="0.8"/>
      <!-- reindeer 1 -->
      <g transform="translate(136,16)" fill="#e8edf5">
        <ellipse cx="14" cy="18" rx="10" ry="5"/>
        <path d="M21 15 L26 8 L30 9 L28 13 L23 18 Z"/>
        <path d="M26 8 L24 3 M26 6 L29 4" stroke="#f5c542" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M8 21 L4 30 M12 22 L11 31 M19 21 L24 30 M16 22 L19 31" stroke="#e8edf5" stroke-width="1.8" stroke-linecap="round"/>
      </g>
      <!-- Rudolph (lead reindeer) -->
      <g transform="translate(184,12)" fill="#ffffff">
        <ellipse cx="14" cy="18" rx="10" ry="5"/>
        <path d="M21 15 L26 8 L31 9 L28 13 L23 18 Z"/>
        <path d="M26 8 L24 2 M26 6 L30 3" stroke="#f5c542" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M8 21 L3 30 M12 22 L11 31 M19 21 L25 29 M16 22 L20 31" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="31.5" cy="9.5" r="2.4" fill="#ff2a44"/>
      </g>
    </svg>`;
  document.body.appendChild(sleigh);

  const launchSleigh = () => {
    if (document.hidden || document.body.classList.contains("xmas-snow-off")) return;
    sleigh.classList.remove("flying");
    void sleigh.offsetWidth;
    sleigh.classList.add("flying");
  };
  setTimeout(launchSleigh, 3200);
  setInterval(launchSleigh, 28000);

  // ── 4. MULTI-LAYER SNOW + CLICK SPARKLES CANVAS ───────────
  const canvas = document.createElement("canvas");
  canvas.className = "xmas-snow";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let w = 0, h = 0, dpr = 1;
  let flakes = [];
  let sparkles = [];
  let sprites = [];
  let raf = 0;
  let last = 0;
  let wind = 0;
  let targetWind = 0;
  let mouseShift = 0;
  let snowPaused = localStorage.getItem("edgeXmasSnow") === "off";

  if (snowPaused) document.body.classList.add("xmas-snow-off");

  // Pre-render soft bokeh circles + 6-point crystal snowflake sprites
  const buildSprites = () => {
    const specs = [
      { r: 2.0, crystal: false },
      { r: 3.1, crystal: false },
      { r: 4.5, crystal: true  },
      { r: 6.2, crystal: true  }
    ];

    sprites = specs.map(({ r, crystal }) => {
      const d = r * 2 + 6;
      const s = document.createElement("canvas");
      s.width = s.height = Math.ceil(d * dpr);
      const c = s.getContext("2d");
      c.scale(dpr, dpr);
      c.translate(d / 2, d / 2);

      if (!crystal) {
        c.beginPath();
        c.arc(0, 0, r + 1.5, 0, Math.PI * 2);
        c.fillStyle = "rgba(90,150,225,0.28)";
        c.fill();
        c.beginPath();
        c.arc(0, 0, r, 0, Math.PI * 2);
        c.fillStyle = "#ffffff";
        c.fill();
      } else {
        c.strokeStyle = "rgba(110,175,245,0.45)";
        c.lineWidth = 2.1;
        c.lineCap = "round";
        for (let pass = 0; pass < 2; pass++) {
          if (pass === 1) {
            c.strokeStyle = "#ffffff";
            c.lineWidth = 1.15;
          }
          for (let i = 0; i < 6; i++) {
            c.save();
            c.rotate((Math.PI / 3) * i);
            c.beginPath();
            c.moveTo(0, 0);
            c.lineTo(0, -r);
            // tiny crystal branches
            c.moveTo(0, -r * 0.58);
            c.lineTo(-r * 0.24, -r * 0.78);
            c.moveTo(0, -r * 0.58);
            c.lineTo(r * 0.24, -r * 0.78);
            c.stroke();
            c.restore();
          }
        }
      }
      return { img: s, d };
    });
  };

  const makeFlake = randomY => {
    const roll = Math.random();
    const size = roll < 0.45 ? 0 : roll < 0.76 ? 1 : roll < 0.92 ? 2 : 3;
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -14,
      size,
      v: 0.35 + size * 0.28 + Math.random() * 0.25,
      p: Math.random() * Math.PI * 2,
      sway: 0.22 + Math.random() * 0.35,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.025,
      alpha: 0.65 + Math.random() * 0.35
    };
  };

  const spawnSparkles = (x, y) => {
    if (snowPaused) return;
    const colors = ["#f5c542", "#8ad4ff", "#ffffff", "#ff4d6d", "#34d399"];
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
      const speed = 0.8 + Math.random() * 2.2;
      sparkles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        size: 3 + Math.random() * 4,
        life: 1,
        decay: 0.022 + Math.random() * 0.018,
        color: colors[i % colors.length]
      });
    }
  };

  const drawStar = (x, y, r, color, alpha) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.translate(x, y);
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI / 2) * i;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      ctx.lineTo(Math.cos(a + Math.PI / 4) * (r * 0.28), Math.sin(a + Math.PI / 4) * (r * 0.28));
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildSprites();

    const target = Math.min(95, Math.max(28, Math.round(w / 15)));
    while (flakes.length < target) flakes.push(makeFlake(true));
    flakes.length = target;
  };

  const frame = t => {
    const dt = Math.min((t - last) / 16.67, 3);
    last = t;
    ctx.clearRect(0, 0, w, h);

    // Smooth wind gusts
    if (Math.random() < 0.008) targetWind = (Math.random() - 0.5) * 1.1;
    wind += (targetWind - wind) * 0.01 * dt;

    for (const f of flakes) {
      f.y += f.v * dt;
      f.p += 0.014 * dt;
      f.x += (Math.sin(f.p) * f.sway + wind * (0.4 + f.size * 0.25) + mouseShift * (0.15 + f.size * 0.1)) * dt;
      f.rot += f.rotSpeed * dt;

      if (f.y > h + 14) Object.assign(f, makeFlake(false));
      if (f.x < -14) f.x = w + 14;
      else if (f.x > w + 14) f.x = -14;

      const s = sprites[f.size];
      ctx.save();
      ctx.globalAlpha = f.alpha;
      if (f.size >= 2) {
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.drawImage(s.img, -s.d / 2, -s.d / 2, s.d, s.d);
      } else {
        ctx.drawImage(s.img, f.x - s.d / 2, f.y - s.d / 2, s.d, s.d);
      }
      ctx.restore();
    }

    // Update & render click sparkles
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const sp = sparkles[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 0.04 * dt;
      sp.life -= sp.decay * dt;
      if (sp.life <= 0) {
        sparkles.splice(i, 1);
      } else {
        drawStar(sp.x, sp.y, sp.size * sp.life, sp.color, sp.life);
      }
    }

    raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (raf || snowPaused) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  // Subtle cursor parallax + sparkle bursts
  window.addEventListener("pointermove", e => {
    if (w > 0) mouseShift = ((e.clientX / w) - 0.5) * 0.9;
  }, { passive: true });

  window.addEventListener("pointerdown", e => {
    if (e.target.closest(".xmas-toggle")) return;
    spawnSparkles(e.clientX, e.clientY);
  }, { passive: true });

  // ── 5. FLOATING SNOW TOGGLE BUTTON ────────────────────────
  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "xmas-toggle";
  const renderToggle = () => {
    toggleBtn.setAttribute("aria-pressed", String(!snowPaused));
    toggleBtn.innerHTML = `<span class="xmas-toggle-icon" aria-hidden="true">❄</span><span>${snowPaused ? "თოვლი: გამორთ." : "თოვლი"}</span>`;
  };
  renderToggle();

  toggleBtn.addEventListener("click", () => {
    snowPaused = !snowPaused;
    localStorage.setItem("edgeXmasSnow", snowPaused ? "off" : "on");
    document.body.classList.toggle("xmas-snow-off", snowPaused);
    renderToggle();
    if (snowPaused) {
      stop();
      ctx.clearRect(0, 0, w, h);
    } else {
      start();
    }
  });
  document.body.appendChild(toggleBtn);

  // ── Wire up ───────────────────────────────────────────────
  resize();
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop(); else start();
  });

  start();
});