const COLORS = ["#d10e16", "#ff3636", "#ececee", "#7d0913"];
const SQUARES = 46;
const LIFE = 1100;

/** A handful of pixels thrown from a point. Draws nothing when motion is off. */
export const burst = (x: number, y: number) => {
  if (
    document.documentElement.dataset.motion === "off" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) {
    return;
  }
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60";
  document.body.append(canvas);
  const bits = Array.from({ length: SQUARES }, (_, i) => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.6;
    const speed = 220 + Math.random() * 420;
    return {
      color: COLORS[i % COLORS.length],
      size: 4 + Math.floor(Math.random() * 3) * 3,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
    };
  });
  const start = performance.now();
  const draw = (now: number) => {
    const t = (now - start) / 1000;
    if (now - start > LIFE) {
      canvas.remove();
      return;
    }
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.globalAlpha = Math.min(1, (LIFE - (now - start)) / 300);
    for (const { color, size, vx, vy } of bits) {
      context.fillStyle = color;
      // Snapped to a grid, like everything else here.
      const left = Math.round((x + vx * t) / 3) * 3;
      const top = Math.round((y + vy * t + 620 * t * t) / 3) * 3;
      context.fillRect(left, top, size, size);
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
};

export const burstFrom = (element: Element | null) => {
  const box = element?.getBoundingClientRect();
  if (box) {
    burst(box.left + box.width / 2, box.top + box.height / 2);
  }
};
