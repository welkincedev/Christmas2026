import { useInView } from '../utils/parallax';
import { StarrySky } from '../components/SceneryLayers';
import './StarAndWiseMen.css';

const BETHLEHEM_WINDOWS = [
  { x: 162, y: 150 }, { x: 184, y: 156 }, { x: 212, y: 144 },
  { x: 244, y: 150 }, { x: 274, y: 140 }, { x: 302, y: 148 },
  { x: 332, y: 152 }, { x: 360, y: 158 }, { x: 392, y: 154 },
];

/**
 * Illustrated Wise Man riding a dromedary camel, facing left toward Bethlehem.
 * Symbolic gifts:
 *   - 'gold': gleaming golden treasure chest
 *   - 'frankincense': ornate golden censer with gentle rising incense wisp
 *   - 'myrrh': regal golden-trimmed alabaster vessel
 */
function WiseManOnCamel({
  x,
  robeColor,
  robeTrim,
  cloakAccent,
  camelCoatId,
  skinTone,
  beardColor,
  crownStyle,
  gift,
  delay = '0s',
}) {
  return (
    /* Outer <g> holds SVG positioning so CSS transform animations never override translate(x, 0) */
    <g transform={`translate(${x}, 0)`}>
      <g className="camel-rider-unit" style={{ animationDelay: delay }}>
        {/* Far camel legs */}
        <path
          d="M52 104 L48 134 L42 158 M104 104 L112 134 L120 158"
          stroke="#49321f"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          className="camel-legs-back"
          style={{ animationDelay: delay }}
        />

        {/* Camel tail */}
        <path
          d="M122 86 Q131 98 128 112"
          stroke="#5c4028"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Camel Body & Hump */}
        <path
          d="M38 92 C42 74, 62 66, 76 58 C90 50, 102 62, 114 74 C124 84, 126 98, 116 106 C100 112, 58 112, 44 104 C36 100, 35 96, 38 92 Z"
          fill={`url(#${camelCoatId})`}
        />

        {/* Graceful Curved Camel Neck & Head facing left */}
        <path
          d="M44 92 C32 90, 22 76, 18 56 C16 44, 14 38, 12 36 L22 36 C27 46, 32 62, 40 72 C46 78, 52 80, 56 86 Z"
          fill={`url(#${camelCoatId})`}
        />
        <path
          d="M21 36 C16 32, 6 33, 1 38 C-3 41, -3 46, 2 47 C8 48, 16 45, 22 41 Z"
          fill={`url(#${camelCoatId})`}
        />
        <ellipse cx="19" cy="33" rx="3" ry="2" transform="rotate(20 19 33)" fill="#6a4930" />
        <circle cx="10" cy="38" r="1.3" fill="#180e08" />

        {/* Near camel legs */}
        <path
          d="M58 104 L56 135 L54 160 M96 104 L98 135 L100 160"
          stroke="#7a5638"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          className="camel-legs-front"
          style={{ animationDelay: delay }}
        />
        <path
          d="M50 160 L58 160 M96 160 L104 160"
          stroke="#362417"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Ornate Royal Saddlecloth & Gold Tassels */}
        <path
          d="M54 76 C68 62, 92 58, 110 72 L108 102 Q82 108 56 100 Z"
          fill={robeColor}
          stroke={robeTrim}
          strokeWidth="2"
        />
        <path
          d="M58 96 Q82 103 106 96"
          stroke={robeTrim}
          strokeWidth="2"
          strokeDasharray="3.5 3.5"
          fill="none"
        />

        {/* Rein / Bridle */}
        <path
          d="M4 44 Q18 66 56 62"
          stroke="rgba(244, 205, 114, 0.78)"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Distinct Royal King / Wise Man Figure */}
        <g transform="translate(64, 6)">
          {/* Flowing back cape */}
          <path
            d="M24 26 C38 34, 46 50, 48 68 L32 70 Z"
            fill={cloakAccent}
            opacity="0.9"
          />
          {/* Main Royal Robe */}
          <path
            d="M12 24 C2 38, -2 56, 2 74 L39 76 C41 56, 36 36, 26 24 Z"
            fill={robeColor}
          />
          {/* Ornate Gold Trim Sash */}
          <path
            d="M16 26 L10 74 M23 26 L27 75"
            stroke={robeTrim}
            strokeWidth="2.4"
            opacity="0.92"
          />

          {/* King's Head & Distinct Beard */}
          <circle cx="17" cy="17" r="7.2" fill={skinTone} />
          {crownStyle === 'arched' ? (
            /* Elder King with flowing silver-white beard */
            <path
              d="M10 18 C9 28, 15 34, 20 30 C23 27, 23 22, 21 18 Z"
              fill={beardColor}
            />
          ) : (
            <path
              d="M11 19 C11 26, 17 28, 21 25 C22 22, 22 20, 20 19 Z"
              fill={beardColor}
            />
          )}

          {/* Distinct Royal Crown / Headwear */}
          {crownStyle === 'arched' && (
            <path
              d="M9 12 L10 2 L14.5 7 L18 0 L21.5 7 L26 2 L25 12 Z"
              fill="#f4cd72"
              stroke="#a87620"
              strokeWidth="0.9"
            />
          )}
          {crownStyle === 'turban' && (
            <g>
              <ellipse cx="18" cy="10" rx="10" ry="6" fill="#f3dfc1" stroke={robeTrim} strokeWidth="1.2" />
              <path d="M12 8 Q18 3 24 8" stroke={robeColor} strokeWidth="1.8" fill="none" />
              <circle cx="11" cy="8.5" r="2.8" fill="#ffe9a6" />
              <path d="M11 6 L8 0" stroke="#fff4d0" strokeWidth="1.6" strokeLinecap="round" />
            </g>
          )}
          {crownStyle === 'tall' && (
            <path
              d="M10 12 L9 -1 L14 4 L17.5 -2 L21 4 L26 -1 L25 12 Z"
              fill="#ffd97d"
              stroke="#9a6b1d"
              strokeWidth="0.9"
            />
          )}

          {/* Arm holding symbolic gift clearly in front */}
          <path
            d="M12 34 Q-4 38 -15 32"
            stroke={robeColor}
            strokeWidth="6.8"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="-15.5" cy="32" r="3" fill={skinTone} />

          {/* Gift 1: Gold Treasure Chest */}
          {gift === 'gold' && (
            <g transform="translate(-31, 18)">
              <circle cx="10" cy="11" r="16" fill="rgba(244, 205, 114, 0.4)" />
              <rect
                x="0"
                y="6"
                width="20"
                height="13"
                rx="2.5"
                fill="#d9a441"
                stroke="#fff4cf"
                strokeWidth="1.5"
              />
              <path d="M0 11 L20 11" stroke="#fff4cf" strokeWidth="1.6" />
              <circle cx="10" cy="11" r="2.2" fill="#fff9e2" />
            </g>
          )}

          {/* Gift 2: Frankincense Golden Censer with Rising Wisps */}
          {gift === 'frankincense' && (
            <g transform="translate(-29, 14)">
              <circle cx="10" cy="15" r="16" fill="rgba(255, 226, 152, 0.34)" />
              <path d="M10 1 L10 11" stroke="#f4cd72" strokeWidth="1.5" />
              <path d="M3 13 L17 13 L13 23 L7 23 Z" fill="#f4cd72" stroke="#a67520" strokeWidth="1.2" />
              <path d="M5 13 Q10 6 15 13 Z" fill="#fff0be" />
              <path
                d="M10 5 Q6 -1 11 -6 Q14 -11 9 -16"
                stroke="rgba(255, 246, 220, 0.72)"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
                className="incense-wisp"
              />
            </g>
          )}

          {/* Gift 3: Myrrh Alabaster Vessel / Amphora */}
          {gift === 'myrrh' && (
            <g transform="translate(-29, 14)">
              <circle cx="10" cy="15" r="16" fill="rgba(218, 186, 255, 0.28)" />
              <path
                d="M6.5 6 L13.5 6 L12 11 C16 13, 17 20, 13.5 24 L6.5 24 C3 20, 4 13, 8 11 Z"
                fill="#f5ead4"
                stroke="#e0aa45"
                strokeWidth="1.6"
              />
              <rect x="5" y="3.5" width="10" height="3" rx="1.2" fill="#f4cd72" />
            </g>
          )}
        </g>
      </g>
    </g>
  );
}

