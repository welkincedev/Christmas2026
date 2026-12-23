import { useInView } from '../utils/parallax';
import { PineForestLayer } from '../components/SceneryLayers';
import './MainGreeting.css';

export default function MainGreeting() {
  const [sectionRef, isVisible] = useInView({ threshold: 0.22 });

  return (
    <section
      id="greeting"
      ref={sectionRef}
      className="greeting-section"
      data-parallax-section
      aria-label="Main Christmas Greeting"
    >
      <div className="greeting-inner">
        <h2
          className={`greeting-heading gold-shimmer reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          MERRY CHRISTMAS 2026
        </h2>

        <p
          className={`greeting-message reveal reveal-delay-1 ${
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
