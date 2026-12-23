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
      <StarrySky />
      <ChristmasLightsStrand />

      {/* Natural Moonlight with subtle parallax drift */}
      <div className="hero-moon-wrap" aria-hidden="true">
        <div className="hero-moon-halo" />
        <div className="hero-moon" />
      </div>

      {/* Editorial asymmetric opening frame */}
      <div className="hero-frame">
        <div className="hero-content">
          <h1 className="hero-title">A Little Christmas Magic...</h1>
          <p className="hero-subtitle">Something special is waiting for you.</p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="hero-card-btn"
              onClick={onOpenCardStudio}
            >
              Create Your Christmas Card
            </button>
          </div>
        </div>

        <button
          type="button"
          className="scroll-indicator"
          onClick={onScrollNext}
          aria-label="Scroll down to continue the Christmas story"
        >
          <span className="scroll-indicator__label">Begin the journey</span>
          <span className="scroll-indicator__arrow" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5v14M6 13l6 6 6-6"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </div>

      <PineForestLayer variant="hero" />
    </section>
  );
}