/**
 * Unified cinematic scene combining the Star of Bethlehem, distant illuminated
 * Bethlehem hills, and the Three Wise Men traveling on camels in one cohesive frame.
 */
export default function StarAndWiseMen() {
  const [sectionRef, isVisible] = useInView({ threshold: 0.12 });

  return (
    <section
      id="star-journey"
      ref={sectionRef}
      className="journey-section"
      data-parallax-section
      aria-label="The Star of Bethlehem and the Three Wise Men"
    >
      <StarrySky className="journey-stars" />

      {/* Sweeping Golden Rays illuminating the desert & Bethlehem */}
      <div className="journey-star-beams" aria-hidden="true" />
      <div className="journey-star-wash" aria-hidden="true" />

      {/* Top Sky Composition: Star of Bethlehem (left) + Narrative Text (right/balanced) */}
      <div className="journey-sky-row">
        <div className="journey-star-stage" aria-hidden="true">
          <div className="journey-star-corona" />
          <div className="journey-star-rays">
            <svg viewBox="0 0 360 360" className="journey-star-svg">
              <defs>
                <radialGradient id="journeyStarCore" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="28%" stopColor="#fff3c6" />
                  <stop offset="65%" stopColor="rgba(244, 205, 114, 0.45)" />
                  <stop offset="100%" stopColor="rgba(244, 205, 114, 0)" />
                </radialGradient>
                <linearGradient id="journeyRayV" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="rgba(255, 244, 206, 0)" />
                  <stop offset="48%" stopColor="rgba(255, 244, 206, 0.94)" />
                  <stop offset="100%" stopColor="rgba(244, 205, 114, 0)" />
                </linearGradient>
                <linearGradient id="journeyRayH" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="rgba(255, 244, 206, 0)" />
                  <stop offset="50%" stopColor="rgba(255, 244, 206, 0.92)" />
                  <stop offset="100%" stopColor="rgba(244, 205, 114, 0)" />
                </linearGradient>
              </defs>

              {/* Soft rotating diagonal rays */}
              <g className="star-diagonal-rays" opacity="0.56">
                <path
                  d="M180 62 L185 180 L180 298 L175 180 Z"
                  transform="rotate(45 180 180)"
                  fill="url(#journeyRayV)"
                />
                <path
                  d="M180 62 L185 180 L180 298 L175 180 Z"
                  transform="rotate(-45 180 180)"
                  fill="url(#journeyRayV)"
                />
              </g>

              {/* Prominent Bethlehem Cross Rays */}
              <path d="M180 16 L186 180 L180 352 L174 180 Z" fill="url(#journeyRayV)" />
              <path d="M26 180 L180 174 L334 180 L180 186 Z" fill="url(#journeyRayH)" />

              {/* Inner crisp 8-point core */}
              <polygon
                points="180,130 188,172 230,180 188,188 180,230 172,188 130,180 172,172"
                fill="#fff9e2"
              />
              <polygon
                points="180,150 185,175 210,180 185,185 180,210 175,185 150,180 175,175"
                fill="#ffffff"
              />
              <circle cx="180" cy="180" r="62" fill="url(#journeyStarCore)" />
            </svg>
          </div>
        </div>

        <div className="journey-copy">
          <p className={`journey-eyebrow reveal ${isVisible ? 'is-visible' : ''}`}>
            Following the Guiding Light
          </p>
          <h2
            className={`journey-title gold-shimmer reveal reveal-delay-1 ${
              isVisible ? 'is-visible' : ''
            }`}
          >
            The Star of Bethlehem &amp; the Three Wise Men
          </h2>
          <p
            className={`journey-subtitle reveal reveal-delay-2 ${
              isVisible ? 'is-visible' : ''
            }`}
          >
            Illuminating the quiet desert night, a radiant star leads three kings across
            golden dunes toward Bethlehem with gifts of gold, frankincense, and myrrh.
          </p>
        </div>
      </div>

      {/* Unified Parallax Desert, Bethlehem Silhouette & Caravan */}
      <div className="journey-desert-stage" aria-hidden="true">
        {/* Layer 1: Distant Judean Mountain Ridge */}
        <svg
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          className="journey-layer journey-mountains"
        >
          <path
            d="M0,260 L0,164 L145,102 L300,152 L470,86 L635,142 L820,98 L995,154 L1190,88 L1350,142 L1440,122 L1440,260 Z"
            fill="#142238"
          />
        </svg>

        {/* Layer 2: Bethlehem Silhouette glowing under the Star on the Left + Soft Dunes */}
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="journey-layer journey-bethlehem"
        >
          <defs>
            <linearGradient id="combinedDuneMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#26243a" />
              <stop offset="100%" stopColor="#121422" />
            </linearGradient>
            <radialGradient id="combinedTownGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(244, 205, 114, 0.3)" />
              <stop offset="100%" stopColor="rgba(244, 205, 114, 0)" />
            </radialGradient>
          </defs>

          {/* Soft golden wash around Bethlehem */}
          <ellipse cx="280" cy="144" rx="220" ry="64" fill="url(#combinedTownGlow)" />

          {/* Sweeping Midground Dunes */}
          <path
            d="M0,240 L0,146 Q270,118 540,148 T1120,122 Q1300,112 1440,138 L1440,240 Z"
            fill="url(#combinedDuneMid)"
          />

          {/* Distant Bethlehem Domes & Dwellings on Left Horizon */}
          <g fill="#0c1424">
            <rect x="150" y="136" width="42" height="32" rx="2" />
            <path d="M156 136 A15 12 0 0 1 186 136 Z" />
            <rect x="196" y="128" width="38" height="40" rx="2" />
            <rect x="236" y="132" width="44" height="36" rx="2" />
            <path d="M242 132 A16 14 0 0 1 274 132 Z" />
            <rect x="282" y="124" width="46" height="44" rx="2" />
            <path d="M290 124 A15 14 0 0 1 320 124 Z" />
            <rect x="330" y="134" width="42" height="34" rx="2" />
            <rect x="374" y="138" width="48" height="30" rx="2" />
          </g>

          {/* Warm glowing village windows */}
          {BETHLEHEM_WINDOWS.map((w, i) => (
            <rect
              key={i}
              x={w.x}
              y={w.y}
              width="5"
              height="6.5"
              rx="1.2"
              fill="#f8d885"
              className="bethlehem-window"
              style={{ animationDelay: `${(i * 0.31) % 3}s` }}
            />
          ))}
        </svg>

        {/* Layer 3: Exactly Three Wise Men on Three Camels traveling right → left toward Bethlehem */}
        <div className="journey-caravan-track">
          <svg
            viewBox="0 0 650 180"
            className="journey-caravan-svg"
            role="img"
            aria-label="Three Wise Men riding three separate camels carrying gold, frankincense, and myrrh towards Bethlehem"
          >
            <defs>
              <linearGradient id="camelCoatGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#b88b5f" />
                <stop offset="55%" stopColor="#855d3b" />
                <stop offset="100%" stopColor="#563922" />
              </linearGradient>
              <linearGradient id="camelCoatSand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c79e72" />
                <stop offset="55%" stopColor="#946c47" />
                <stop offset="100%" stopColor="#604229" />
              </linearGradient>
              <linearGradient id="camelCoatDark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#936b4a" />
                <stop offset="55%" stopColor="#66462e" />
                <stop offset="100%" stopColor="#3d291a" />
              </linearGradient>
            </defs>

            {/* King 1 (Melchior) — Emerald & Gold, Arched Crown, Gold Chest */}
            <WiseManOnCamel
              x={22}
              robeColor="#135443"
              robeTrim="#f4cd72"
              cloakAccent="#0b3328"
              camelCoatId="camelCoatGold"
              skinTone="#dfb491"
              beardColor="#e9e2d2"
              crownStyle="arched"
              gift="gold"
              delay="0s"
            />
            {/* King 2 (Caspar) — Crimson & Ivory, Jeweled Turban, Frankincense Censer */}
            <WiseManOnCamel
              x={244}
              robeColor="#8e1d2e"
              robeTrim="#f7d682"
              cloakAccent="#56101b"
              camelCoatId="camelCoatSand"
              skinTone="#cfa079"
              beardColor="#362418"
              crownStyle="turban"
              gift="frankincense"
              delay="0.55s"
            />
            {/* King 3 (Balthazar) — Royal Sapphire & Gold, Tall Crown, Myrrh Vessel */}
            <WiseManOnCamel
              x={466}
              robeColor="#1d3f7a"
              robeTrim="#ffd97d"
              cloakAccent="#12274d"
              camelCoatId="camelCoatDark"
              skinTone="#7f5236"
              beardColor="#1f1510"
              crownStyle="tall"
              gift="myrrh"
              delay="1.1s"
            />
          </svg>
        </div>

        {/* Gift Legend resting cleanly over foreground desert */}
        <div className={`journey-gifts-legend reveal reveal-delay-3 ${isVisible ? 'is-visible' : ''}`}>
          <span>Gold</span>
          <span className="journey-gifts-legend__dot" aria-hidden="true">&#10022;</span>
          <span>Frankincense</span>
          <span className="journey-gifts-legend__dot" aria-hidden="true">&#10022;</span>
          <span>Myrrh</span>
        </div>

        {/* Layer 4: Foreground Dark Desert Dune Ridge with Subtle Palms */}
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="journey-layer journey-dunes-front"
        >
          <path
            d="M0,160 L0,96 Q320,48 720,96 T1440,80 L1440,160 Z"
            fill="#11121c"
          />
          <g fill="#0a0c14">
            <path d="M96 112 Q90 74 82 46 L88 46 Q98 74 104 112 Z" />
            <path d="M84 48 Q62 34 44 48 Q66 44 84 50 Z" />
            <path d="M84 48 Q70 22 56 22 Q72 32 85 48 Z" />
            <path d="M85 48 Q106 28 124 40 Q104 38 86 50 Z" />
            <path d="M1344 104 Q1349 70 1355 44 L1349 44 Q1341 70 1336 104 Z" />
            <path d="M1351 46 Q1374 34 1392 46 Q1370 42 1351 48 Z" />
            <path d="M1351 46 Q1367 22 1380 24 Q1363 32 1350 46 Z" />
            <path d="M1350 46 Q1328 26 1310 40 Q1332 38 1349 48 Z" />
          </g>
        </svg>
      </div>
    </section>
  );
}
