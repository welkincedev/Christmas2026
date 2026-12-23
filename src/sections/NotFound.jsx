import { PineForestLayer, StarrySky } from '../components/SceneryLayers';
import './NotFound.css';

export default function NotFound({ onGoHome, onOpenCardStudio }) {
  return (
    <section className="not-found" aria-label="Page not found">
      <StarrySky />
      <div className="not-found__glow" aria-hidden="true" />

      <div className="not-found__inner">
        <p className="not-found__code">404</p>
        <h1 className="not-found__title gold-shimmer">Lost in the Winter Night</h1>
        <p className="not-found__text">
          The page you were looking for could not be found. Follow the starlight
          back to the Christmas experience or create a greeting card.
        </p>

        <div className="not-found__actions">
          <button type="button" className="not-found__primary" onClick={onGoHome}>
            Return to Home
          </button>
          <button
            type="button"
            className="not-found__secondary"
            onClick={onOpenCardStudio}
          >
            Create Your Christmas Card
          </button>
        </div>
      </div>

      <PineForestLayer variant="notfound" />
    </section>
  );
}
