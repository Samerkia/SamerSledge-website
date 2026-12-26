// Draws the spinning red galaxy on the home page.
// Purely decorative: delete this file and the <canvas> and the site still works.

const STAR_COUNT = 2600;
const ARMS = 3;
const SPEED = 0.00006; // higher = spins faster
const TILT = 0.36;     // 0 = seen edge-on, 1 = seen from above
const COLORS = ["#ffffff", "#ffb3a8", "#ff5a4d", "#e3132c", "#a30d22"];

const canvas = document.getElementById("galaxy");
const ctx = canvas.getContext("2d");
let width, height;

// Each star has a distance from the middle (0 to 1) and an angle.
const stars = Array.from({ length: STAR_COUNT }, (_, i) => {
  const distance = 0.2 + 0.8 * Math.random() ** 1.3;
  const scatter = (Math.random() + Math.random() - 1) * 0.75;
  const arm = ((i % ARMS) / ARMS) * Math.PI * 2;
  const colorIndex = Math.floor((distance * 0.7 + Math.random() * 0.3) * COLORS.length);
  return {
    distance,
    angle: arm + distance * 5 + scatter,
    size: 0.8 + Math.random() * 1.8,
    color: COLORS[Math.min(colorIndex, COLORS.length - 1)],
  };
});

function drawStars(x, y, radius, turn, inFront) {
  for (const star of stars) {
    const angle = star.angle + turn;
    const depth = Math.sin(angle);
    if (depth > 0 !== inFront) continue;
    ctx.fillStyle = star.color;
    ctx.fillRect(
      x + Math.cos(angle) * star.distance * radius,
      y + depth * star.distance * radius * TILT,
      star.size, star.size
    );
  }
}

// The retro sun: a circle cut into stripes that get thinner lower down.
function drawSun(x, y, radius) {
  const fill = ctx.createLinearGradient(0, y - radius, 0, y + radius);
  fill.addColorStop(0, "#ff6a55");
  fill.addColorStop(0.55, "#e3132c");
  fill.addColorStop(1, "#8a081a");

  const stripes = [[-1, 1.05], [0.1, 0.17], [0.33, 0.14], [0.54, 0.11], [0.73, 0.08]];
  ctx.save();
  ctx.beginPath();
  for (const [top, size] of stripes) {
    ctx.rect(x - radius, y + top * radius, radius * 2, size * radius);
  }
  ctx.clip();
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function draw(time) {
  // These positions match .emblem in css/style.css, which sits on top of the sun
  const wide = matchMedia("(min-width: 861px)").matches;
  const x = width * (wide ? 0.7 : 0.5);
  const y = height * (wide ? 0.5 : 0.29);
  const radius = wide ? Math.min(width * 0.42, 720) : Math.max(width * 0.62, 280);

  ctx.clearRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, "rgba(227, 19, 44, 0.42)");
  glow.addColorStop(1, "rgba(227, 19, 44, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.3);
  drawStars(0, 0, radius, time * SPEED, false); // stars behind the sun
  ctx.restore();

  drawSun(x, y, radius * 0.3);

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.3);
  drawStars(0, 0, radius, time * SPEED, true); // stars in front of the sun
  ctx.restore();
}

function resize() {
  const scale = Math.min(devicePixelRatio, 2);
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  canvas.width = width * scale;
  canvas.height = height * scale;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  draw(performance.now());
}

function animate(time) {
  if (scrollY < height) draw(time); // skip drawing once scrolled past
  requestAnimationFrame(animate);
}

addEventListener("resize", resize);
resize();

// People who turn off animations get a still picture instead.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  requestAnimationFrame(animate);
}
