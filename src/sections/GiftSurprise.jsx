import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion, useInView } from '../utils/parallax';
import './GiftSurprise.css';

const SURPRISE_PARAGRAPHS = [
  "Christmas is not just about the lights, gifts, or celebrations. It's about the warmth we share, the smiles we create, and the beautiful memories we make together.",
  'May you always find reasons to smile, strength in difficult moments, peace in your heart, and happiness in every little thing.',
  'You deserve all the beautiful things life has to offer. Merry Christmas!',
];

function drawBurstSnowflake(ctx, size) {
  ctx.beginPath();
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI) / 3;
    ctx.moveTo(-Math.cos(a) * size * 1.4, -Math.sin(a) * size * 1.4);
    ctx.lineTo(Math.cos(a) * size * 1.4, Math.sin(a) * size * 1.4);
  }
  ctx.stroke();
}

export default function GiftSurprise({ effectsEnabled = true }) {
  const [sectionRef, isVisible] = useInView({ threshold: 0.18 });
  const [phase, setPhase] = useState('closed'); // 'closed' | 'shaking' | 'open'
  const burstCanvasRef = useRef(null);
  const timerRef = useRef(null);

  const isOpen = phase === 'open';
  const isShaking = phase === 'shaking';

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Outward golden star & snowflake burst when lid opens
  useEffect(() => {
    if (phase !== 'open') return;
    const canvas = burstCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!effectsEnabled || prefersReducedMotion()) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = rect.width / 2;
    const cy = Math.min(rect.height * 0.48, 320);

    const particles = Array.from({ length: 78 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.8 + Math.random() * 5.8;
      const kindRand = Math.random();
      const kind = kindRand > 0.62 ? 'snowflake' : kindRand > 0.25 ? 'star' : 'orb';
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        size: 2.0 + Math.random() * 4.0,
        alpha: 1,
        decay: 0.007 + Math.random() * 0.01,
        kind,
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.09,
        color:
          kind === 'snowflake'
            ? '#f0f8ff'
            : Math.random() > 0.28
            ? '#f4cd72'
            : '#fff5d4',
      };
    });

    let rafId = null;
    const animate = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      let alive = false;

      for (const p of particles) {
        if (p.alpha <= 0.01) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.065;
        p.vx *= 0.985;
        p.alpha -= p.decay;
        p.rotation += p.rotSpeed;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.kind === 'snowflake') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.4;
          ctx.lineCap = 'round';
          drawBurstSnowflake(ctx, p.size);
        } else if (p.kind === 'star') {
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#f4cd72';
          ctx.beginPath();
          for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) / 2;
            ctx.lineTo(Math.cos(a) * p.size * 1.65, Math.sin(a) * p.size * 1.65);
            ctx.lineTo(
              Math.cos(a + Math.PI / 4) * p.size * 0.5,
              Math.sin(a + Math.PI / 4) * p.size * 0.5
            );
          }
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (alive) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [phase, effectsEnabled]);

  const handleUnwrap = () => {
    if (phase === 'open' || phase === 'shaking') return;
    if (!effectsEnabled || prefersReducedMotion()) {
      setPhase('open');
      return;
    }
    setPhase('shaking');
    timerRef.current = setTimeout(() => {
      setPhase('open');
    }, 440);
  };

  const handleToggle = () => {
    if (phase === 'open') {
      setPhase('closed');
    } else {
      handleUnwrap();
    }
  };

  return (
    <section
      id="surprise"
      ref={sectionRef}
      className="surprise-section"
      data-parallax-section
      aria-label="Interactive Christmas Surprise"
    >
      <canvas ref={burstCanvasRef} className="surprise-burst-canvas" aria-hidden="true" />

      <div className="surprise-container">
        <p className={`surprise-kicker reveal ${isVisible ? 'is-visible' : ''}`}>
          A Little Christmas Surprise
        </p>
        <p className={`surprise-lead reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}>
          There&rsquo;s something special waiting for you.
        </p>

        {/* Premium 3D-Styled Interactive Gift Box */}
        <div
          className={`gift-stage reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''} ${
            isShaking ? 'gift-stage--shaking' : ''
          } ${isOpen ? 'gift-stage--open' : ''}`}
        >
          {/* Floating Magic Motes around closed box */}
          <span className="gift-mote gift-mote--1" aria-hidden="true" />
          <span className="gift-mote gift-mote--2" aria-hidden="true" />
          <span className="gift-mote gift-mote--3" aria-hidden="true" />
          <span className="gift-mote gift-mote--4" aria-hidden="true" />

          <div className="gift-aura" aria-hidden="true" />
          <div className="gift-light-pillar" aria-hidden="true" />
          <div className="gift-shadow" aria-hidden="true" />

          <button
            type="button"
            className="gift-box"
            onClick={handleToggle}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close and wrap your gift again' : 'Unwrap your Christmas gift'}
          >
            {/* Radiant inner glow when lid opens */}
            <span className="gift-box__inner-light" aria-hidden="true" />
            <span className="gift-box__interior" aria-hidden="true" />

            {/* 3D Hinged Lid + Sculpted Golden Satin Bow */}
            <span className="gift-box__lid" aria-hidden="true">
              <span className="gift-box__bow">
                <span className="gift-box__bow-loop gift-box__bow-loop--bl" />
                <span className="gift-box__bow-loop gift-box__bow-loop--br" />
                <span className="gift-box__bow-loop gift-box__bow-loop--fl" />
                <span className="gift-box__bow-loop gift-box__bow-loop--fr" />
                <span className="gift-box__bow-tail gift-box__bow-tail--l" />
                <span className="gift-box__bow-tail gift-box__bow-tail--r" />
                <span className="gift-box__bow-knot" />
              </span>
              <span className="gift-box__lid-ribbon" />
              <span className="gift-box__lid-sheen" />
            </span>

            {/* 3D Gift Body with Metallic Golden Cross Ribbon */}
            <span className="gift-box__body" aria-hidden="true">
              <span className="gift-box__body-sheen" />
              <span className="gift-box__ribbon-v" />
              <span className="gift-box__ribbon-h" />
            </span>
          </button>
        </div>

        {/* Unwrap Action Button */}
        {!isOpen && (
          <div className={`surprise-actions reveal reveal-delay-2 ${isVisible ? 'is-visible' : ''}`}>
            <button
              type="button"
              className="surprise-btn"
              onClick={handleUnwrap}
              disabled={isShaking}
            >
              {isShaking ? 'Unwrapping...' : 'Unwrap Your Gift'}
            </button>
          </div>
        )}

        {/* Revealed Heartfelt Message — unsealed letter rising from the gift */}
        <div
          className={`surprise-letter ${isOpen ? 'surprise-letter--visible' : ''}`}
          aria-hidden={!isOpen}
        >
          <div className="surprise-letter__inner">
            <span className="surprise-letter__rule" aria-hidden="true" />
            {SURPRISE_PARAGRAPHS.map((text, idx) => (
              <p
                key={idx}
                className="surprise-letter__text"
                style={{ transitionDelay: isOpen ? `${0.2 + idx * 0.16}s` : '0s' }}
              >
                {text}
              </p>
            ))}
            <span className="surprise-letter__rule" aria-hidden="true" />
            <button
              type="button"
              className="surprise-close-btn"
              onClick={() => setPhase('closed')}
              tabIndex={isOpen ? 0 : -1}
            >
              Close &amp; Wrap Again
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
