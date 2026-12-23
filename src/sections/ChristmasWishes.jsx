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
  return (
    <section
      id="wishes"
      className="wishes-section"
      data-parallax-section
      aria-label="Christmas Wishes"
    >
      <ChristmasLightsStrand />

      <div className="wishes-layout">
        <div className="wishes-tree-col">
          <IlluminatedChristmasTree size="large" />
        </div>

        <div className="wishes-content-col">
          <h2 className="wishes-heading">Warmest Wishes For You</h2>

          <ul className="wishes-list">
            {WISHES.map((wish, idx) => (
              <li key={idx} className="wishes-item">
                <span className="wishes-item__rule" aria-hidden="true" />
                <span className="wishes-item__text">{wish}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
