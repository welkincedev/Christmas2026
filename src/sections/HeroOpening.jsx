import { ChristmasLightsStrand, PineForestLayer, StarrySky } from '../components/SceneryLayers';
import './HeroOpening.css';

export default function HeroOpening({ onScrollNext, onOpenCardStudio }) {
  return (
    <section
      id="opening"
      className="hero-section"
      data-parallax-section
      aria-label="Magical Christmas Opening"
    >
      <div className="hero-sky-glow" />
      <StarrySky />
      <ChristmasLightsStrand />

      {/* Glowing Moon with parallax drift */}
      <div className="hero-moon-wrap" aria-hidden="true">
        <div className="hero-moon-halo" />
        <div className="hero-moon" />
      </div>

      {/* Main Hero Copy */}
      <div className="hero-content">
        <p className="hero-eyebrow">Winter Solstice &bull; 2026</p>
        <h1 className="hero-title gold-shimmer">A Little Christmas Magic...</h1>
        <p className="hero-subtitle">Something special is waiting for you.</p>

        <div className="hero-cta-row">
          <button
            type="button"
            className="hero-card-btn"
            onClick={onOpenCardStudio}
          >
            <span aria-hidden="true">&#10022;</span>
            <span>Create Your Christmas Card</span>
          </button>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <button
        type="button"
        className="scroll-indicator"
        onClick={onScrollNext}
        aria-label="Scroll down to Christmas greeting"
      >
        <span className="scroll-indicator__label">Scroll to enter</span>
        <span className="scroll-indicator__arrow" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 5v14M5 13l7 7 7-7"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      <PineForestLayer variant="hero" />
    </section>
  );
}
