import { useInView } from '../utils/parallax';
import { StarrySky } from '../components/SceneryLayers';
import './SantaFlight.css';

const TRAIL_SPARKLES = [
  { x: 16, y: 52, s: 5, d: 0.1 },
  { x: 28, y: 40, s: 7, d: 0.6 },
  { x: 42, y: 58, s: 4.5, d: 1.1 },
  { x: 56, y: 45, s: 8, d: 0.3 },
  { x: 70, y: 54, s: 5.5, d: 1.5 },
  { x: 84, y: 42, s: 6.5, d: 0.9 },
  { x: 96, y: 50, s: 4, d: 1.9 },
];

/**
 * Detailed vector flying reindeer facing left, with branched antlers,
 * harness collar, golden bell, and leaping pose.
 */
function Reindeer({ x, y, scale = 1, opacity = 1, delay = '0s', isLeader = false }) {
  return (
    /* Outer <g> holds SVG positioning so CSS transform animation never overrides translate/scale */
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <g className="reindeer-unit" style={{ animationDelay: delay }}>
      {/* Back hind leg (extended back) */}
      <path
        d="M52 24 L66 30 L78 36 L82 40"
        stroke="#6d4c33"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className="reindeer-leg-rear"
        style={{ animationDelay: delay }}
      />
      {/* Near hind leg */}
      <path
        d="M46 25 L58 34 L67 42"
        stroke="#8d6442"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Tail */}
      <path d="M58 17 Q65 13 67 16 Q63 21 58 20 Z" fill="#efe2cc" />

      {/* Torso */}
      <path
        d="M18 16 C28 11, 46 11, 57 16 C61 19, 59 27, 50 28 C38 29, 24 28, 17 24 C13 21, 14 18, 18 16 Z"
        fill="url(#reindeerCoat)"
      />
      {/* Cream belly highlight */}
      <path
        d="M22 25 C34 27, 45 27, 52 25"
        stroke="rgba(244, 224, 192, 0.45)"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Front far leg (reaching forward) */}
      <path
        d="M20 22 L10 31 L2 36"
        stroke="#6d4c33"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className="reindeer-leg-front"
        style={{ animationDelay: delay }}
      />
      {/* Front near leg (tucked gracefully) */}
      <path
        d="M25 23 L17 34 L10 41"
        stroke="#8d6442"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Neck & Chest */}
      <path
        d="M18 19 C13 12, 11 4, 12 -2 L21 -1 C22 6, 25 12, 27 17 Z"
        fill="url(#reindeerCoat)"
      />
      {/* Fluffy chest ruff */}
      <path
        d="M15 15 Q12 18 17 21 Q20 18 18 14 Z"
        fill="rgba(244, 228, 200, 0.55)"
      />

      {/* Head facing left */}
      <path
        d="M19 -4 C15 -9, 6 -8, 1 -4 C-3 -1, -5 2, -2 5 C2 7, 10 6, 16 3 C20 1, 21 -1, 19 -4 Z"
        fill="url(#reindeerCoat)"
      />
      {/* Ear */}
      <path d="M16 -6 L24 -12 L21 -3 Z" fill="#8d6442" />
      <path d="M17 -6 L22 -10 L20 -4 Z" fill="#c79e78" />

      {/* Eye */}
      <circle cx="9" cy="-1.5" r="1.4" fill="#180e08" />
      <circle cx="8.5" cy="-2" r="0.5" fill="#fff5e0" />

      {/* Lead reindeer glowing red nose vs dark nose */}
      {isLeader ? (
        <g>
          <circle
            cx="-3.5"
            cy="2"
            r="9"
            fill="rgba(255, 72, 72, 0.45)"
            className="leader-nose-glow"
          />
          <circle cx="-3.5" cy="2" r="3.4" fill="#ff5454" />
          <circle cx="-4.3" cy="1.1" r="1.1" fill="#ffd8d8" />
        </g>
      ) : (
        <circle cx="-3.5" cy="2.2" r="2.2" fill="#2c1d13" />
      )}

      {/* Branched Antlers */}
      <g stroke="#d8b989" strokeWidth="1.9" strokeLinecap="round" fill="none">
        <path d="M14 -7 C15 -16, 20 -24, 28 -28" />
        <path d="M18 -16 L13 -24" />
        <path d="M22 -21 L22 -29" />
        <path d="M25 -25 L32 -23" />
        <path d="M12 -7 C10 -15, 7 -22, 1 -26" opacity="0.72" />
        <path d="M8 -16 L1 -19" opacity="0.72" />
      </g>

      {/* Festive Collar & Golden Jingle Bell */}
      <path
        d="M12 10 Q21 15 26 11"
        stroke="#a81d2c"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="13.5" cy="14.5" r="3.6" fill="#f4cd72" />
      <circle cx="13.5" cy="14.5" r="7" fill="rgba(244, 205, 114, 0.3)" className="bell-shimmer" />
      <circle cx="12.5" cy="13.6" r="1" fill="#fff8de" />

      {/* Back Harness Strap */}
      <path
        d="M36 13 Q35 20 36 27"
        stroke="#f4cd72"
        strokeWidth="2.1"
        opacity="0.85"
      />
      </g>
    </g>
  );
}

