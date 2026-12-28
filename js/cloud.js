// Sample rings perpendicular to a trefoil curve, then rotate the cloud in 3D.
(() => {
  const canvas = document.getElementById("cloud");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const button = document.getElementById("motion");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const { sin, cos, hypot, PI } = Math;
  const points = [];
  for (let i = 0; i < 440; i++) {
    const t = 2 * PI * i / 440;
    const x = sin(t) + 2 * sin(2*t);
    const y = cos(t) - 2 * cos(2*t);
    const z = -sin(3*t);
    const dx = cos(t) + 4 * cos(2*t);
    const dy = -sin(t) + 4 * sin(2*t);
    const dz = -3 * cos(3*t);
    const h = hypot(dx, dy);
    const length = hypot(h, dz);
    for (let j = 0; j < 52; j++) {
      const a = 2 * PI * j / 52 + t;
      const u = .69 * cos(a), v = .69 * sin(a);
      points.push([
        x - (dy*u + dx*dz*v/length)/h,
        y + (dx*u - dy*dz*v/length)/h,
        z + h*v/length
      ]);
    }
  }

  let angle = 0, drag = null, playing = !reduced.matches;
  let visible = false, frame, last = 0;
  function draw() {
    const w = canvas.width, h = canvas.height;
    const dark = document.documentElement.dataset.theme === "dark";
    ctx.clearRect(0, 0, w, h);
    const c = cos(angle), s = sin(angle);
    const tilt = .37 + .28 * sin(angle * 2);
    const ct = cos(tilt), st = sin(tilt);
    const scale = h / 7.35;
    ctx.fillStyle = dark ? "#ff6965" : "#db1616";
    for (const [x, y, z] of points) {
      const r = c*x - s*y;
      const q = s*x + c*y;
      const depth = st*q + ct*z;
      const size = scale * (.033 + depth*.006);
      ctx.globalAlpha = .55 + depth*.115;
      ctx.fillRect(w/2 + scale*r*1.1, h/2 + scale*(ct*q - st*z), size, size);
    }
  }
  function animate(now) {
    if (now - last >= 32) {
      angle += Math.min(now - last, 50) * .00016;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(animate);
  }
  function sync() {
    cancelAnimationFrame(frame);
    button.textContent = document.documentElement.lang === "ar" ? (playing ? "إيقاف" : "تشغيل") : (playing ? "Pause" : "Play");
    if (visible && playing && !drag) frame = requestAnimationFrame(animate);
  }
  button.onclick = () => { playing = !playing; sync(); };
  reduced.onchange = () => { playing = !reduced.matches; sync(); };
  canvas.onpointerdown = e => {
    canvas.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, angle };
    sync();
  };
  canvas.onpointermove = e => {
    if (!drag) return;
    angle = drag.angle + (e.clientX - drag.x) * .012;
    draw();
  };
  canvas.onlostpointercapture = () => { drag = null; sync(); };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
  new ResizeObserver(() => {
    const ratio = Math.min(2, devicePixelRatio);
    canvas.width = canvas.clientWidth * ratio;
    canvas.height = canvas.clientHeight * ratio;
    draw();
  }).observe(canvas);
  new MutationObserver(draw).observe(document.documentElement, {
    attributes: true, attributeFilter: ["data-theme"]
  });
})();
