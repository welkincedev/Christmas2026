import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils/parallax';

function drawSnowflakeCrystal(ctx, x, y, r, rot, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = `rgba(255, 250, 232, ${alpha})`;
  ctx.lineWidth = Math.max(0.9, r * 0.22);
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(-r, 0);
    ctx.lineTo(r, 0);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Full-viewport atmospheric canvas rendering:
 *  - Continuous ambient falling snow & golden stardust
 *  - Interactive snow cursor/pointer trail on desktop
 *  - Subtle snowflake bursts on click or gentle touch
 * Respects prefers-reduced-motion and the user-controlled `effectsEnabled` flag.
 */
export default function SnowCanvas({ effectsEnabled = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const calm = !effectsEnabled || prefersReducedMotion();
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 768;
    const snowCount = calm ? Math.floor((isMobile ? 20 : 38)) : isMobile ? 48 : 95;
    const goldCount = calm ? 8 : isMobile ? 12 : 24;

    const snowflakes = Array.from({ length: snowCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 2.2,
      speedY: 0.35 + Math.random() * 0.9,
      speedX: (Math.random() - 0.5) * 0.28,
      swayAmp: 0.25 + Math.random() * 0.5,
      swayFreq: 0.008 + Math.random() * 0.015,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.22 + Math.random() * 0.52,
    }));

    const goldMotes = Array.from({ length: goldCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.1 + Math.random() * 2.0,
      speedY: -0.14 - Math.random() * 0.22,
      speedX: (Math.random() - 0.5) * 0.2,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.16 + Math.random() * 0.4,
    }));

    // Interactive cursor/touch snow trail & click bursts (capped for smooth FPS)
    const MAX_TRAIL = isMobile ? 40 : 88;
    const trailParticles = [];
    let lastSpawnTime = 0;

    const spawnTrail = (x, y, count = 1, burst = false) => {
      if (calm) return;
      for (let i = 0; i < count; i++) {
        if (trailParticles.length >= MAX_TRAIL) {
          trailParticles.shift();
        }
        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? 1.1 + Math.random() * 2.8 : 0.25 + Math.random() * 0.7;
        const isCrystal = burst ? Math.random() > 0.55 : Math.random() > 0.78;
        trailParticles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: burst ? Math.sin(angle) * speed - 0.7 : 0.35 + Math.random() * 0.75,
          r: isCrystal ? 3.2 + Math.random() * 3.4 : 1.1 + Math.random() * 2.3,
          alpha: 0.75 + Math.random() * 0.25,
          decay: burst ? 0.015 + Math.random() * 0.012 : 0.018 + Math.random() * 0.014,
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.05,
          isCrystal,
          isGold: Math.random() > 0.62,
        });
      }
    };

    const onPointerMove = (e) => {
      if (calm || e.pointerType === 'touch') return;
      const now = performance.now();
      if (now - lastSpawnTime < 28) return;
      lastSpawnTime = now;
      spawnTrail(e.clientX, e.clientY, 2, false);
    };

    const onClick = (e) => {
      if (calm) return;
      spawnTrail(e.clientX, e.clientY, 14, true);
    };

    const onTouchMove = (e) => {
      if (calm || !e.touches || !e.touches.length) return;
      const now = performance.now();
      if (now - lastSpawnTime < 75) return;
      lastSpawnTime = now;
      const t = e.touches[0];
      spawnTrail(t.clientX, t.clientY, 1, false);
    };

    const onTouchStart = (e) => {
      if (calm || !e.touches || !e.touches.length) return;
      const t = e.touches[0];
      spawnTrail(t.clientX, t.clientY, 6, true);
    };

    let rafId = null;
    let tick = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      // Ambient snowflakes
      for (const f of snowflakes) {
        if (!calm) {
          f.y += f.speedY;
          f.x += f.speedX + Math.sin(tick * f.swayFreq + f.phase) * f.swayAmp;

          if (f.y > height + 8) {
            f.y = -8;
            f.x = Math.random() * width;
          }
          if (f.x > width + 8) f.x = -8;
          if (f.x < -8) f.x = width + 8;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 248, 255, ${f.alpha})`;
        ctx.fill();
      }

      // Soft golden particles
      for (const g of goldMotes) {
        if (!calm) {
          g.y += g.speedY;
          g.x += g.speedX + Math.cos(tick * 0.01 + g.phase) * 0.18;
          if (g.y < -10) {
            g.y = height + 10;
            g.x = Math.random() * width;
          }
          if (g.x > width + 10) g.x = -10;
          if (g.x < -10) g.x = width + 10;
        }

        const pulse = calm ? 1 : 0.65 + 0.35 * Math.sin(tick * 0.03 + g.phase);
        const grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r * 3.1);
        grad.addColorStop(0, `rgba(255, 236, 179, ${g.alpha * pulse})`);
        grad.addColorStop(0.5, `rgba(244, 205, 114, ${g.alpha * 0.35 * pulse})`);
        grad.addColorStop(1, 'rgba(244, 205, 114, 0)');

        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r * 3.1, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Interactive pointer trail & click burst snowflakes
      for (let i = trailParticles.length - 1; i >= 0; i--) {
        const p = trailParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.vx *= 0.985;
        p.rot += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) {
          trailParticles.splice(i, 1);
          continue;
        }

        if (p.isCrystal) {
          drawSnowflakeCrystal(ctx, p.x, p.y, p.r, p.rot, p.alpha);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.isGold
            ? `rgba(255, 236, 172, ${p.alpha})`
            : `rgba(240, 248, 255, ${p.alpha})`;
          ctx.fill();
        }
      }

      if (!calm) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    window.addEventListener('resize', resize, { passive: true });
    if (!calm) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('click', onClick, { passive: true });
      window.addEventListener('touchmove', onTouchMove, { passive: true });
      window.addEventListener('touchstart', onTouchStart, { passive: true });
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchstart', onTouchStart);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [effectsEnabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 15,
      }}
    />
  );
}
