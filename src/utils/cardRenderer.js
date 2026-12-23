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
  drawStar(ctx, cx, cy, size, size * 0.24, 4);
  ctx.restore();
}

function drawSnowflakeVector(ctx, cx, cy, r, color, alpha = 0.55) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.2, r * 0.11);
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    ctx.moveTo(0, -r * 0.58);
    ctx.lineTo(-r * 0.26, -r * 0.78);
    ctx.moveTo(0, -r * 0.58);
    ctx.lineTo(r * 0.26, -r * 0.78);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSnowDots(ctx, width, height, count, seed, maxY = height) {
  const rand = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rand() * width;
    const y = rand() * maxY;
    const r = 1.2 + rand() * 3.2;
    const a = 0.22 + rand() * 0.58;
    ctx.fillStyle = `rgba(242, 248, 255, ${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawRealisticMoon(ctx, cx, cy, r, glowRadius) {
  const halo = ctx.createRadialGradient(cx, cy, r * 0.6, cx, cy, glowRadius);
  halo.addColorStop(0, 'rgba(255, 246, 214, 0.44)');
  halo.addColorStop(0.45, 'rgba(210, 224, 248, 0.14)');
  halo.addColorStop(1, 'rgba(210, 224, 248, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, glowRadius, 0, Math.PI * 2);
  ctx.fill();

  const disc = ctx.createRadialGradient(
    cx - r * 0.28,
    cy - r * 0.28,
    r * 0.1,
    cx,
    cy,
    r
  );
  disc.addColorStop(0, '#fffdf6');
  disc.addColorStop(0.65, '#efe4c8');
  disc.addColorStop(1, '#c9b890');
  ctx.fillStyle = disc;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  // Subtle lunar mare texture
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = 'rgba(130, 118, 96, 0.14)';
  ctx.beginPath();
  ctx.ellipse(cx - r * 0.24, cy - r * 0.12, r * 0.28, r * 0.22, -0.3, 0, Math.PI * 2);
  ctx.ellipse(cx + r * 0.2, cy + r * 0.18, r * 0.22, r * 0.18, 0.4, 0, Math.PI * 2);
  ctx.ellipse(cx + r * 0.12, cy - r * 0.34, r * 0.14, r * 0.1, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBauble(ctx, x, yStart, hangLen, r, baseHex, darkHex, highlightHex) {
  // String
  ctx.strokeStyle = 'rgba(226, 190, 118, 0.72)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(x, yStart);
  ctx.lineTo(x, yStart + hangLen);
  ctx.stroke();

  const cy = yStart + hangLen + r;
  // Soft ambient halo
  const halo = ctx.createRadialGradient(x, cy, r * 0.3, x, cy, r * 2.2);
  halo.addColorStop(0, 'rgba(244, 205, 114, 0.22)');
  halo.addColorStop(1, 'rgba(244, 205, 114, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, cy, r * 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Metallic sphere
  const sphere = ctx.createRadialGradient(x - r * 0.32, cy - r * 0.32, r * 0.08, x, cy, r);
  sphere.addColorStop(0, highlightHex);
  sphere.addColorStop(0.45, baseHex);
  sphere.addColorStop(1, darkHex);
  ctx.fillStyle = sphere;
  ctx.beginPath();
  ctx.arc(x, cy, r, 0, Math.PI * 2);
  ctx.fill();

  // Decorative gold waist band
  ctx.strokeStyle = 'rgba(255, 244, 206, 0.5)';
  ctx.lineWidth = Math.max(1.2, r * 0.1);
  ctx.beginPath();
  ctx.arc(x, cy, r * 0.92, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // Cap & ring
  ctx.fillStyle = '#e2be76';
  ctx.fillRect(x - r * 0.26, yStart + hangLen - r * 0.24, r * 0.52, r * 0.34);
  ctx.strokeStyle = '#f7e9c4';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(x, yStart + hangLen - r * 0.32, r * 0.18, 0, Math.PI * 2);
  ctx.stroke();
}

function drawDetailedPineTree(ctx, cx, baseY, treeHeight, baseWidth, colorDark, colorLight, snowColor = null) {
  const tiers = 4;
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers;
    const tierW = baseWidth * (1 - t * 0.56);
    const tierBottom = baseY - t * treeHeight * 0.62;
    const tierTop = tierBottom - treeHeight * 0.42;

    const grad = ctx.createLinearGradient(cx - tierW * 0.5, tierTop, cx + tierW * 0.5, tierBottom);
    grad.addColorStop(0, colorLight);
    grad.addColorStop(1, colorDark);
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.moveTo(cx, tierTop);
    ctx.lineTo(cx - tierW * 0.5, tierBottom);
    ctx.quadraticCurveTo(cx, tierBottom + 12, cx + tierW * 0.5, tierBottom);
    ctx.closePath();
    ctx.fill();

    if (snowColor) {
      ctx.fillStyle = snowColor;
      ctx.beginPath();
      ctx.moveTo(cx, tierTop);
      ctx.lineTo(cx - tierW * 0.24, tierTop + (tierBottom - tierTop) * 0.42);
      ctx.quadraticCurveTo(cx, tierTop + (tierBottom - tierTop) * 0.32, cx + tierW * 0.24, tierTop + (tierBottom - tierTop) * 0.42);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function drawPineBranchArc(ctx, x1, y1, cx, cy, x2, y2, needleColor = '#0f3b2e') {
  ctx.save();
  ctx.strokeStyle = '#3b2818';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.stroke();

  const steps = 22;
  ctx.strokeStyle = needleColor;
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;
    const len = 18 + Math.sin(t * Math.PI) * 18;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px - 10, py + len);
    ctx.moveTo(px, py);
    ctx.lineTo(px + 12, py + len * 0.9);
    ctx.stroke();
  }
  ctx.restore();
}

/* Soft scrim wash keeping center greeting text ultra-readable over rich artwork */
function drawTextSafeWash(ctx, width, height, colorRgba) {
  const g = ctx.createRadialGradient(
    width * 0.5,
    height * 0.47,
    width * 0.06,
    width * 0.5,
    height * 0.47,
    width * 0.48
  );
  g.addColorStop(0, colorRgba);
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, height);
}

/* 1. Golden Elegance — Rich emerald, gold filigree frame, layered pine branches & baubles */
function drawGoldenEleganceDecor(ctx, width, height, accent) {
  const rand = seededRandom(2026);

  // Warm ambient depth corners
  const topGlow = ctx.createRadialGradient(width / 2, 120, 10, width / 2, 120, width * 0.55);
  topGlow.addColorStop(0, 'rgba(226, 190, 118, 0.24)');
  topGlow.addColorStop(1, 'rgba(226, 190, 118, 0)');
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, width, height * 0.6);

  // Subtle gold bokeh orbs
  for (let i = 0; i < 38; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const r = 4 + rand() * 18;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(255, 240, 194, 0.26)');
    grad.addColorStop(1, 'rgba(226, 190, 118, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Lush corner evergreen garlands
  drawPineBranchArc(ctx, 0, 26, width * 0.2, 108, width * 0.34, 42, '#0e4535');
  drawPineBranchArc(ctx, width, 26, width * 0.8, 108, width * 0.66, 42, '#0e4535');
  drawPineBranchArc(ctx, 0, height - 30, width * 0.16, height - 115, width * 0.32, height - 42, '#0c3b2d');
  drawPineBranchArc(ctx, width, height - 30, width * 0.84, height - 115, width * 0.68, height - 42, '#0c3b2d');

  // Double gold architectural frame
  ctx.strokeStyle = 'rgba(226, 190, 118, 0.72)';
  ctx.lineWidth = 2.6;
  ctx.strokeRect(42, 42, width - 84, height - 84);
  ctx.strokeStyle = 'rgba(226, 190, 118, 0.32)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(56, 56, width - 112, height - 112);

  // Corner diamonds
  [
    [42, 42],
    [width - 42, 42],
    [42, height - 42],
    [width - 42, height - 42],
  ].forEach(([cx, cy]) => drawSparkle(ctx, cx, cy, 18, accent, 0.92));

  // Hanging ornate gold baubles flanking top
  drawBauble(ctx, width * 0.16, 42, 76, 22, '#d8aa4c', '#7c5617', '#fff5d6');
  drawBauble(ctx, width * 0.24, 42, 42, 14, '#e2be76', '#8d6420', '#fff8e2');
  drawBauble(ctx, width * 0.84, 42, 76, 22, '#d8aa4c', '#7c5617', '#fff5d6');
  drawBauble(ctx, width * 0.76, 42, 42, 14, '#e2be76', '#8d6420', '#fff8e2');

  // Centerpiece golden-emerald Christmas tree emblem
  const tx = width / 2;
  const ty = 86;
  drawDetailedPineTree(ctx, tx, ty + 114, 108, 118, '#0b382b', '#1d644f', 'rgba(244, 224, 172, 0.25)');
  ctx.fillStyle = accent;
  drawStar(ctx, tx, ty, 15, 6, 5);
  // Subtle garland lights on tree emblem
  [
    [tx - 16, ty + 48],
    [tx + 14, ty + 54],
    [tx - 26, ty + 84],
    [tx + 2, ty + 80],
    [tx + 28, ty + 90],
  ].forEach(([lx, ly]) => {
    ctx.fillStyle = '#fff5d2';
    ctx.beginPath();
    ctx.arc(lx, ly, 3.6, 0, Math.PI * 2);
    ctx.fill();
  });

  drawTextSafeWash(ctx, width, height, 'rgba(6, 24, 18, 0.62)');
}

/* 2. Winter Wonderland — Realistic moon, icy mountains, snow-covered pines & vector snowflakes */
function drawWinterWonderlandDecor(ctx, width, height) {
  drawRealisticMoon(ctx, width * 0.8, height * 0.14, 46, 175);
  drawSnowDots(ctx, width, height, 110, 1225, height - 120);

  // Crisp vector snowflakes framing upper corners
  drawSnowflakeVector(ctx, 118, 136, 36, '#dcebff', 0.42);
  drawSnowflakeVector(ctx, 172, 196, 18, '#dcebff', 0.34);
  drawSnowflakeVector(ctx, width - 110, 210, 26, '#dcebff', 0.36);

  // Distant snowy mountain range
  const mtnGrad = ctx.createLinearGradient(0, height - 280, 0, height - 80);
  mtnGrad.addColorStop(0, '#36567e');
  mtnGrad.addColorStop(1, '#102340');
  ctx.fillStyle = mtnGrad;
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, height - 170);
  ctx.lineTo(width * 0.18, height - 250);
  ctx.lineTo(width * 0.36, height - 165);
  ctx.lineTo(width * 0.54, height - 235);
  ctx.lineTo(width * 0.76, height - 160);
  ctx.lineTo(width * 0.92, height - 220);
  ctx.lineTo(width, height - 170);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  // Snow-dusted rolling hills
  const hillGrad = ctx.createLinearGradient(0, height - 120, 0, height);
  hillGrad.addColorStop(0, 'rgba(218, 236, 255, 0.52)');
  hillGrad.addColorStop(1, 'rgba(130, 168, 210, 0.25)');
  ctx.fillStyle = hillGrad;
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, height - 86);
  ctx.quadraticCurveTo(width * 0.32, height - 128, width * 0.64, height - 74);
  ctx.quadraticCurveTo(width * 0.85, height - 52, width, height - 92);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  // Detailed snow-covered pine trees flanking left & right
  drawDetailedPineTree(ctx, 108, height - 48, 170, 118, '#0c213d', '#1c3e68', 'rgba(232, 244, 255, 0.78)');
  drawDetailedPineTree(ctx, 198, height - 56, 128, 90, '#102a4b', '#204570', 'rgba(232, 244, 255, 0.65)');
  drawDetailedPineTree(ctx, width - 112, height - 44, 182, 124, '#0c213d', '#1c3e68', 'rgba(232, 244, 255, 0.78)');
  drawDetailedPineTree(ctx, width - 204, height - 58, 120, 86, '#102a4b', '#204570', 'rgba(232, 244, 255, 0.65)');

  drawTextSafeWash(ctx, width, height, 'rgba(8, 21, 44, 0.58)');
}

/* 3. Traditional Christmas — Festive crimson, lush evergreen frame, baubles & holly */
function drawTraditionalChristmasDecor(ctx, width, height, accent) {
  // Subtle damask-like corner warmth
  const warm = ctx.createRadialGradient(width / 2, height * 0.45, 40, width / 2, height * 0.45, width * 0.58);
  warm.addColorStop(0, 'rgba(180, 42, 58, 0.25)');
  warm.addColorStop(1, 'rgba(42, 6, 12, 0.25)');
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, width, height);

  // Layered evergreen & gold border frame
  ctx.strokeStyle = '#124632';
  ctx.lineWidth = 28;
  ctx.strokeRect(20, 20, width - 40, height - 40);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3.2;
  ctx.strokeRect(42, 42, width - 84, height - 84);
  ctx.strokeStyle = 'rgba(244, 205, 114, 0.28)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(54, 54, width - 108, height - 108);

  // Evergreen pine boughs draping top edge
  drawPineBranchArc(ctx, 42, 52, width * 0.26, 112, width * 0.5, 62, '#13543a');
  drawPineBranchArc(ctx, width - 42, 52, width * 0.74, 112, width * 0.5, 62, '#13543a');

  // Rich hanging crimson, emerald & gold baubles
  drawBauble(ctx, width * 0.19, 42, 86, 22, '#e2be76', '#8a621c', '#fff6dc');
  drawBauble(ctx, width * 0.31, 42, 52, 16, '#1f6e4f', '#0d3625', '#9ee6c8');
  drawBauble(ctx, width * 0.69, 42, 52, 16, '#1f6e4f', '#0d3625', '#9ee6c8');
  drawBauble(ctx, width * 0.81, 42, 86, 22, '#e2be76', '#8a621c', '#fff6dc');

  // Holly clusters in bottom corners
  const drawHolly = (hx, hy) => {
    ctx.save();
    ctx.fillStyle = '#175a3e';
    ctx.beginPath();
    ctx.ellipse(hx - 24, hy, 28, 12, -0.45, 0, Math.PI * 2);
    ctx.ellipse(hx + 24, hy, 28, 12, 0.45, 0, Math.PI * 2);
    ctx.ellipse(hx, hy - 18, 22, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e03146';
    [
      [hx, hy - 3],
      [hx - 9, hy + 7],
      [hx + 9, hy + 7],
    ].forEach(([bx, by]) => {
      ctx.beginPath();
      ctx.arc(bx, by, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffccd2';
      ctx.beginPath();
      ctx.arc(bx - 2, by - 2, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e03146';
    });
    ctx.restore();
  };

  drawHolly(110, height - 92);
  drawHolly(width - 110, height - 92);
  drawTextSafeWash(ctx, width, height, 'rgba(72, 10, 18, 0.56)');
}

/* 4. Minimal Christmas — Warm ivory paper texture, delicate pine sprig & hairline frame */
function drawMinimalChristmasDecor(ctx, width, height, accent) {
  // Subtle paper border & inner framing
  ctx.strokeStyle = 'rgba(179, 135, 56, 0.46)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(52, 52, width - 104, height - 104);
  ctx.strokeStyle = 'rgba(27, 43, 36, 0.1)';
  ctx.lineWidth = 1;
  ctx.strokeRect(66, 66, width - 132, height - 132);

  // Understated delicate top star emblem & hairlines
  ctx.fillStyle = accent;
  drawStar(ctx, width / 2, 128, 16, 4.5, 4);
  ctx.strokeStyle = 'rgba(179, 135, 56, 0.52)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 120, 128);
  ctx.lineTo(width / 2 - 34, 128);
  ctx.moveTo(width / 2 + 34, 128);
  ctx.lineTo(width / 2 + 120, 128);
  ctx.stroke();

  // Minimalist evergreen botanical sprig at bottom center
  ctx.save();
  ctx.strokeStyle = '#2d4d3e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 78, height - 98);
  ctx.quadraticCurveTo(width / 2, height - 122, width / 2 + 78, height - 98);
  ctx.stroke();
  for (let i = -3; i <= 3; i++) {
    const px = width / 2 + i * 22;
    ctx.beginPath();
    ctx.moveTo(px, height - 108);
    ctx.lineTo(px - 8, height - 124);
    ctx.moveTo(px, height - 108);
    ctx.lineTo(px + 8, height - 92);
    ctx.stroke();
  }
  ctx.fillStyle = '#9e2b38';
  [
    [width / 2 - 8, height - 104],
    [width / 2 + 6, height - 108],
    [width / 2 + 1, height - 98],
  ].forEach(([bx, by]) => {
    ctx.beginPath();
    ctx.arc(bx, by, 4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

/* 5. Santa's Christmas — Moonlit sky, Santa sleigh & flying reindeer, glowing trail & snowy pines */
function drawSantasChristmasDecor(ctx, width, height, accent) {
  drawRealisticMoon(ctx, width * 0.78, 148, 48, 165);
  drawSnowDots(ctx, width, height, 85, 2512, height - 130);

  // Golden magic trail sweeping behind sleigh
  const trailGrad = ctx.createLinearGradient(width * 0.56, 152, width * 0.96, 124);
  trailGrad.addColorStop(0, 'rgba(226, 190, 118, 0.9)');
  trailGrad.addColorStop(1, 'rgba(226, 190, 118, 0)');
  ctx.strokeStyle = trailGrad;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(width * 0.55, 152);
  ctx.quadraticCurveTo(width * 0.74, 108, width * 0.94, 148);
  ctx.stroke();

  // Sleigh & 3 flying reindeer heading left
  ctx.save();
  ctx.translate(width * 0.2, 108);
  [0, 96, 192].forEach((rx, idx) => {
    const ry = idx === 1 ? -10 : 0;
    ctx.fillStyle = '#09111f';
    ctx.beginPath();
    ctx.ellipse(rx + 28, ry + 26, 20, 9.5, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(rx + 12, ry + 22);
    ctx.lineTo(rx + 2, ry + 6);
    ctx.lineTo(rx - 8, ry + 8);
    ctx.lineTo(rx + 6, ry + 26);
    ctx.closePath();
    ctx.fill();
    // Antlers
    ctx.strokeStyle = '#d8b989';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(rx + 2, ry + 5);
    ctx.lineTo(rx + 10, ry - 11);
    ctx.moveTo(rx + 6, ry - 3);
    ctx.lineTo(rx + 1, ry - 10);
    ctx.stroke();
    // Legs
    ctx.strokeStyle = '#09111f';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(rx + 14, ry + 32);
    ctx.lineTo(rx + 3, ry + 45);
    ctx.moveTo(rx + 40, ry + 32);
    ctx.lineTo(rx + 56, ry + 45);
    ctx.stroke();
    if (idx === 0) {
      ctx.fillStyle = 'rgba(255, 84, 84, 0.45)';
      ctx.beginPath();
      ctx.arc(rx - 9, ry + 9, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ff5454';
      ctx.beginPath();
      ctx.arc(rx - 9, ry + 9, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(10, 14);
  ctx.quadraticCurveTo(155, 38, 306, 26);
  ctx.stroke();

  // Red & gold sleigh
  ctx.fillStyle = '#a41f31';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(296, 16);
  ctx.quadraticCurveTo(312, 48, 342, 48);
  ctx.lineTo(400, 48);
  ctx.quadraticCurveTo(414, 44, 410, 14);
  ctx.lineTo(384, 22);
  ctx.lineTo(330, 24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(290, 54);
  ctx.lineTo(410, 54);
  ctx.stroke();
  // Santa
  ctx.fillStyle = '#c42b3c';
  ctx.beginPath();
  ctx.arc(334, 12, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(324, 8);
  ctx.lineTo(334, -13);
  ctx.lineTo(346, 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff6e0';
  ctx.beginPath();
  ctx.arc(336, -14, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Layered snowy evergreen horizon
  ctx.fillStyle = '#071722';
  for (let x = 36; x <= width; x += 84) {
    const h = 112 + ((x * 7) % 52);
    drawDetailedPineTree(ctx, x, height, h, h * 0.62, '#051218', '#112c38', 'rgba(224, 240, 255, 0.36)');
  }
  drawTextSafeWash(ctx, width, height, 'rgba(9, 22, 45, 0.58)');
}

/* 6. Bethlehem Star — Guiding Star + Desert Mountains + Three Distinct Wise Men on 3 Camels */
function drawBethlehemStarDecor(ctx, width, height, accent) {
  drawSnowDots(ctx, width, height, 48, 777, height * 0.45);

  const sx = width * 0.24;
  const sy = 126;
  const beam = ctx.createLinearGradient(sx, sy, width * 0.68, height - 80);
  beam.addColorStop(0, 'rgba(255, 242, 194, 0.38)');
  beam.addColorStop(1, 'rgba(226, 190, 118, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(sx - 20, sy);
  ctx.lineTo(sx + 20, sy);
  ctx.lineTo(width * 0.92, height - 40);
  ctx.lineTo(0, height - 40);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#fff5d2';
  ctx.beginPath();
  ctx.moveTo(sx, sy - 76);
  ctx.lineTo(sx + 5, sy);
  ctx.lineTo(sx, sy + 96);
  ctx.lineTo(sx - 5, sy);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(sx - 76, sy);
  ctx.lineTo(sx, sy - 5);
  ctx.lineTo(sx + 76, sy);
  ctx.lineTo(sx, sy + 5);
  ctx.closePath();
  ctx.fill();
  drawStar(ctx, sx, sy, 24, 8, 4);

  // Layered Judean mountains & sweeping desert dunes
  ctx.fillStyle = '#18243b';
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, height - 156);
  ctx.lineTo(width * 0.18, height - 210);
  ctx.lineTo(width * 0.42, height - 148);
  ctx.lineTo(width * 0.68, height - 196);
  ctx.lineTo(width, height - 144);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#0d111d';
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, height - 78);
  ctx.quadraticCurveTo(width * 0.4, height - 118, width * 0.82, height - 74);
  ctx.lineTo(width, height - 92);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  // Three distinct Wise Men on three separate camels
  const kings = [
    { x: width * 0.24, robe: '#135443', coat: '#855d3b' },
    { x: width * 0.49, robe: '#8e1d2e', coat: '#946c47' },
    { x: width * 0.74, robe: '#1d3f7a', coat: '#66462e' },
  ];
  kings.forEach((k) => {
    const baseY = height - 80;
    ctx.save();
    ctx.translate(k.x, baseY);
    ctx.fillStyle = k.coat;
    ctx.beginPath();
    ctx.ellipse(0, -18, 30, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -29, 13, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = k.coat;
    ctx.lineWidth = 8.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-22, -20);
    ctx.quadraticCurveTo(-36, -38, -36, -52);
    ctx.stroke();
    ctx.fillStyle = k.coat;
    ctx.beginPath();
    ctx.ellipse(-42, -52, 9.5, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(-14, -8);
    ctx.lineTo(-16, 20);
    ctx.moveTo(14, -8);
    ctx.lineTo(18, 20);
    ctx.stroke();
    ctx.fillStyle = k.robe;
    ctx.beginPath();
    ctx.moveTo(-9, -58);
    ctx.lineTo(11, -58);
    ctx.lineTo(17, -18);
    ctx.lineTo(-13, -18);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#dfb491';
    ctx.beginPath();
    ctx.arc(0, -66, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = accent;
    drawStar(ctx, 0, -76, 7.5, 3, 5);
    ctx.fillStyle = 'rgba(255, 232, 160, 0.9)';
    ctx.beginPath();
    ctx.arc(-20, -44, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  drawTextSafeWash(ctx, width, height, 'rgba(13, 21, 38, 0.56)');
}

/* 7. Christmas Crib — Peaceful Stable, Starlight Beam, Lanterns & Holy Family */
function drawChristmasCribDecor(ctx, width, height, accent) {
  drawSnowDots(ctx, width, height, 42, 333, height * 0.45);
  const cx = width / 2;
  const baseY = height - 56;

  // Star shining directly over the manger
  ctx.fillStyle = 'rgba(255, 236, 166, 0.24)';
  ctx.beginPath();
  ctx.moveTo(cx - 14, 92);
  ctx.lineTo(cx + 14, 92);
  ctx.lineTo(cx + 220, baseY);
  ctx.lineTo(cx - 220, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff8dc';
  drawStar(ctx, cx, 92, 26, 6.5, 4);

  // Rolling Bethlehem hills
  ctx.fillStyle = '#151924';
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, baseY - 24);
  ctx.quadraticCurveTo(width * 0.3, baseY - 76, width * 0.58, baseY - 28);
  ctx.quadraticCurveTo(width * 0.8, baseY - 62, width, baseY - 20);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  // Wooden stable frame
  ctx.strokeStyle = '#5c3c22';
  ctx.lineWidth = 11;
  ctx.strokeRect(cx - 196, baseY - 118, 392, 118);
  ctx.fillStyle = '#382414';
  ctx.beginPath();
  ctx.moveTo(cx - 236, baseY - 108);
  ctx.lineTo(cx, baseY - 178);
  ctx.lineTo(cx + 236, baseY - 108);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(cx - 236, baseY - 108);
  ctx.lineTo(cx, baseY - 178);
  ctx.lineTo(cx + 236, baseY - 108);
  ctx.stroke();

  // Warm lanterns inside stable eaves
  [cx - 140, cx + 140].forEach((lx) => {
    const lg = ctx.createRadialGradient(lx, baseY - 82, 2, lx, baseY - 82, 42);
    lg.addColorStop(0, 'rgba(255, 232, 152, 0.72)');
    lg.addColorStop(1, 'rgba(244, 196, 98, 0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(lx, baseY - 82, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe9a6';
    ctx.fillRect(lx - 6, baseY - 90, 12, 16);
  });

  // Manger radiance
  const mg = ctx.createRadialGradient(cx, baseY - 24, 6, cx, baseY - 24, 96);
  mg.addColorStop(0, 'rgba(255, 242, 186, 0.9)');
  mg.addColorStop(1, 'rgba(244, 198, 92, 0)');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.arc(cx, baseY - 24, 96, 0, Math.PI * 2);
  ctx.fill();

  // Joseph & Mary
  ctx.fillStyle = '#6f4d32';
  ctx.beginPath();
  ctx.ellipse(cx - 64, baseY - 40, 19, 40, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c5084';
  ctx.beginPath();
  ctx.ellipse(cx + 58, baseY - 34, 17, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e2ba9a';
  ctx.beginPath();
  ctx.arc(cx - 64, baseY - 86, 11, 0, Math.PI * 2);
  ctx.arc(cx + 58, baseY - 74, 10, 0, Math.PI * 2);
  ctx.fill();

  // Baby Jesus in manger
  ctx.fillStyle = '#6e4522';
  ctx.fillRect(cx - 28, baseY - 24, 56, 18);
  ctx.fillStyle = '#fff9eb';
  ctx.beginPath();
  ctx.ellipse(cx, baseY - 26, 18, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e6c1a2';
  ctx.beginPath();
  ctx.arc(cx - 12, baseY - 29, 6.5, 0, Math.PI * 2);
  ctx.fill();

  drawTextSafeWash(ctx, width, height, 'rgba(16, 20, 28, 0.56)');
}

/* 8. Magical Forest — Illuminated layered snowy forest & warm fairy lights */
function drawMagicalForestDecor(ctx, width, height) {
  const rand = seededRandom(888);
  drawRealisticMoon(ctx, width * 0.5, 134, 42, 160);
  drawSnowDots(ctx, width, height, 75, 888, height - 150);

  for (let i = 0; i < 28; i++) {
    const x = rand() * width;
    const y = 90 + rand() * (height - 170);
    const r = 6 + rand() * 18;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255, 232, 152, 0.44)');
    g.addColorStop(1, 'rgba(244, 205, 114, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Draped warm fairy string lights across top
  ctx.strokeStyle = 'rgba(226, 190, 118, 0.36)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 66);
  ctx.quadraticCurveTo(width / 2, 146, width, 66);
  ctx.stroke();
  for (let i = 1; i < 12; i++) {
    const t = i / 12;
    const bx = t * width;
    const by = (1 - t) * (1 - t) * 66 + 2 * (1 - t) * t * 146 + t * t * 66;
    const bg = ctx.createRadialGradient(bx, by, 1, bx, by, 22);
    bg.addColorStop(0, '#fff3be');
    bg.addColorStop(1, 'rgba(226, 190, 118, 0)');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(bx, by, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rich multi-layered snowy pine forest along bottom
  for (let x = 30; x <= width + 40; x += 96) {
    drawDetailedPineTree(ctx, x, height, 210 + ((x * 3) % 60), 120, '#0a2a24', '#164d42', 'rgba(225, 240, 238, 0.42)');
  }
  for (let x = 70; x <= width + 40; x += 110) {
    drawDetailedPineTree(ctx, x, height + 10, 145 + ((x * 5) % 45), 96, '#051513', '#0e3029', 'rgba(232, 244, 242, 0.32)');
  }

  drawTextSafeWash(ctx, width, height, 'rgba(7, 28, 28, 0.56)');
}

/* 9. Christmas Lights — Multi-colored glowing bulbs & festive hanging ornaments */
function drawChristmasLightsDecor(ctx, width, height) {
  const palette = ['#ff6b6b', '#ffd97d', '#5eead4', '#74b9ff', '#f7a8b8'];

  const drawStrand = (yStart, ySag, flip = false) => {
    ctx.strokeStyle = 'rgba(255, 240, 200, 0.4)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, yStart);
    ctx.quadraticCurveTo(width / 2, ySag, width, yStart);
    ctx.stroke();

    const bulbs = 13;
    for (let i = 1; i < bulbs; i++) {
      const t = i / bulbs;
      const bx = t * width;
      const by = (1 - t) * (1 - t) * yStart + 2 * (1 - t) * t * ySag + t * t * yStart;
      const col = palette[(i + (flip ? 2 : 0)) % palette.length];
      const halo = ctx.createRadialGradient(bx, by + (flip ? -6 : 6), 1, bx, by + (flip ? -6 : 6), 38);
      halo.addColorStop(0, col);
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.save();
      ctx.globalAlpha = 0.58;
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(bx, by + (flip ? -6 : 6), 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(bx, by + (flip ? -6 : 6), 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fffdf7';
      ctx.beginPath();
      ctx.arc(bx - 2, by + (flip ? -8 : 4), 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  drawStrand(54, 152, false);
  drawStrand(height - 54, height - 138, true);

  // Subtle evergreen edge accents
  drawPineBranchArc(ctx, 0, 12, 160, 72, 280, 12, '#0f3b2e');
  drawPineBranchArc(ctx, width, 12, width - 160, 72, width - 280, 12, '#0f3b2e');

  drawTextSafeWash(ctx, width, height, 'rgba(18, 16, 28, 0.55)');
}

/* 10. Midnight Christmas — Deep sapphire sky, realistic moon, constellations & gold wreath */
function drawMidnightChristmasDecor(ctx, width, height, accent) {
  drawSnowDots(ctx, width, height, 92, 999, height);

  // Subtle golden celestial wreath circle
  const cx = width / 2;
  const cy = height / 2 - 12;
  const r = Math.min(width, height) * 0.42;
  ctx.strokeStyle = 'rgba(226, 190, 118, 0.36)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([4, 11]);
  ctx.strokeStyle = 'rgba(226, 190, 118, 0.24)';
  ctx.beginPath();
  ctx.arc(cx, cy, r + 15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Crescent moon & soft aura
  const mx = width / 2;
  const my = 122;
  const mg = ctx.createRadialGradient(mx, my, 10, mx, my, 110);
  mg.addColorStop(0, 'rgba(247, 233, 196, 0.32)');
  mg.addColorStop(1, 'rgba(247, 233, 196, 0)');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.arc(mx, my, 110, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f7e9c4';
  ctx.beginPath();
  ctx.arc(mx, my, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#07142e';
  ctx.beginPath();
  ctx.arc(mx + 12, my - 6, 30, 0, Math.PI * 2);
  ctx.fill();

  const stars = [
    [132, 166],
    [224, 114],
    [width - 138, 174],
    [width - 230, 122],
    [142, height - 150],
    [width - 152, height - 140],
  ];
  ctx.strokeStyle = 'rgba(226, 190, 118, 0.22)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(stars[0][0], stars[0][1]);
  ctx.lineTo(stars[1][0], stars[1][1]);
  ctx.moveTo(stars[2][0], stars[2][1]);
  ctx.lineTo(stars[3][0], stars[3][1]);
  ctx.stroke();
  stars.forEach(([sx, sy]) => drawSparkle(ctx, sx, sy, 15, accent, 0.92));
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

  // 2. Template Poster Artwork
  const accent = bg.isLight ? '#a87d30' : template.accentColor;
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
  const maxTextWidth = width - 224;
  const centerX = width / 2;

  const topContentY =
    template.id === 'golden-elegance'
      ? 268
      : template.id === 'santas-christmas'
      ? 250
      : template.id === 'christmas-lights'
      ? 216
      : template.id === 'minimal-christmas'
      ? 238
      : 224;

  const bottomLimitY =
    template.id === 'christmas-crib' || template.id === 'bethlehem-star'
      ? height - (format.id === 'square' ? 285 : 332)
      : height - (format.id === 'square' ? 220 : 272);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  if (isThumbnail) {
    ctx.fillStyle = accent;
    ctx.font = `600 44px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText('2026', centerX, height * 0.4);
    ctx.fillStyle = textColor;
    ctx.font = `600 66px ${font.headingFamily}`;
    ctx.fillText('Merry Christmas', centerX, height * 0.47);
    return;
  }

  ctx.fillStyle = accent;
  ctx.font = `600 22px "Plus Jakarta Sans", sans-serif`;
  ctx.fillText('CHRISTMAS  2026', centerX, topContentY);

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

  // Two-line Dynamic Sender Signature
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
