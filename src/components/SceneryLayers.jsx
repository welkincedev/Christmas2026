import { useId } from 'react';
import './SceneryLayers.css';

const STARS = [
  { x: 7, y: 12, s: 2.2, d: 0 },
  { x: 15, y: 24, s: 1.5, d: 1.2 },
  { x: 22, y: 9, s: 2.6, d: 2.4 },
  { x: 31, y: 18, s: 1.4, d: 0.7 },
  { x: 40, y: 7, s: 2.0, d: 1.8 },
  { x: 48, y: 22, s: 1.6, d: 3.1 },
  { x: 56, y: 11, s: 2.8, d: 0.4 },
  { x: 64, y: 27, s: 1.5, d: 2.1 },
  { x: 71, y: 14, s: 2.3, d: 1.4 },
  { x: 79, y: 8, s: 1.8, d: 2.8 },
  { x: 86, y: 20, s: 2.5, d: 0.9 },
  { x: 93, y: 12, s: 1.6, d: 1.7 },
  { x: 11, y: 38, s: 1.4, d: 2.2 },
  { x: 27, y: 35, s: 1.9, d: 0.3 },
  { x: 62, y: 36, s: 1.7, d: 1.9 },
  { x: 89, y: 34, s: 2.1, d: 0.6 },
];

