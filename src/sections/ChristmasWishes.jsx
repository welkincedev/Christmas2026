import { useInView } from '../utils/parallax';
import { StarrySky } from '../components/SceneryLayers';
import './ChristmasWishes.css';

const WISHES = [
  'May your days be filled with happiness.',
  'May your heart always be surrounded by love.',
  'May peace and kindness follow you everywhere.',
  'May your dreams turn into beautiful realities.',
  'May the coming year bring new opportunities and endless blessings.',
];

/**
 * Detailed vector golden sleigh bell with subtle pendulum swing.
 */
function SleighBell({ x, y, size = 34, delay = '0s', rotate = 0 }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
      <g className="sleigh-bell-swing" style={{ animationDelay: delay }}>
        {/* Ribbon hanger loop */}
        <path
          d="M-4 -10 C-4 -16, 4 -16, 4 -10"
          stroke="#e2be76"
          strokeWidth="2"
          fill="none"
        />
        {/* Bell Dome */}
        <path
          d={`M0 ${-size * 0.28} C${-size * 0.34} ${-size * 0.24}, ${-size * 0.42} ${size * 0.12}, ${-size * 0.48} ${size * 0.36} Q0 ${size * 0.48} ${size * 0.48} ${size * 0.36} C${size * 0.42} ${size * 0.12}, ${size * 0.34} ${-size * 0.24}, 0 ${-size * 0.28} Z`}
          fill="url(#goldenBellGrad)"
          stroke="#8f6b2c"
          strokeWidth="1.2"
        />
        {/* Specular vertical highlight */}
        <path
          d={`M${-size * 0.14} ${-size * 0.14} Q${-size * 0.22} ${size * 0.08} ${-size * 0.24} ${size * 0.28}`}
          stroke="rgba(255, 250, 224, 0.7)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Clapper */}
        <circle cx="0" cy={size * 0.44} r={size * 0.11} fill="#a87928" />
        <circle cx={-size * 0.03} cy={size * 0.41} r={size * 0.04} fill="#fff4cf" />
      </g>
    </g>
  );
}

export default function ChristmasWishes() {
  const [sectionRef, isVisible] = useInView({ threshold: 0.14 });

  return (
    <section
      id="wishes"
      ref={sectionRef}
      className="wishes-section"
      data-parallax-section
      aria-label="Christmas Wishes — Golden Sleigh Bells"
    >
      <StarrySky className="wishes-stars" />

      {/* Central Luminous Full Moon with Realistic Soft Lunar Texture */}
      <div className="wishes-moon-stage" aria-hidden="true">
        <div className="wishes-moon-halo" />
        <svg viewBox="0 0 420 420" className="wishes-moon-svg">
          <defs>
            <radialGradient id="fullMoonDisc" cx="38%" cy="32%" r="64%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="48%" stopColor="#ece9df" />
              <stop offset="82%" stopColor="#c7c4ba" />
              <stop offset="100%" stopColor="#9c9ba0" />
            </radialGradient>
            <clipPath id="fullMoonClip">
              <circle cx="210" cy="210" r="176" />
            </clipPath>
          </defs>

          <circle cx="210" cy="210" r="176" fill="url(#fullMoonDisc)" />

          {/* Subtle Lunar Mare & Crater Shading */}
          <g clipPath="url(#fullMoonClip)" opacity="0.24" fill="#6f737d">
            <ellipse cx="152" cy="148" rx="52" ry="38" transform="rotate(-18 152 148)" />
            <ellipse cx="256" cy="176" rx="46" ry="34" transform="rotate(14 256 176)" />
            <ellipse cx="198" cy="256" rx="64" ry="42" transform="rotate(-8 198 256)" />
            <ellipse cx="288" cy="264" rx="28" ry="22" />
            <circle cx="132" cy="224" r="18" />
            <circle cx="222" cy="112" r="16" />
          </g>

          {/* Soft silver rim light */}
          <circle
            cx="210"
            cy="210"
            r="175"
            fill="none"
            stroke="rgba(255, 255, 255, 0.35)"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Golden Sleigh Bells Arc traveling across the upper sky */}
      <div className="wishes-bells-arc" aria-hidden="true">
        <svg viewBox="0 0 960 150" className="wishes-bells-svg">
          <defs>
            <linearGradient id="goldenBellGrad" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#fff4cf" />
              <stop offset="46%" stopColor="#e2be76" />
              <stop offset="100%" stopColor="#a07224" />
            </linearGradient>
            <linearGradient id="bellRibbonGrad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="rgba(226, 190, 118, 0)" />
              <stop offset="20%" stopColor="rgba(226, 190, 118, 0.72)" />
              <stop offset="50%" stopColor="rgba(255, 240, 192, 0.9)" />
              <stop offset="80%" stopColor="rgba(226, 190, 118, 0.72)" />
              <stop offset="100%" stopColor="rgba(226, 190, 118, 0)" />
            </linearGradient>
          </defs>

          {/* Sweeping golden ribbon cord */}
          <path
            d="M40 86 Q280 18 480 62 T920 52"
            stroke="url(#bellRibbonGrad)"
            strokeWidth="2.4"
            fill="none"
          />

          {/* Three graceful swinging golden sleigh bells */}
          <SleighBell x={230} y={66} size={36} delay="0s" rotate={-8} />
          <SleighBell x={480} y={76} size={42} delay="0.65s" rotate={2} />
          <SleighBell x={730} y={64} size={36} delay="1.3s" rotate={9} />

          {/* Delicate golden sleigh silhouette accent gliding on right rim */}
          <g transform="translate(812, 34) scale(0.7)" opacity="0.72">
            <path
              d="M0 24 C10 40, 26 44, 52 44 L98 44 C112 44, 120 30, 116 12 C104 24, 72 30, 42 26 Z"
              fill="#e2be76"
            />
            <path d="M-4 50 L114 50" stroke="#fff2c6" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {/* Wishes displayed clearly IN FRONT of the Moon with soft midnight scrim for crisp legibility */}
      <div className="wishes-content">
        <div className="wishes-scrim" aria-hidden="true" />
        <h2 className={`wishes-heading reveal ${isVisible ? 'is-visible' : ''}`}>
          Warmest Wishes For You
        </h2>

        <ul className="wishes-list">
          {WISHES.map((wish, idx) => (
            <li
              key={idx}
              className={`wishes-item reveal reveal-delay-${Math.min(idx + 1, 5)} ${
                isVisible ? 'is-visible' : ''
              }`}
            >
              <span className="wishes-item__rule" aria-hidden="true" />
              <span className="wishes-item__text">{wish}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
