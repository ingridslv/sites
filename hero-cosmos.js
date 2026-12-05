"use strict";

document.querySelectorAll(".cosmos-backdrop").forEach((canvas) => {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const stage = canvas.parentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0, active: false };
  let width = 1;
  let height = 1;
  let frame = 0;
  let lastTime;
  let elapsed = 0;
  let visible = true;
  let seed = 48;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  function makeMist(color) {
    const texture = document.createElement("canvas");
    texture.width = texture.height = 320;
    const brush = texture.getContext("2d");
    for (let i = 0; i < 20; i++) {
      const offset = i / 19;
      const x = 67 + offset * 184 + (random() - .5) * 28;
      const y = 163 + Math.sin(offset * Math.PI * 2) * 40 + (random() - .5) * 36;
      const radius = 44 + random() * 30;
      const wisp = brush.createRadialGradient(x, y, 0, x, y, radius);
      wisp.addColorStop(0, `rgba(${color},.22)`);
      wisp.addColorStop(.45, `rgba(${color},.12)`);
      wisp.addColorStop(1, `rgba(${color},0)`);
      brush.fillStyle = wisp;
      brush.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }
    return texture;
  }

  const emerald = makeMist("31,200,104");
  const mint = makeMist("97,235,170");
  const jade = makeMist("11,145,98");
  const clouds = [
    { x: .20, y: .28, scale: .95, tilt: -.52, shade: jade },
    { x: .38, y: .72, scale: 1.04, tilt: -.26, shade: emerald },
    { x: .67, y: .40, scale: 1.2, tilt: -.32, shade: emerald },
    { x: .84, y: .26, scale: .95, tilt: -.48, shade: mint },
    { x: .84, y: .86, scale: 1.06, tilt: -.22, shade: jade },
  ].map((cloud, index) => ({ ...cloud, phase: index * 1.8, dx: 0, dy: 0 }));
  const stars = Array.from({ length: 112 }, (_, index) => ({
    x: random(), y: random(), phase: random() * Math.PI * 2,
    radius: .5 + random() * .72, bright: index % 13 === 0, dx: 0, dy: 0,
  }));

  function pushAway(particle, x, y, radius, strength, easing) {
    const dx = x - pointer.x;
    const dy = y - pointer.y;
    const distance = Math.hypot(dx, dy);
    const push = pointer.active && distance < radius && distance > 0
      ? (1 - distance / radius) ** 2 * strength / distance
      : 0;
    particle.dx += (dx * push - particle.dx) * easing;
    particle.dy += (dy * push - particle.dy) * easing;
  }

  function paint(time, easing) {
    ctx.clearRect(0, 0, width, height);
    const cloudSize = Math.max(width * .53, height * .92);
    for (const cloud of clouds) {
      const phase = cloud.phase + time * .28;
      const x = cloud.x * width + Math.sin(phase) * width * .082;
      const y = cloud.y * height + Math.cos(phase * .84) * height * .14;
      pushAway(cloud, x, y, cloudSize * .47, Math.min(cloudSize * .32, 195), easing);
      const size = cloudSize * cloud.scale;
      ctx.save();
      ctx.translate(x + cloud.dx, y + cloud.dy);
      ctx.rotate(cloud.tilt + Math.sin(phase) * .22);
      ctx.globalAlpha = .36 + Math.sin(phase + 1) * .11;
      ctx.drawImage(cloud.shade, -size / 2, -size / 2, size, size);
      ctx.restore();
    }

    ctx.fillStyle = "#c5ffdf";
    const starCount = width < 720 ? 56 : stars.length;
    for (let i = 0; i < starCount; i++) {
      const star = stars[i];
      const x = star.x * width + Math.sin(time * .27 + star.phase) * 3;
      const y = star.y * height + Math.cos(time * .19 + star.phase) * 3;
      pushAway(star, x, y, 115, 43, easing);
      ctx.globalAlpha = (star.bright ? .6 : .32) + Math.sin(time * 1.17 + star.phase) * .16;
      ctx.beginPath();
      ctx.arc(x + star.dx, y + star.dy, star.radius, 0, Math.PI * 2);
      ctx.fill();
      if (star.bright) {
        ctx.fillRect(x + star.dx - 3, y + star.dy - .4, 6, .8);
        ctx.fillRect(x + star.dx - .4, y + star.dy - 3, .8, 6);
      }
    }
    ctx.globalAlpha = 1;
  }

  function animate(now) {
    const delta = now - (lastTime ?? now - 34);
    if (delta >= 32) {
      elapsed += Math.min(delta, 65) / 1000;
      lastTime = now;
      paint(elapsed, 1 - Math.exp(-delta / 170));
    }
    frame = requestAnimationFrame(animate);
  }

  function resize() {
    width = stage.clientWidth;
    height = stage.clientHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5, 1920 / Math.max(1, width));
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    paint(elapsed, 0);
  }

  function syncAnimation() {
    cancelAnimationFrame(frame);
    lastTime = undefined;
    pointer.active = false;
    if (visible && !reducedMotion.matches) frame = requestAnimationFrame(animate);
    else if (visible) paint(elapsed, 1);
  }

  stage.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || reducedMotion.matches) return;
    const bounds = stage.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
    pointer.active = true;
  }, { passive: true });
  stage.addEventListener("pointerleave", () => { pointer.active = false; });
  reducedMotion.addEventListener("change", syncAnimation);
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncAnimation();
  }).observe(stage);
  resize();
  syncAnimation();
});