export default function SantaFlight() {
  const [sectionRef, isVisible] = useInView({ threshold: 0.14 });

  return (
    <section
      id="santa-flight"
      ref={sectionRef}
      className="santa-section"
      data-parallax-section
      aria-label="Santa Claus and Flying Reindeer"
    >
      <StarrySky className="santa-stars" />

      {/* Ambient Moon Glow */}
      <div className="santa-sky-moon" aria-hidden="true">
        <div className="santa-sky-moon__halo" />
        <div className="santa-sky-moon__disc" />
      </div>

      {/* Narrative Caption */}
      <div className="santa-header">
        <p className={`santa-eyebrow reveal ${isVisible ? 'is-visible' : ''}`}>
          Across the Midnight Sky
        </p>
        <h2
          className={`santa-title gold-shimmer reveal reveal-delay-1 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          Wishes Carried on Golden Sleigh Bells
        </h2>
        <p
          className={`santa-subtitle reveal reveal-delay-2 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          High above the sleeping evergreen valleys, magic drifts on the winter wind.
        </p>
      </div>

      {/* Flying Sleigh & Reindeer Track (Scroll-driven right → left) */}
      <div className="santa-flight-stage" aria-hidden="true">
        <div className="santa-flight-carrier">
          {/* Glowing Golden Stardust Trail behind sleigh */}
          <div className="sleigh-trail">
            <svg viewBox="0 0 280 90" className="sleigh-trail__svg">
              <defs>
                <linearGradient id="trailGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="rgba(244, 205, 114, 0.72)" />
                  <stop offset="50%" stopColor="rgba(255, 232, 160, 0.34)" />
                  <stop offset="100%" stopColor="rgba(244, 205, 114, 0)" />
                </linearGradient>
              </defs>
              <path
                d="M0 48 Q68 24, 140 50 T280 42"
                stroke="url(#trailGrad)"
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M0 58 Q74 74, 152 46 T280 56"
                stroke="url(#trailGrad)"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>
            {TRAIL_SPARKLES.map((sp, idx) => (
              <span
                key={idx}
                className="trail-sparkle"
                style={{
                  left: `${sp.x}%`,
                  top: `${sp.y}%`,
                  width: `${sp.s}px`,
                  height: `${sp.s}px`,
                  animationDelay: `${sp.d}s`,
                }}
              />
            ))}
          </div>

          {/* Illustrated Santa Sleigh + Team of 4 Reindeer SVG (facing left) */}
          <svg
            viewBox="-10 0 695 190"
            className="santa-team-svg"
            role="img"
            aria-label="Santa Claus riding a golden-trimmed red sleigh pulled by four flying reindeer"
          >
            <defs>
              <linearGradient id="reindeerCoat" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a87951" />
                <stop offset="55%" stopColor="#7d5637" />
                <stop offset="100%" stopColor="#563922" />
              </linearGradient>
              <linearGradient id="sleighRed" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#c42b3c" />
                <stop offset="55%" stopColor="#8d1624" />
                <stop offset="100%" stopColor="#590c15" />
              </linearGradient>
              <linearGradient id="sleighGold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#fff0be" />
                <stop offset="50%" stopColor="#f4cd72" />
                <stop offset="100%" stopColor="#b88428" />
              </linearGradient>
              <linearGradient id="sackGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c6a36e" />
                <stop offset="100%" stopColor="#7d5d33" />
              </linearGradient>
              <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fff8d6" />
                <stop offset="45%" stopColor="rgba(244, 205, 114, 0.55)" />
                <stop offset="100%" stopColor="rgba(244, 205, 114, 0)" />
              </radialGradient>
            </defs>

            {/* Back Reins (connecting far reindeer pair) */}
            <path
              d="M446 92 Q350 112 248 92 Q150 74 52 80"
              stroke="rgba(244, 205, 114, 0.42)"
              strokeWidth="1.6"
              fill="none"
            />

            {/* Background Reindeer Pair (depth layer) */}
            <Reindeer x={36} y={56} scale={0.92} opacity={0.78} delay="0.35s" />
            <Reindeer x={156} y={66} scale={0.92} opacity={0.78} delay="0.7s" />

            {/* Foreground Reindeer Pair (Rudolph leading!) */}
            <Reindeer x={20} y={84} scale={1.06} opacity={1} delay="0s" isLeader />
            <Reindeer x={150} y={92} scale={1.04} opacity={1} delay="0.22s" />

            {/* Primary Golden Reins from Leader & Wheel Reindeer to Santa */}
            <path
              d="M454 96 Q360 118 265 104 Q160 88 32 90"
              stroke="url(#sleighGold)"
              strokeWidth="2.1"
              fill="none"
              opacity="0.92"
            />
            <path
              d="M454 100 Q340 132 178 106"
              stroke="url(#sleighGold)"
              strokeWidth="1.7"
              fill="none"
              opacity="0.76"
            />

            {/* Sleigh Group */}
            <g className="sleigh-group">
              {/* Soft Aura under Sleigh */}
              <ellipse
                cx="518"
                cy="142"
                rx="110"
                ry="16"
                fill="rgba(244, 205, 114, 0.16)"
              />

              {/* Overflowing Gift Sack */}
              <path
                d="M530 100 C534 72, 558 58, 578 68 C596 76, 602 98, 594 114 L528 114 Z"
                fill="url(#sackGrad)"
              />
              {/* Gifts peeking out of sack */}
              <rect x="546" y="58" width="16" height="16" rx="2" transform="rotate(-12 546 58)" fill="#a82436" />
              <rect x="552" y="58" width="3" height="16" transform="rotate(-12 552 58)" fill="#f4cd72" />
              <rect x="564" y="56" width="14" height="14" rx="2" transform="rotate(14 564 56)" fill="#1d5f49" />
              <rect x="569" y="56" width="3" height="14" transform="rotate(14 569 56)" fill="#f4cd72" />

              {/* Santa Claus */}
              <g transform="translate(474, 48)">
                {/* Flowing Scarf */}
                <path
                  d="M28 24 C42 20, 56 26, 66 20 C62 28, 48 33, 32 31 Z"
                  fill="#d93848"
                  className="santa-scarf"
                />
                {/* Fur-trimmed Hat */}
                <path
                  d="M12 8 C14 -6, 30 -10, 42 -2 C34 0, 26 2, 24 9 Z"
                  fill="#b52031"
                />
                <circle cx="44" cy="0" r="4.4" fill="#faf4e6" />
                <rect x="10" y="6" width="17" height="5.5" rx="2.8" fill="#faf4e6" />

                {/* Face */}
                <circle cx="17" cy="17" r="7.5" fill="#f3c6a5" />
                {/* Rosy Cheek & Eye */}
                <circle cx="13.5" cy="16" r="1.1" fill="#2c1d13" />
                <circle cx="12" cy="19" r="1.8" fill="rgba(220, 88, 92, 0.55)" />

                {/* Full White Beard */}
                <path
                  d="M9 19 C7 29, 13 36, 20 33 C25 31, 27 24, 24 19 Z"
                  fill="#faf5ea"
                />

                {/* Velvet Coat Torso */}
                <path
                  d="M12 28 C8 36, 6 48, 8 56 L36 56 C38 45, 34 33, 27 27 Z"
                  fill="#b52031"
                />
                {/* Belt & Gold Buckle */}
                <rect x="9" y="44" width="26" height="5" rx="1" fill="#211612" />
                <rect x="15" y="43.2" width="7" height="6.6" rx="1" stroke="#f4cd72" strokeWidth="1.6" fill="none" />

                {/* Arm holding reins */}
                <path
                  d="M18 33 Q6 38 -2 46"
                  stroke="#b52031"
                  strokeWidth="8"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="-4" cy="46.5" r="4.2" fill="#211612" />

                {/* Waving back arm */}
                <path
                  d="M27 32 Q36 22 38 14"
                  stroke="#b52031"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  fill="none"
                  className="santa-wave"
                />
                <circle cx="38.5" cy="12" r="3.6" fill="#faf4e6" />
              </g>

              {/* Sleigh Main Body */}
              <path
                d="M420 96 C432 122, 444 134, 474 136 L584 136 C608 136, 622 114, 620 82 C614 88, 600 94, 586 98 C556 106, 514 114, 474 110 C450 107, 434 100, 420 96 Z"
                fill="url(#sleighRed)"
                stroke="url(#sleighGold)"
                strokeWidth="3"
              />
              {/* Decorative Gold Trim Scroll */}
              <path
                d="M446 118 Q505 130 578 118 Q600 112 608 98"
                stroke="url(#sleighGold)"
                strokeWidth="2.4"
                fill="none"
                opacity="0.88"
              />
              {/* Sleigh Bow Lantern */}
              <circle cx="422" cy="96" r="24" fill="url(#lanternGlow)" className="sleigh-lantern-glow" />
              <rect x="417" y="92" width="10" height="12" rx="2" fill="#ffe9a6" stroke="#b88428" strokeWidth="1.5" />

              {/* Golden Curved Runners & Struts */}
              <path
                d="M448 134 L452 152 M566 134 L562 152 M506 136 L506 152"
                stroke="url(#sleighGold)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M404 134 C394 148, 410 156, 436 156 L598 156 C618 156, 628 148, 626 140"
                stroke="url(#sleighGold)"
                strokeWidth="4.6"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Layered Distant Snowy Horizon for Depth */}
      <div className="santa-horizon" aria-hidden="true">
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="santa-hills-far">
          <path
            d="M0,240 L0,150 Q220,78 460,145 T980,122 Q1220,88 1440,140 L1440,240 Z"
            fill="#0b1d30"
          />
        </svg>
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="santa-trees-near">
          <path
            d="M0,200 L0,145 L32,96 L64,142 L108,82 L152,146 L196,104 L240,150 L292,88 L342,146 L402,110 L460,152 L530,96 L590,148 L670,114 L742,152 L818,90 L884,146 L962,102 L1026,150 L1100,86 L1164,146 L1236,96 L1296,144 L1366,88 L1440,142 L1440,200 Z"
            fill="#040b18"
          />
          <path
            d="M0,185 Q420,162 840,182 T1440,174 L1440,200 L0,200 Z"
            fill="rgba(220, 236, 255, 0.08)"
          />
        </svg>
      </div>
    </section>
  );
}
