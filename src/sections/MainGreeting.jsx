import { useInView } from '../utils/parallax';
import { PineForestLayer } from '../components/SceneryLayers';
import './MainGreeting.css';

export default function MainGreeting() {
  const [sectionRef, isVisible] = useInView({ threshold: 0.2 });

  return (
    <section
      id="greeting"
      ref={sectionRef}
      className="greeting-section"
      data-parallax-section
      aria-label="Main Christmas Greeting"
    >
      <div className="greeting-ambient-glow" aria-hidden="true" />

      <div className="greeting-inner">
        <div className={`greeting-ornament reveal ${isVisible ? 'is-visible' : ''}`} aria-hidden="true">
          <span className="greeting-ornament__line" />
          <span className="greeting-ornament__star">&#10022;</span>
          <span className="greeting-ornament__line" />
        </div>

        <h2
          className={`greeting-heading gold-shimmer reveal reveal-delay-1 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          MERRY CHRISTMAS 2026
        </h2>

        <p
          className={`greeting-message reveal reveal-delay-2 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          May this beautiful season fill your heart with love, your home with
          happiness, and your life with countless reasons to smile.
        </p>
      </div>

      <PineForestLayer variant="greeting" />
    </section>
  );
}
