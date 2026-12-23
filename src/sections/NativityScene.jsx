import { useInView } from '../utils/parallax';
import { StarrySky } from '../components/SceneryLayers';
import './NativityScene.css';

export default function NativityScene() {
  const [sectionRef, isVisible] = useInView({ threshold: 0.14 });

  return (
    <section
      id="nativity"
      ref={sectionRef}
      className="nativity-section"
      data-parallax-section
      aria-label="Traditional Christmas Nativity Scene"
    >
      <StarrySky className="nativity-stars" />

      {/* Narrative Header */}
      <div className="nativity-header">
        <p className={`nativity-eyebrow reveal ${isVisible ? 'is-visible' : ''}`}>
          The True Heart of Christmas
        </p>
        <h2
          className={`nativity-title gold-shimmer reveal reveal-delay-1 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          Silent Night in Bethlehem
        </h2>
        <p
          className={`nativity-subtitle reveal reveal-delay-2 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          Beneath the quiet glow of the guiding star, hope, peace, and love were born
          in a humble stable.
        </p>
      </div>

      {/* Peaceful Nativity Crib Illustration */}
      <div className={`nativity-stage reveal reveal-delay-2 ${isVisible ? 'is-visible' : ''}`}>
        <div className="nativity-ambient-halo" aria-hidden="true" />

        <svg
          viewBox="0 0 920 500"
          className="nativity-svg"
          role="img"
          aria-label="Traditional Christmas Nativity scene showing Baby Jesus in the manger with Mary, Joseph, two shepherds, stable animals, warm lanterns, and the Star of Bethlehem above"
        >
          <defs>
            <radialGradient id="mangerLight" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff7d4" stopOpacity="0.92" />
              <stop offset="32%" stopColor="#f4cd72" stopOpacity="0.45" />
              <stop offset="68%" stopColor="#d99438" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#d99438" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="stableLanternGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff6cc" stopOpacity="0.88" />
              <stop offset="45%" stopColor="#f2b955" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#f2b955" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="starBeamDown" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="rgba(255, 244, 206, 0.55)" />
              <stop offset="55%" stopColor="rgba(244, 205, 114, 0.16)" />
              <stop offset="100%" stopColor="rgba(244, 205, 114, 0)" />
            </linearGradient>
            <linearGradient id="roofGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4f3520" />
              <stop offset="100%" stopColor="#2a1b10" />
            </linearGradient>
            <linearGradient id="timberGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3c2616" />
              <stop offset="50%" stopColor="#523520" />
              <stop offset="100%" stopColor="#29190e" />
            </linearGradient>
            <linearGradient id="maryCloak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2c5084" />
              <stop offset="100%" stopColor="#162d4e" />
            </linearGradient>
            <linearGradient id="josephCloak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6f4d32" />
              <stop offset="100%" stopColor="#3f2918" />
            </linearGradient>
            <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2b2016" />
              <stop offset="100%" stopColor="#0f0e10" />
            </linearGradient>
          </defs>

          {/* Star of Bethlehem shining directly over the stable */}
          <g className="nativity-star">
            <polygon
              points="450,48 470,48 640,420 280,420"
              fill="url(#starBeamDown)"
              className="nativity-beam"
            />
            <circle cx="460" cy="48" r="56" fill="url(#mangerLight)" opacity="0.72" />
            <path d="M460 6 L464 44 L506 48 L464 52 L460 98 L456 52 L414 48 L456 44 Z" fill="#fff8de" />
            <circle cx="460" cy="48" r="8" fill="#ffffff" />
          </g>

          {/* Distant soft rolling hills behind the stable */}
          <path
            d="M0 442 Q210 382 460 412 T920 398 L920 500 L0 500 Z"
            fill="#121c28"
          />

          {/* Earthen Floor & Scattered Golden Hay */}
          <path
            d="M0 434 Q260 418 460 426 Q680 432 920 420 L920 500 L0 500 Z"
            fill="url(#groundGrad)"
          />
          <ellipse cx="460" cy="436" rx="220" ry="26" fill="rgba(218, 172, 74, 0.16)" />

          {/* Traditional Wooden Stable Structure */}
          <g className="stable-structure">
            {/* Soft back shadow opening */}
            <rect x="188" y="218" width="530" height="218" fill="rgba(16, 12, 10, 0.55)" />

            {/* Horizontal back crossbeams */}
            <rect x="176" y="232" width="554" height="14" rx="2" fill="url(#timberGrad)" />
            <rect x="176" y="318" width="136" height="10" rx="2" fill="url(#timberGrad)" />
            <rect x="608" y="318" width="122" height="10" rx="2" fill="url(#timberGrad)" />

            {/* Vertical timber posts */}
            <rect x="182" y="212" width="22" height="224" rx="3" fill="url(#timberGrad)" />
            <rect x="702" y="212" width="22" height="224" rx="3" fill="url(#timberGrad)" />
            <rect x="312" y="218" width="14" height="214" rx="2" fill="#2c1b10" opacity="0.72" />
            <rect x="598" y="218" width="14" height="214" rx="2" fill="#2c1b10" opacity="0.72" />

            {/* Diagonal support braces */}
            <path d="M202 280 L256 236" stroke="#452b18" strokeWidth="11" strokeLinecap="round" />
            <path d="M704 280 L650 236" stroke="#452b18" strokeWidth="11" strokeLinecap="round" />

            {/* Sloped Thatched Roof */}
            <path
              d="M138 226 L460 118 L782 226 L766 244 L460 144 L154 244 Z"
              fill="url(#roofGrad)"
              stroke="#6b4a2b"
              strokeWidth="2"
            />
            {/* Roof golden starlight rim */}
            <path
              d="M140 225 L460 118 L780 225"
              stroke="rgba(244, 205, 114, 0.55)"
              strokeWidth="3"
              fill="none"
            />
            {/* Hanging hay/thatch tufts along eaves */}
            <path
              d="M168 240 L172 252 M214 226 L216 238 M698 226 L696 238 M748 240 L744 252 M420 154 L418 168 M498 154 L500 168"
              stroke="#8f6d3f"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>

          {/* Hanging Warm Brass Lanterns inside the Stable */}
          <g className="stable-lantern" transform="translate(256, 250)">
            <line x1="0" y1="-16" x2="0" y2="8" stroke="#8a6c3e" strokeWidth="2" />
            <circle cx="0" cy="20" r="46" fill="url(#stableLanternGlow)" className="lantern-flicker" />
            <rect x="-8" y="10" width="16" height="20" rx="3" fill="#ffeaa0" stroke="#7d5924" strokeWidth="2" />
            <path d="M-11 10 L11 10 L6 4 L-6 4 Z" fill="#593d18" />
          </g>
          <g className="stable-lantern" transform="translate(658, 250)">
            <line x1="0" y1="-16" x2="0" y2="8" stroke="#8a6c3e" strokeWidth="2" />
            <circle cx="0" cy="20" r="46" fill="url(#stableLanternGlow)" className="lantern-flicker" style={{ animationDelay: '0.8s' }} />
            <rect x="-8" y="10" width="16" height="20" rx="3" fill="#ffeaa0" stroke="#7d5924" strokeWidth="2" />
            <path d="M-11 10 L11 10 L6 4 L-6 4 Z" fill="#593d18" />
          </g>

          {/* Warm Glowing Core Aura from Baby Jesus in the Manger */}
          <circle cx="468" cy="392" r="142" fill="url(#mangerLight)" className="manger-radiance" />

          {/* Animals (Left side: Donkey & Resting Ox — cleanly separated from Joseph's staff) */}
          {/* Humble Donkey standing softly behind the ox */}
          <g transform="translate(198, 324)" opacity="0.92">
            <path
              d="M22 44 C30 28, 62 28, 76 40 C84 48, 82 68, 72 74 L26 74 C16 68, 16 54, 22 44 Z"
              fill="#4d494b"
            />
            <path d="M68 42 C76 28, 86 22, 92 18 L96 28 C92 38, 84 46, 76 50 Z" fill="#4d494b" />
            <ellipse cx="98" cy="22" rx="11" ry="6.5" transform="rotate(14 98 22)" fill="#5c5658" />
            <path d="M88 18 L84 -2 L92 14 Z" fill="#4d494b" />
            <path d="M93 17 L96 -3 L99 16 Z" fill="#5c5658" />
            <path d="M30 70 L28 104 M42 70 L42 104 M64 70 L66 104 M74 70 L76 104" stroke="#3c383a" strokeWidth="6.5" strokeLinecap="round" />
          </g>

          {/* Peaceful Resting Ox */}
          <g transform="translate(182, 378)">
            <ellipse cx="62" cy="36" rx="46" ry="26" fill="#5b3b28" />
            <path d="M96 26 C106 14, 120 14, 126 26 C128 36, 122 44, 110 42 Z" fill="#6b4630" />
            <path d="M104 16 Q98 6 104 2 M118 16 Q124 6 118 2" stroke="#dccab0" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <path d="M100 54 L30 56" stroke="#3c2518" strokeWidth="6" strokeLinecap="round" />
          </g>

          {/* Joseph standing gently on the left holding staff */}
          <g transform="translate(344, 260)">
            <circle cx="32" cy="30" r="24" fill="none" stroke="rgba(244, 205, 114, 0.35)" strokeWidth="1.6" />
            <path
              d="M18 52 C4 78, -2 126, 2 174 L64 174 C68 124, 58 76, 44 52 Z"
              fill="url(#josephCloak)"
            />
            <path d="M24 54 L40 54 L46 174 L18 174 Z" fill="#b89d79" opacity="0.72" />
            <circle cx="32" cy="32" r="14" fill="#d9ad8c" />
            <path d="M20 34 C19 48, 30 52, 42 46 C44 42, 44 37, 42 34 Z" fill="#4b3526" />
            <path d="M18 28 C18 12, 46 12, 48 30 L52 46 L42 40 L42 26 C34 22, 26 22, 18 28 Z" fill="#d7c6ab" />
            <path d="M-4 18 L-10 174" stroke="#5d3f26" strokeWidth="5.2" strokeLinecap="round" />
            <path d="M18 76 L-4 82" stroke="#5c3e26" strokeWidth="9" strokeLinecap="round" />
          </g>

          {/* Mary kneeling tenderly beside the manger */}
          <g transform="translate(394, 314)">
            <circle cx="28" cy="24" r="22" fill="none" stroke="rgba(255, 240, 190, 0.48)" strokeWidth="1.8" />
            <path
              d="M18 40 C2 64, -8 98, -2 126 L58 126 C58 92, 46 60, 36 40 Z"
              fill="url(#maryCloak)"
            />
            <circle cx="30" cy="26" r="12" fill="#e5bf9f" />
            <path d="M16 28 C16 10, 42 10, 44 26 L38 40 C30 22, 22 22, 16 28 Z" fill="#2c5084" />
            <path d="M22 22 Q30 16 38 22" stroke="#f2e4cc" strokeWidth="2.4" fill="none" opacity="0.7" />
            <path d="M40 62 L52 56" stroke="#e5bf9f" strokeWidth="5.5" strokeLinecap="round" />
          </g>

          {/* CENTERPIECE: Baby Jesus in the Wooden Manger */}
          <g transform="translate(432, 378)">
            <path d="M14 28 L58 64 M66 28 L22 64" stroke="#4f331d" strokeWidth="8.5" strokeLinecap="round" />
            <path
              d="M4 22 L76 22 L66 46 L14 46 Z"
              fill="#634025"
              stroke="#3b2514"
              strokeWidth="2"
            />
            <path
              d="M6 22 Q20 12 40 16 Q60 12 74 22 Z"
              fill="#e2bc68"
            />
            <path
              d="M12 18 L2 14 M68 18 L78 14 M22 14 L18 6 M58 14 L62 6"
              stroke="#f0d082"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="40" cy="14" r="24" fill="rgba(255, 244, 200, 0.34)" className="manger-radiance" />
            <circle cx="40" cy="14" r="16" fill="none" stroke="#fff2c4" strokeWidth="1.8" opacity="0.85" />
            <ellipse cx="44" cy="18" rx="18" ry="8.5" fill="#fffaf0" />
            <circle cx="29" cy="14" r="7.5" fill="#f3ccb0" />
            <circle cx="27" cy="14" r="0.9" fill="#5b3b28" />
          </g>

          {/* Shepherds on the Right gathered in reverence */}
          <g transform="translate(534, 294)">
            <path d="M18 44 C6 74, 2 112, 8 142 L56 142 C60 108, 52 72, 38 44 Z" fill="#4f5646" />
            <path d="M12 44 L44 44 L36 74 L20 74 Z" fill="#a8987d" opacity="0.72" />
            <circle cx="28" cy="26" r="12.5" fill="#d9ad8c" />
            <path d="M18 28 C18 39, 28 42, 36 37 C37 33, 37 30, 36 28 Z" fill="#473326" />
            <path d="M15 24 C16 10, 40 10, 41 24 Z" fill="#8b7355" />
            <path d="M62 142 L62 14 C62 2, 48 2, 48 16" stroke="#6d4c33" strokeWidth="4.6" strokeLinecap="round" fill="none" />
          </g>

          <g transform="translate(612, 266)">
            <path d="M18 48 C6 82, 2 126, 6 168 L58 168 C62 122, 54 78, 40 48 Z" fill="#5a4536" />
            <circle cx="29" cy="29" r="13" fill="#cf9f7c" />
            <path d="M16 26 C16 10, 42 10, 43 26 L46 42 L38 36 L38 24 Z" fill="#c7b59a" />
            <path d="M66 16 L68 168" stroke="#5a3b24" strokeWidth="4.5" strokeLinecap="round" />
          </g>

          {/* Gentle Sheep / Lambs resting on the Right */}
          <g transform="translate(678, 396)">
            <ellipse cx="32" cy="24" rx="26" ry="18" fill="#e5decb" />
            <ellipse cx="14" cy="20" rx="10" ry="7.5" fill="#4a403a" />
            <circle cx="11" cy="19" r="1.2" fill="#f5f0e6" />
            <ellipse cx="22" cy="36" rx="5" ry="4" fill="#3a322e" />
            <ellipse cx="44" cy="36" rx="5" ry="4" fill="#3a322e" />
          </g>
          <g transform="translate(738, 408) scale(0.8)">
            <ellipse cx="30" cy="22" rx="22" ry="15" fill="#ddd5c0" />
            <ellipse cx="12" cy="18" rx="9" ry="6.5" fill="#4a403a" />
          </g>

          {/* Small Flickering Ground Candles framing the Manger */}
          <g transform="translate(414, 424)">
            <circle cx="0" cy="-6" r="24" fill="url(#stableLanternGlow)" className="lantern-flicker" style={{ animationDelay: '0.4s' }} />
            <rect x="-4" y="0" width="8" height="16" rx="1" fill="#f4ecd8" />
            <ellipse cx="0" cy="-4" rx="2.6" ry="5" fill="#ffe282" />
          </g>
          <g transform="translate(526, 424)">
            <circle cx="0" cy="-6" r="24" fill="url(#stableLanternGlow)" className="lantern-flicker" style={{ animationDelay: '1.2s' }} />
            <rect x="-4" y="0" width="8" height="14" rx="1" fill="#f4ecd8" />
            <ellipse cx="0" cy="-4" rx="2.6" ry="5" fill="#ffe282" />
          </g>
        </svg>
      </div>

      {/* Subtle Poetic Line */}
      <p className={`nativity-verse reveal reveal-delay-3 ${isVisible ? 'is-visible' : ''}`}>
        &ldquo;For unto us a light has shone in the stillness of the night.&rdquo;
      </p>
    </section>
  );
}
