import { useInView } from '../utils/parallax';
import { ChristmasLightsStrand, IlluminatedChristmasTree } from '../components/SceneryLayers';
import './ChristmasWishes.css';

const WISHES = [
  'May your days be filled with happiness.',
  'May your heart always be surrounded by love.',
  'May peace and kindness follow you everywhere.',
  'May your dreams turn into beautiful realities.',
  'May the coming year bring new opportunities and endless blessings.',
];

export default function ChristmasWishes() {
  const [sectionRef, isVisible] = useInView({ threshold: 0.16 });

  return (
    <section
      id="wishes"
      ref={sectionRef}
      className="wishes-section"
      data-parallax-section
      aria-label="Christmas Wishes"
    >
      <ChristmasLightsStrand />
      <div className="wishes-ambient-glow" aria-hidden="true" />

      <div className="wishes-layout">
        <div className="wishes-tree-col">
          <IlluminatedChristmasTree size="large" />
        </div>

        <div className="wishes-content-col">
          <p className={`wishes-eyebrow reveal ${isVisible ? 'is-visible' : ''}`}>
            Season&rsquo;s Blessings
          </p>
          <h2
            className={`wishes-heading gold-shimmer reveal reveal-delay-1 ${
              isVisible ? 'is-visible' : ''
            }`}
          >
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
                <span className="wishes-item__star" aria-hidden="true">
                  &#10022;
                </span>
                <span className="wishes-item__text">{wish}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
