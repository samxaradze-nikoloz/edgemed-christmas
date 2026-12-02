// christmas.js — lightweight falling snow.
// Runs only when <body class="xmas">. Remove that class to switch it off.
document.addEventListener("DOMContentLoaded", () => {
  if (!document.body.classList.contains("xmas")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const KEY = "xmasSnow";
  const readPref = () => { try { return localStorage.getItem(KEY) !== "off"; } catch { return true; } };
  const writePref = on => { try { localStorage.setItem(KEY, on ? "on" : "off"); } catch {} };

  let enabled = readPref();

  const canvas = document.createElement("canvas");
  canvas.className = "xmas-snow";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let w = 0, h = 0, dpr = 1;
  let flakes = [];
  let sprites = [];
  let raf = 0;
  let last = 0;

  const RADII = [2, 3, 4];

  // Pre-render each flake size once (white core + soft blue rim so it also shows on white sections)
  const buildSprites = () => {
    sprites = RADII.map(r => {
      const d = r * 2 + 4;
      const s = document.createElement("canvas");
      s.width = s.height = Math.ceil(d * dpr);
      const c = s.getContext("2d");
      c.scale(dpr, dpr);
      c.beginPath();
      c.arc(d / 2, d / 2, r + 1.5, 0, Math.PI * 2);
      c.fillStyle = "rgba(90,140,210,0.28)";
      c.fill();
      c.beginPath();
      c.arc(d / 2, d / 2, r, 0, Math.PI * 2);
      c.fillStyle = "#fff";
      c.fill();
      return { img: s, d };
    });
  };

  const makeFlake = randomY => {
    const size = Math.random() < 0.55 ? 0 : Math.random() < 0.7 ? 1 : 2;
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -10,
      size,
      v: 0.35 + size * 0.3 + Math.random() * 0.25,   // fall speed (px per 60fps frame)
      p: Math.random() * Math.PI * 2,                 // sway phase
      sway: 0.25 + Math.random() * 0.35
    };
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildSprites();

    const target = Math.min(90, Math.round(w / 16));  // ~25 on phones, 90 max on desktop
    while (flakes.length < target) flakes.push(makeFlake(true));
    flakes.length = target;
  };

  const frame = t => {
    const dt = Math.min((t - last) / 16.67, 3);
    last = t;
    ctx.clearRect(0, 0, w, h);

    for (const f of flakes) {
      f.y += f.v * dt;
      f.p += 0.012 * dt;
      f.x += Math.sin(f.p) * f.sway * dt;

      if (f.y > h + 10) { Object.assign(f, makeFlake(false)); }
      if (f.x < -10) f.x = w + 10;
      else if (f.x > w + 10) f.x = -10;

      const s = sprites[f.size];
      ctx.drawImage(s.img, f.x - s.d / 2, f.y - s.d / 2, s.d, s.d);
    }
    raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (raf || !enabled) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  // ── Toggle button ───────────────────────────────────────
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "xmas-snow-toggle";
  btn.textContent = "❄";
  btn.setAttribute("aria-label", "Toggle snow");
  btn.title = "Snow on/off";

  const applyState = () => {
    btn.setAttribute("aria-pressed", String(enabled));
    canvas.classList.toggle("off", !enabled);
    if (enabled) start(); else { stop(); ctx.clearRect(0, 0, w, h); }
  };

  btn.addEventListener("click", () => {
    enabled = !enabled;
    writePref(enabled);
    applyState();
  });
  document.body.appendChild(btn);

  // ── Wire up ─────────────────────────────────────────────
  resize();
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });

  // pause while the tab is hidden
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop(); else start();
  });

  applyState();
});