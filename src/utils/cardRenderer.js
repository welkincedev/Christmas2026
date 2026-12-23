import {
  CARD_BACKGROUNDS,
  CARD_FONTS,
  CARD_FORMATS,
  CARD_TEMPLATES,
} from './cardConfig';

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function drawStar(ctx, cx, cy, outerR, innerR, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function drawSparkle(ctx, cx, cy, size, color, alpha = 0.85) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  drawStar(ctx, cx, cy, size, size * 0.28, 4);
  ctx.restore();
}

function drawSnowDots(ctx, width, height, count, seed, maxY = height) {
  const rand = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rand() * width;
    const y = rand() * maxY;
    const r = 1.2 + rand() * 3.1;
    ctx.fillStyle = `rgba(242, 248, 255, ${0.24 + rand() * 0.56})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/* 1. Golden Elegance */
function drawGoldenEleganceDecor(ctx, width, height, accent) {
  const rand = seededRandom(2026);
  for (let i = 0; i < 34; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const r = 4 + rand() * 16;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(255, 240, 194, 0.28)');
    grad.addColorStop(1, 'rgba(244, 205, 114, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(244, 205, 114, 0.68)';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(42, 42, width - 84, height - 84);
  ctx.strokeStyle = 'rgba(244, 205, 114, 0.3)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(56, 56, width - 112, height - 112);

  [
    [42, 42],
    [width - 42, 42],
    [42, height - 42],
    [width - 42, height - 42],
  ].forEach(([cx, cy]) => drawSparkle(ctx, cx, cy, 17, accent, 0.92));

  const tx = width / 2;
  const ty = 92;
  ctx.save();
  const glow = ctx.createRadialGradient(tx, ty + 55, 8, tx, ty + 55, 100);
  glow.addColorStop(0, 'rgba(244, 205, 114, 0.28)');
  glow.addColorStop(1, 'rgba(244, 205, 114, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(tx, ty + 55, 100, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = accent;
  drawStar(ctx, tx, ty, 13, 5.5, 5);
  ctx.strokeStyle = 'rgba(244, 205, 114, 0.9)';
  ctx.lineWidth = 2.2;
  ctx.fillStyle = 'rgba(18, 72, 55, 0.7)';
  [
    [ty + 14, 28, 36],
    [ty + 38, 44, 42],
    [ty + 68, 60, 48],
  ].forEach(([y, hw, h]) => {
    ctx.beginPath();
    ctx.moveTo(tx, y);
    ctx.lineTo(tx - hw, y + h);
    ctx.lineTo(tx + hw, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });
  ctx.fillStyle = accent;
  ctx.fillRect(tx - 6, ty + 116, 12, 16);
  ctx.restore();
}

/* 2. Winter Wonderland */
function drawWinterWonderlandDecor(ctx, width, height) {
  const moonX = width * 0.8;
  const moonY = height * 0.14;
  const halo = ctx.createRadialGradient(moonX, moonY, 18, moonX, moonY, 155);
  halo.addColorStop(0, 'rgba(255, 250, 232, 0.36)');
  halo.addColorStop(0.5, 'rgba(180, 214, 255, 0.12)');
  halo.addColorStop(1, 'rgba(180, 214, 255, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 155, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fdf7e3';
  ctx.beginPath();
  ctx.arc(moonX, moonY, 34, 0, Math.PI * 2);
  ctx.fill();

  drawSnowDots(ctx, width, height, 95, 1225, height - 130);

  ctx.fillStyle = 'rgba(20, 46, 84, 0.72)';
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, height - 126);
  ctx.quadraticCurveTo(width * 0.28, height - 176, width * 0.56, height - 120);
  ctx.quadraticCurveTo(width * 0.82, height - 76, width, height - 136);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(235, 244, 255, 0.24)';
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, height - 72);
  ctx.quadraticCurveTo(width * 0.35, height - 108, width * 0.7, height - 62);
  ctx.quadraticCurveTo(width * 0.88, height - 42, width, height - 78);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  [95, 165, 230, width - 210, width - 140, width - 75].forEach((px, idx) => {
    const h = 58 + (idx % 3) * 18;
    const py = height - 56;
    ctx.fillStyle = 'rgba(9, 25, 48, 0.88)';
    ctx.beginPath();
    ctx.moveTo(px, py - h);
    ctx.lineTo(px - h * 0.38, py);
    ctx.lineTo(px + h * 0.38, py);
    ctx.closePath();
    ctx.fill();
  });

  drawSparkle(ctx, width / 2, 124, 18, '#e3efff', 0.85);
}

/* 3. Traditional Christmas */
function drawTraditionalChristmasDecor(ctx, width, height, accent) {
  ctx.strokeStyle = 'rgba(21, 74, 52, 0.88)';
  ctx.lineWidth = 22;
  ctx.strokeRect(24, 24, width - 48, height - 48);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, width - 84, height - 84);

  [
    { x: width * 0.22, len: 82, r: 16, color: '#d4a243' },
    { x: width * 0.34, len: 56, r: 12, color: '#f4cd72' },
    { x: width * 0.66, len: 56, r: 12, color: '#f4cd72' },
    { x: width * 0.78, len: 82, r: 16, color: '#d4a243' },
  ].forEach((b) => {
    ctx.strokeStyle = 'rgba(244, 205, 114, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(b.x, 42);
    ctx.lineTo(b.x, 42 + b.len);
    ctx.stroke();

    const grad = ctx.createRadialGradient(
      b.x - b.r * 0.3,
      42 + b.len - b.r * 0.3,
      2,
      b.x,
      42 + b.len,
      b.r
    );
    grad.addColorStop(0, '#fff5d6');
    grad.addColorStop(0.5, b.color);
    grad.addColorStop(1, '#7a5415');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(b.x, 42 + b.len, b.r, 0, Math.PI * 2);
    ctx.fill();
  });

  const drawHolly = (hx, hy) => {
    ctx.save();
    ctx.fillStyle = '#1d6142';
    ctx.beginPath();
    ctx.ellipse(hx - 14, hy, 16, 8, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(hx + 14, hy, 16, 8, 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d63245';
    [
      [hx, hy - 3],
      [hx - 6, hy + 5],
      [hx + 6, hy + 5],
    ].forEach(([bx, by]) => {
      ctx.beginPath();
      ctx.arc(bx, by, 5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  };

  drawHolly(92, height - 86);
  drawHolly(width - 92, height - 86);
  drawSparkle(ctx, width / 2, 128, 16, accent, 0.9);
}

/* 4. Minimal Christmas */
function drawMinimalChristmasDecor(ctx, width, height, accent) {
  ctx.strokeStyle = 'rgba(179, 135, 56, 0.42)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(52, 52, width - 104, height - 104);
  ctx.fillStyle = accent;
  drawStar(ctx, width / 2, 134, 15, 4.5, 4);
  ctx.strokeStyle = 'rgba(179, 135, 56, 0.48)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 48, 170);
  ctx.lineTo(width / 2 + 48, 170);
  ctx.moveTo(width / 2 - 48, height - 112);
  ctx.lineTo(width / 2 + 48, height - 112);
  ctx.stroke();
}

/* 5. Santa's Christmas — Sleigh, Reindeer & Golden Trail */
function drawSantasChristmasDecor(ctx, width, height, accent) {
  drawSnowDots(ctx, width, height, 65, 2512, height - 120);

  // Full glowing moon on upper right
  ctx.fillStyle = 'rgba(255, 240, 194, 0.2)';
  ctx.beginPath();
  ctx.arc(width * 0.78, 140, 95, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff3cf';
  ctx.beginPath();
  ctx.arc(width * 0.78, 140, 42, 0, Math.PI * 2);
  ctx.fill();

  // Golden magic trail sweeping behind sleigh
  const trailGrad = ctx.createLinearGradient(width * 0.52, 150, width * 0.94, 135);
  trailGrad.addColorStop(0, 'rgba(244, 205, 114, 0.85)');
  trailGrad.addColorStop(1, 'rgba(244, 205, 114, 0)');
  ctx.strokeStyle = trailGrad;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(width * 0.54, 148);
  ctx.quadraticCurveTo(width * 0.72, 108, width * 0.92, 148);
  ctx.stroke();

  // Stylized Santa Sleigh + 3 flying reindeer silhouettes heading left
  ctx.save();
  ctx.translate(width * 0.22, 112);
  ctx.fillStyle = '#09111f';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;

  // 3 reindeer silhouettes
  [0, 92, 184].forEach((rx, idx) => {
    const ry = idx === 1 ? -10 : 0;
    ctx.beginPath();
    ctx.ellipse(rx + 28, ry + 26, 20, 9, -0.1, 0, Math.PI * 2);
    ctx.fill();
    // neck & head
    ctx.beginPath();
    ctx.moveTo(rx + 12, ry + 22);
    ctx.lineTo(rx + 2, ry + 6);
    ctx.lineTo(rx - 8, ry + 8);
    ctx.lineTo(rx + 6, ry + 26);
    ctx.closePath();
    ctx.fill();
    // antlers
    ctx.strokeStyle = '#d8b989';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(rx + 2, ry + 5);
    ctx.lineTo(rx + 10, ry - 10);
    ctx.moveTo(rx + 6, ry - 3);
    ctx.lineTo(rx + 1, ry - 10);
    ctx.stroke();
    // legs
    ctx.strokeStyle = '#09111f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rx + 14, ry + 32);
    ctx.lineTo(rx + 4, ry + 44);
    ctx.moveTo(rx + 40, ry + 32);
    ctx.lineTo(rx + 54, ry + 44);
    ctx.stroke();
    // red nose on leader
    if (idx === 0) {
      ctx.fillStyle = '#ff5454';
      ctx.beginPath();
      ctx.arc(rx - 9, ry + 9, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#09111f';
    }
  });

  // Golden reins
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(10, 14);
  ctx.quadraticCurveTo(155, 36, 300, 26);
  ctx.stroke();

  // Sleigh body + Santa silhouette
  ctx.fillStyle = '#a82233';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(290, 16);
  ctx.quadraticCurveTo(306, 46, 336, 46);
  ctx.lineTo(394, 46);
  ctx.quadraticCurveTo(408, 42, 404, 14);
  ctx.lineTo(378, 22);
  ctx.lineTo(324, 24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Runners
  ctx.beginPath();
  ctx.moveTo(286, 52);
  ctx.lineTo(402, 52);
  ctx.stroke();
  // Santa hat & shoulders
  ctx.fillStyle = '#c42b3c';
  ctx.beginPath();
  ctx.arc(328, 12, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(318, 8);
  ctx.lineTo(328, -12);
  ctx.lineTo(340, 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff6e0';
  ctx.beginPath();
  ctx.arc(330, -13, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Snowy evergreen horizon along bottom
  ctx.fillStyle = '#06141a';
  ctx.beginPath();
  ctx.moveTo(0, height);
  for (let x = 0; x <= width; x += 48) {
    const peak = (x / 48) % 2 === 0 ? 112 : 68;
    ctx.lineTo(x, height - peak);
  }
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(232, 244, 255, 0.14)';
  ctx.fillRect(0, height - 38, width, 38);
}

/* 6. Bethlehem Star — Guiding Star + Three Wise Men on Three Camels */
function drawBethlehemStarDecor(ctx, width, height, accent) {
  drawSnowDots(ctx, width, height, 40, 777, height * 0.45);

  // Star of Bethlehem upper-left with golden rays
  const sx = width * 0.24;
  const sy = 128;
  const beam = ctx.createLinearGradient(sx, sy, width * 0.65, height - 90);
  beam.addColorStop(0, 'rgba(255, 242, 194, 0.34)');
  beam.addColorStop(1, 'rgba(244, 205, 114, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(sx - 18, sy);
  ctx.lineTo(sx + 18, sy);
  ctx.lineTo(width * 0.9, height - 40);
  ctx.lineTo(0, height - 40);
  ctx.closePath();
  ctx.fill();

  // Star rays
  ctx.fillStyle = '#fff5d2';
  ctx.beginPath();
  ctx.moveTo(sx, sy - 68);
  ctx.lineTo(sx + 5, sy);
  ctx.lineTo(sx, sy + 86);
  ctx.lineTo(sx - 5, sy);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(sx - 68, sy);
  ctx.lineTo(sx, sy - 5);
  ctx.lineTo(sx + 68, sy);
  ctx.lineTo(sx, sy + 5);
  ctx.closePath();
  ctx.fill();
  drawStar(ctx, sx, sy, 22, 8, 4);

  // Distant desert mountains & dune ridge
  ctx.fillStyle = '#18243b';
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, height - 150);
  ctx.quadraticCurveTo(width * 0.25, height - 195, width * 0.55, height - 140);
  ctx.quadraticCurveTo(width * 0.8, height - 100, width, height - 160);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  // Foreground dune
  ctx.fillStyle = '#0d111d';
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, height - 76);
  ctx.quadraticCurveTo(width * 0.4, height - 110, width * 0.82, height - 72);
  ctx.lineTo(width, height - 88);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  // Three distinct Wise Men on three separate camels!
  const kings = [
    { x: width * 0.24, robe: '#135443', crown: 'arched' },
    { x: width * 0.48, robe: '#8e1d2e', crown: 'turban' },
    { x: width * 0.72, robe: '#1d3f7a', crown: 'tall' },
  ];
  kings.forEach((k) => {
    const baseY = height - 82;
    ctx.save();
    ctx.translate(k.x, baseY);
    // Camel silhouette
    ctx.fillStyle = '#6f4d32';
    ctx.beginPath();
    ctx.ellipse(0, -18, 28, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -28, 12, Math.PI, 0);
    ctx.fill();
    // Camel neck & head
    ctx.strokeStyle = '#6f4d32';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-20, -20);
    ctx.quadraticCurveTo(-34, -36, -34, -50);
    ctx.stroke();
    ctx.fillStyle = '#6f4d32';
    ctx.beginPath();
    ctx.ellipse(-40, -50, 9, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Legs
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-14, -8);
    ctx.lineTo(-16, 18);
    ctx.moveTo(14, -8);
    ctx.lineTo(18, 18);
    ctx.stroke();
    // Wise Man robe
    ctx.fillStyle = k.robe;
    ctx.beginPath();
    ctx.moveTo(-8, -56);
    ctx.lineTo(10, -56);
    ctx.lineTo(16, -18);
    ctx.lineTo(-12, -18);
    ctx.closePath();
    ctx.fill();
    // Head
    ctx.fillStyle = '#dfb491';
    ctx.beginPath();
    ctx.arc(0, -64, 7, 0, Math.PI * 2);
    ctx.fill();
    // Crown
    ctx.fillStyle = accent;
    drawStar(ctx, 0, -74, 7, 3, 5);
    // Gift glow
    ctx.fillStyle = 'rgba(255, 232, 160, 0.85)';
    ctx.beginPath();
    ctx.arc(-18, -42, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

/* 7. Christmas Crib — Peaceful Stable & Glowing Manger */
function drawChristmasCribDecor(ctx, width, height, accent) {
  drawSnowDots(ctx, width, height, 35, 333, height * 0.45);

  const cx = width / 2;
  const baseY = height - 58;

  // Star shining over stable
  ctx.fillStyle = 'rgba(255, 236, 166, 0.25)';
  ctx.beginPath();
  ctx.moveTo(cx - 12, 92);
  ctx.lineTo(cx + 12, 92);
  ctx.lineTo(cx + 210, baseY);
  ctx.lineTo(cx - 210, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff8dc';
  drawStar(ctx, cx, 92, 24, 6, 4);

  // Wooden stable frame along bottom
  ctx.strokeStyle = '#5c3c22';
  ctx.lineWidth = 10;
  ctx.strokeRect(cx - 180, baseY - 110, 360, 110);
  ctx.fillStyle = '#3d2716';
  ctx.beginPath();
  ctx.moveTo(cx - 215, baseY - 102);
  ctx.lineTo(cx, baseY - 168);
  ctx.lineTo(cx + 215, baseY - 102);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx - 215, baseY - 102);
  ctx.lineTo(cx, baseY - 168);
  ctx.lineTo(cx + 215, baseY - 102);
  ctx.stroke();

  // Manger glow
  const mg = ctx.createRadialGradient(cx, baseY - 22, 6, cx, baseY - 22, 85);
  mg.addColorStop(0, 'rgba(255, 242, 186, 0.85)');
  mg.addColorStop(1, 'rgba(244, 198, 92, 0)');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.arc(cx, baseY - 22, 85, 0, Math.PI * 2);
  ctx.fill();

  // Joseph & Mary silhouettes
  ctx.fillStyle = '#6f4d32';
  ctx.beginPath();
  ctx.ellipse(cx - 58, baseY - 38, 18, 38, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c5084';
  ctx.beginPath();
  ctx.ellipse(cx + 52, baseY - 32, 16, 32, 0, 0, Math.PI * 2);
  ctx.fill();
  // Heads
  ctx.fillStyle = '#e2ba9a';
  ctx.beginPath();
  ctx.arc(cx - 58, baseY - 82, 10, 0, Math.PI * 2);
  ctx.arc(cx + 52, baseY - 70, 9.5, 0, Math.PI * 2);
  ctx.fill();

  // Baby Jesus manger
  ctx.fillStyle = '#6e4522';
  ctx.fillRect(cx - 24, baseY - 22, 48, 16);
  ctx.fillStyle = '#fff9eb';
  ctx.beginPath();
  ctx.ellipse(cx, baseY - 24, 16, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e6c1a2';
  ctx.beginPath();
  ctx.arc(cx - 10, baseY - 27, 6, 0, Math.PI * 2);
  ctx.fill();
}

/* 8. Magical Forest — Layered Pine Forest & Glowing Golden Lights */
function drawMagicalForestDecor(ctx, width, height) {
  const rand = seededRandom(888);
  drawSnowDots(ctx, width, height, 60, 888, height - 150);

  // Firefly bokeh orbs
  for (let i = 0; i < 24; i++) {
    const x = rand() * width;
    const y = 80 + rand() * (height - 160);
    const r = 6 + rand() * 18;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255, 232, 152, 0.45)');
    g.addColorStop(1, 'rgba(244, 205, 114, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Top fairy string wire + bulbs
  ctx.strokeStyle = 'rgba(244, 205, 114, 0.35)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, 62);
  ctx.quadraticCurveTo(width / 2, 132, width, 62);
  ctx.stroke();
  for (let i = 1; i < 12; i++) {
    const t = i / 12;
    const bx = t * width;
    const by = (1 - t) * (1 - t) * 62 + 2 * (1 - t) * t * 132 + t * t * 62;
    const bg = ctx.createRadialGradient(bx, by, 1, bx, by, 18);
    bg.addColorStop(0, '#fff3be');
    bg.addColorStop(1, 'rgba(244, 205, 114, 0)');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(bx, by, 18, 0, Math.PI * 2);
    ctx.fill();
  }

  // Layered snowy forest silhouettes
  const layers = [
    { color: '#143c35', h: 165, step: 70 },
    { color: '#0b2622', h: 120, step: 56 },
    { color: '#051513', h: 80, step: 46 },
  ];
  layers.forEach((layer, li) => {
    ctx.fillStyle = layer.color;
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let x = 0; x <= width + layer.step; x += layer.step) {
      const peak = layer.h + ((x + li * 37) % 45);
      ctx.lineTo(x, height - peak);
      ctx.lineTo(x + layer.step / 2, height - peak + 48);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();
  });
}

/* 9. Christmas Lights — Colorful Festive Strands & Ornaments */
function drawChristmasLightsDecor(ctx, width, height) {
  const palette = ['#ff6b6b', '#ffd97d', '#5eead4', '#74b9ff', '#f7a8b8'];

  const drawStrand = (yStart, ySag, flip = false) => {
    ctx.strokeStyle = 'rgba(255, 240, 200, 0.38)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, yStart);
    ctx.quadraticCurveTo(width / 2, ySag, width, yStart);
    ctx.stroke();

    const bulbs = 13;
    for (let i = 1; i < bulbs; i++) {
      const t = i / bulbs;
      const bx = t * width;
      const by =
        (1 - t) * (1 - t) * yStart + 2 * (1 - t) * t * ySag + t * t * yStart;
      const col = palette[(i + (flip ? 2 : 0)) % palette.length];
      const halo = ctx.createRadialGradient(bx, by + (flip ? -6 : 6), 1, bx, by + (flip ? -6 : 6), 34);
      halo.addColorStop(0, col);
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(bx, by + (flip ? -6 : 6), 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(bx, by + (flip ? -6 : 6), 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fffdf7';
      ctx.beginPath();
      ctx.arc(bx - 2, by + (flip ? -8 : 4), 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  drawStrand(54, 152, false);
  drawStrand(height - 54, height - 138, true);
  drawSparkle(ctx, width / 2, 130, 14, '#ffd97d', 0.9);
}

/* 10. Midnight Christmas — Crescent Moon, Constellations & Golden Wreath */
function drawMidnightChristmasDecor(ctx, width, height, accent) {
  drawSnowDots(ctx, width, height, 80, 999, height);

  // Subtle celestial circular wreath ring
  const cx = width / 2;
  const cy = height / 2 - 10;
  const r = Math.min(width, height) * 0.42;
  ctx.strokeStyle = 'rgba(244, 205, 114, 0.34)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.setLineDash([4, 10]);
  ctx.strokeStyle = 'rgba(244, 205, 114, 0.25)';
  ctx.beginPath();
  ctx.arc(cx, cy, r + 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Crescent Moon at top
  const mx = width / 2;
  const my = 122;
  ctx.fillStyle = '#fff2c4';
  ctx.beginPath();
  ctx.arc(mx, my, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#07142e';
  ctx.beginPath();
  ctx.arc(mx + 12, my - 6, 28, 0, Math.PI * 2);
  ctx.fill();

  // Golden constellation stars around frame
  const stars = [
    [130, 160],
    [220, 110],
    [width - 140, 170],
    [width - 230, 120],
    [140, height - 150],
    [width - 150, height - 140],
  ];
  ctx.strokeStyle = 'rgba(244, 205, 114, 0.2)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(stars[0][0], stars[0][1]);
  ctx.lineTo(stars[1][0], stars[1][1]);
  ctx.moveTo(stars[2][0], stars[2][1]);
  ctx.lineTo(stars[3][0], stars[3][1]);
  ctx.stroke();
  stars.forEach(([sx, sy]) => drawSparkle(ctx, sx, sy, 14, accent, 0.92));
}

function wrapParagraphs(ctx, text, maxWidth) {
  const paragraphs = text.split('\n');
  const lines = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push('');
      continue;
    }

    const words = trimmed.split(/\s+/);
    let currentLine = '';

    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        currentLine = candidate;
      } else {
        if (currentLine) lines.push(currentLine);
        if (ctx.measureText(word).width > maxWidth) {
          let chunk = '';
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width <= maxWidth) {
              chunk += ch;
            } else {
              lines.push(chunk);
              chunk = ch;
            }
          }
          currentLine = chunk;
        } else {
          currentLine = word;
        }
      }
    }
    if (currentLine) lines.push(currentLine);
  }

  return lines;
}

/**
 * Renders the personalized Christmas card onto a target HTMLCanvasElement
 * at full export resolution (1080x1350 or 1080x1080).
 */
export function renderChristmasCard(canvas, config, options = {}) {
  if (!canvas) return;
  const format = CARD_FORMATS[config.formatId] || CARD_FORMATS.portrait;
  const template =
    CARD_TEMPLATES.find((t) => t.id === config.templateId) || CARD_TEMPLATES[0];
  const bg =
    CARD_BACKGROUNDS.find((b) => b.id === config.backgroundId) ||
    CARD_BACKGROUNDS[0];
  const font = CARD_FONTS.find((f) => f.id === config.fontId) || CARD_FONTS[0];

  const isThumbnail = Boolean(options.thumbnail);
  const { width, height } = format;
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, bg.top);
  bgGrad.addColorStop(0.52, bg.mid);
  bgGrad.addColorStop(1, bg.bottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  const centerGlow = ctx.createRadialGradient(
    width * 0.5,
    height * 0.46,
    20,
    width * 0.5,
    height * 0.46,
    width * 0.62
  );
  centerGlow.addColorStop(0, bg.glow);
  centerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = centerGlow;
  ctx.fillRect(0, 0, width, height);

  // 2. Template Artwork (10 unique designs!)
  const accent = bg.isLight ? '#b38738' : template.accentColor;
  switch (template.id) {
    case 'golden-elegance':
      drawGoldenEleganceDecor(ctx, width, height, accent);
      break;
    case 'winter-wonderland':
      drawWinterWonderlandDecor(ctx, width, height);
      break;
    case 'traditional-christmas':
      drawTraditionalChristmasDecor(ctx, width, height, accent);
      break;
    case 'santas-christmas':
      drawSantasChristmasDecor(ctx, width, height, accent);
      break;
    case 'bethlehem-star':
      drawBethlehemStarDecor(ctx, width, height, accent);
      break;
    case 'christmas-crib':
      drawChristmasCribDecor(ctx, width, height, accent);
      break;
    case 'magical-forest':
      drawMagicalForestDecor(ctx, width, height);
      break;
    case 'christmas-lights':
      drawChristmasLightsDecor(ctx, width, height);
      break;
    case 'midnight-christmas':
      drawMidnightChristmasDecor(ctx, width, height, accent);
      break;
    default:
      drawMinimalChristmasDecor(ctx, width, height, accent);
  }

  // 3. Typography layout with overflow protection
  const textColor = config.textColor || template.defaultTextColor;
  const maxTextWidth = width - 220;
  const centerX = width / 2;

  const topContentY =
    template.id === 'golden-elegance'
      ? 282
      : template.id === 'santas-christmas'
      ? 248
      : template.id === 'christmas-lights'
      ? 216
      : template.id === 'minimal-christmas'
      ? 240
      : 224;

  const bottomLimitY =
    template.id === 'christmas-crib' || template.id === 'bethlehem-star'
      ? height - (format.id === 'square' ? 275 : 320)
      : height - (format.id === 'square' ? 215 : 265);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  if (isThumbnail) {
    // Simplified readable headline for crisp mini template thumbnails
    ctx.fillStyle = accent;
    ctx.font = `600 44px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('2026', centerX, height * 0.41);
    ctx.fillStyle = textColor;
    ctx.font = `600 66px ${font.headingFamily}`;
    ctx.fillText('Merry Christmas', centerX, height * 0.48);
    return;
  }

  // Eyebrow
  ctx.fillStyle = accent;
  ctx.font = `600 22px "Plus Jakarta Sans", sans-serif`;
  ctx.fillText('CHRISTMAS  2026', centerX, topContentY);

  // Recipient line
  let bodyStartY = topContentY + 54;
  const recipient = (config.recipient || '').trim();
  if (recipient) {
    let recFontSize = 44;
    ctx.font = `600 ${recFontSize}px ${font.headingFamily}`;
    while (ctx.measureText(recipient).width > maxTextWidth && recFontSize > 26) {
      recFontSize -= 2;
      ctx.font = `600 ${recFontSize}px ${font.headingFamily}`;
    }
    ctx.fillStyle = textColor;
    ctx.fillText(recipient, centerX, bodyStartY);
    bodyStartY += recFontSize + 30;
  } else {
    bodyStartY += 16;
  }

  // Message body (auto-fit font size so it never overflows)
  const rawMessage =
    (config.message || '').trim() || 'Merry Christmas & Happy New Year!';
  const availableHeight = Math.max(150, bottomLimitY - bodyStartY);

  let bodyFontSize = format.id === 'square' ? 32 : 36;
  let lineHeight = bodyFontSize * 1.46;
  let wrappedLines = [];

  while (bodyFontSize >= 18) {
    ctx.font = `400 ${bodyFontSize}px ${font.family}`;
    wrappedLines = wrapParagraphs(ctx, rawMessage, maxTextWidth);
    lineHeight = bodyFontSize * 1.46;
    const totalH = wrappedLines.reduce(
      (acc, line) => acc + (line === '' ? lineHeight * 0.5 : lineHeight),
      0
    );
    if (totalH <= availableHeight) break;
    bodyFontSize -= 2;
  }

  const finalTotalH = wrappedLines.reduce(
    (acc, line) => acc + (line === '' ? lineHeight * 0.5 : lineHeight),
    0
  );
  let cursorY = bodyStartY + Math.max(0, (availableHeight - finalTotalH) * 0.35);

  ctx.fillStyle = textColor;
  ctx.font = `400 ${bodyFontSize}px ${font.family}`;
  for (const line of wrappedLines) {
    if (line === '') {
      cursorY += lineHeight * 0.5;
    } else {
      ctx.fillText(line, centerX, cursorY);
      cursorY += lineHeight;
    }
  }

  // Two-line Dynamic Sender Signature:
  // "With warm wishes,"
  // "[Entered Sender Name]"
  const enteredSender = (config.senderName || '').trim();
  const displaySender = enteredSender || 'Your Name';

  ctx.fillStyle = textColor;
  ctx.globalAlpha = 0.85;
  ctx.font = `italic 400 26px ${font.family}`;
  ctx.fillText('With warm wishes,', centerX, bottomLimitY + 12);
  ctx.globalAlpha = 1;

  let senderSize = 36;
  ctx.font = `600 ${senderSize}px ${font.headingFamily}`;
  while (ctx.measureText(displaySender).width > maxTextWidth && senderSize > 20) {
    senderSize -= 2;
    ctx.font = `600 ${senderSize}px ${font.headingFamily}`;
  }
  ctx.fillStyle = accent;
  ctx.fillText(displaySender, centerX, bottomLimitY + 48);
}