export function StarrySky({ className = '' }) {
  return (
    <div className={`scenery-stars ${className}`} aria-hidden="true">
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="scenery-star"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.s}px`,
            height: `${star.s}px`,
            animationDelay: `${star.d}s`,
          }}
        />
      ))}
    </div>
  );
}

const LIGHT_BULBS = Array.from({ length: 18 }, (_, i) => ({
  x: (i / 17) * 100,
  y: Math.sin((i / 17) * Math.PI) * 14 + 4,
  delay: (i * 0.37) % 3.2,
  warmth: i % 3 === 0 ? 'gold' : i % 3 === 1 ? 'amber' : 'cream',
}));

export function ChristmasLightsStrand({ className = '' }) {
  return (
    <div className={`lights-strand ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 70"
        preserveAspectRatio="none"
        className="lights-wire"
      >
        <path
          d="M0,10 Q300,48 600,14 T1200,12"
          fill="none"
          stroke="rgba(244, 205, 114, 0.22)"
          strokeWidth="1.4"
        />
      </svg>
      {LIGHT_BULBS.map((bulb, i) => (
        <span
          key={i}
          className={`light-bulb light-bulb--${bulb.warmth}`}
          style={{
            left: `${bulb.x}%`,
            top: `${bulb.y}px`,
            animationDelay: `${bulb.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export function PineForestLayer({ variant = 'hero' }) {
  return (
    <div className={`forest-layers forest-layers--${variant}`} aria-hidden="true">
      {/* Distant misty ridge */}
      <svg
        className="forest-layer forest-layer--far"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={`farGrad-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#122c38" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#07161a" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path
          d="M0,240 L60,185 L110,220 L175,150 L235,215 L310,165 L370,220 L450,140 L520,210 L600,160 L680,225 L750,150 L830,215 L910,165 L985,220 L1065,145 L1145,215 L1220,160 L1295,220 L1375,155 L1440,210 L1440,320 L0,320 Z"
          fill={`url(#farGrad-${variant})`}
        />
      </svg>

      {/* Midground snow-dusted pines */}
      <svg
        className="forest-layer forest-layer--mid"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={`midGrad-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0e2a23" />
            <stop offset="100%" stopColor="#051210" />
          </linearGradient>
        </defs>
        <path
          d="M0,320 L0,255 L45,190 L90,250 L145,165 L205,250 L260,175 L315,255 L385,150 L445,245 L515,175 L575,255 L640,165 L710,250 L775,155 L845,248 L915,175 L980,252 L1050,150 L1120,245 L1190,175 L1255,250 L1325,160 L1390,245 L1440,200 L1440,320 Z"
          fill={`url(#midGrad-${variant})`}
        />
        {/* Subtle snow caps */}
        <path
          d="M45,190 L63,215 L45,208 L27,215 Z M145,165 L168,196 L145,188 L122,196 Z M385,150 L410,185 L385,176 L360,185 Z M775,155 L800,190 L775,180 L750,190 Z M1050,150 L1076,186 L1050,176 L1024,186 Z M1325,160 L1349,194 L1325,184 L1301,194 Z"
          fill="rgba(235, 244, 255, 0.22)"
        />
      </svg>

      {/* Foreground deep evergreen silhouette */}
      <svg
        className="forest-layer forest-layer--front"
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
      >
        <path
          d="M0,280 L0,210 L35,140 L75,215 L120,120 L170,225 L220,155 L265,235 L330,180 L390,245 L465,195 L535,250 L625,215 L720,255 L815,210 L900,250 L985,190 L1055,245 L1130,165 L1195,235 L1260,130 L1320,220 L1380,145 L1440,215 L1440,280 Z"
          fill="#040d0c"
        />
        {/* Gentle snow ground */}
        <path
          d="M0,260 Q360,235 720,256 T1440,248 L1440,280 L0,280 Z"
          fill="rgba(218, 232, 245, 0.08)"
        />
      </svg>
    </div>
  );
}

export function IlluminatedChristmasTree({ size = 'large', className = '' }) {
  const uid = useId();
  const bodyGradId = `treeBodyGrad-${uid}`;
  const starGradId = `starTopGrad-${uid}`;

  const ornaments = [
    { cx: 150, cy: 118, r: 4.5, color: '#f4cd72', delay: '0s' },
    { cx: 128, cy: 158, r: 5, color: '#d94858', delay: '0.5s' },
    { cx: 172, cy: 162, r: 4.5, color: '#fff1c4', delay: '1.1s' },
    { cx: 114, cy: 205, r: 5.2, color: '#f4cd72', delay: '0.8s' },
    { cx: 152, cy: 196, r: 4.5, color: '#d94858', delay: '1.5s' },
    { cx: 186, cy: 210, r: 5, color: '#fff1c4', delay: '0.3s' },
    { cx: 98, cy: 256, r: 5.5, color: '#fff1c4', delay: '1.2s' },
    { cx: 136, cy: 248, r: 5, color: '#f4cd72', delay: '0.4s' },
    { cx: 168, cy: 258, r: 5.5, color: '#d94858', delay: '1.8s' },
    { cx: 204, cy: 254, r: 5, color: '#f4cd72', delay: '0.9s' },
    { cx: 88, cy: 305, r: 5.5, color: '#d94858', delay: '0.2s' },
    { cx: 124, cy: 300, r: 5, color: '#fff1c4', delay: '1.4s' },
    { cx: 162, cy: 310, r: 5.5, color: '#f4cd72', delay: '0.7s' },
    { cx: 212, cy: 306, r: 5.2, color: '#fff1c4', delay: '1.6s' },
  ];

  return (
    <div className={`xmas-tree xmas-tree--${size} ${className}`} aria-hidden="true">
      <div className="xmas-tree__aura" />
      <svg viewBox="0 0 300 400" className="xmas-tree__svg">
        <defs>
          <linearGradient id={bodyGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b4d3e" />
            <stop offset="55%" stopColor="#0e3127" />
            <stop offset="100%" stopColor="#061b15" />
          </linearGradient>
          <radialGradient id={starGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff9df" />
            <stop offset="55%" stopColor="#f4cd72" />
            <stop offset="100%" stopColor="#c88d28" />
          </radialGradient>
        </defs>

        {/* Trunk */}
        <rect x="136" y="330" width="28" height="46" rx="4" fill="#2a1c14" />

        {/* Tree tiers */}
        <polygon points="150,48 92,135 208,135" fill={`url(#${bodyGradId})`} />
        <polygon points="150,94 74,194 226,194" fill={`url(#${bodyGradId})`} />
        <polygon points="150,145 54,258 246,258" fill={`url(#${bodyGradId})`} />
        <polygon points="150,202 36,332 264,332" fill={`url(#${bodyGradId})`} />

        {/* Warm golden garlands */}
        <path
          d="M114,118 Q150,138 186,118"
          fill="none"
          stroke="rgba(244, 205, 114, 0.55)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M94,174 Q150,202 206,174"
          fill="none"
          stroke="rgba(244, 205, 114, 0.55)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M72,238 Q150,272 228,238"
          fill="none"
          stroke="rgba(244, 205, 114, 0.55)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M52,302 Q150,340 248,302"
          fill="none"
          stroke="rgba(244, 205, 114, 0.55)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Glowing ornaments */}
        {ornaments.map((o, idx) => (
          <g key={idx}>
            <circle
              cx={o.cx}
              cy={o.cy}
              r={o.r * 2.4}
              fill={o.color}
              opacity="0.18"
              className="tree-ornament-glow"
              style={{ animationDelay: o.delay }}
            />
            <circle
              cx={o.cx}
              cy={o.cy}
              r={o.r}
              fill={o.color}
              className="tree-ornament"
              style={{ animationDelay: o.delay }}
            />
          </g>
        ))}

        {/* Topper star */}
        <circle cx="150" cy="36" r="24" fill="rgba(255, 232, 160, 0.25)" className="tree-star-halo" />
        <polygon
          points="150,16 155,29 169,29 158,37 162,50 150,42 138,50 142,37 131,29 145,29"
          fill={`url(#${starGradId})`}
        />
      </svg>
    </div>
  );
}
