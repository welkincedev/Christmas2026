import { useState } from 'react';
import { useInView } from '../utils/parallax';
import { IlluminatedChristmasTree, PineForestLayer, StarrySky } from '../components/SceneryLayers';
import './FinalWishes.css';

const CURRENT_YEAR = new Date().getFullYear();

export default function FinalWishes({ onBackToTop, onOpenCardStudio }) {
  const [sectionRef, isVisible] = useInView({ threshold: 0.14 });
  const [shareFeedback, setShareFeedback] = useState('');

  const handleShare = async () => {
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : '';
    const shareText =
      'Merry Christmas! May your world be filled with love, peace and happiness.';

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Merry Christmas 2026',
          text: shareText,
          url: shareUrl,
        });
        setShareFeedback('Shared!');
        setTimeout(() => setShareFeedback(''), 2600);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        // Fall through to copy-link fallback if share fails for non-cancel reason
      }
    }

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const temp = document.createElement('textarea');
        temp.value = shareUrl;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }
      setShareFeedback('Link copied!');
      setTimeout(() => setShareFeedback(''), 2800);
    } catch {
      setShareFeedback('Copy link from address bar');
      setTimeout(() => setShareFeedback(''), 3200);
    }
  };

  return (
    <footer
      id="finale"
      ref={sectionRef}
      className="finale-section"
      data-parallax-section
      aria-label="Final Christmas Wishes and Footer"
    >
      <StarrySky />

      <div className="finale-inner">
        <div className={`finale-tree-wrap reveal ${isVisible ? 'is-visible' : ''}`}>
          <IlluminatedChristmasTree size="medium" />
        </div>

        <h2
          className={`finale-heading reveal reveal-delay-1 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          Merry Christmas
        </h2>

        <p
          className={`finale-message reveal reveal-delay-2 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          May your world be filled with love, peace and happiness.
        </p>

        <div
          className={`finale-signature reveal reveal-delay-3 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <p className="finale-signature__preface">Warm wishes,</p>
          <p className="finale-signature__name">
            <span className="finale-signature__accent">Your Secret Santa</span>{' '}
            <span className="finale-heart" aria-hidden="true">
              &#10084;&#65039;
            </span>
          </p>
        </div>

        <div className={`finale-actions reveal reveal-delay-4 ${isVisible ? 'is-visible' : ''}`}>
          <button
            type="button"
            className="finale-share-btn"
            onClick={handleShare}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="18" cy="5" r="3" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="18" cy="19" r="3" stroke="currentColor" strokeWidth="1.8" />
              <path
                d="M8.7 13.5l6.6 4M15.3 6.5l-6.6 4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span>{shareFeedback || 'Share'}</span>
          </button>

          <button
            type="button"
            className="finale-card-btn"
            onClick={onOpenCardStudio}
          >
            Create Your Christmas Card
          </button>

          <button
            type="button"
            className="back-to-top-btn"
            onClick={onBackToTop}
          >
            <span aria-hidden="true">&uarr;</span>
            <span>Back to the Beginning</span>
          </button>
        </div>

        {shareFeedback && (
          <p className="finale-share-feedback" role="status" aria-live="polite">
            {shareFeedback === 'Link copied!'
              ? 'Website link copied — share the magic with someone special.'
              : shareFeedback === 'Shared!'
              ? 'Thank you for sharing the Christmas spirit.'
              : shareFeedback}
          </p>
        )}
      </div>

      <div className="finale-credit-bar">
        <a
          href="https://www.instagram.com/found.dev?fqnt=MW9tcWxjaTU2OTBxcQ=="
          target="_blank"
          rel="noopener noreferrer"
          className="finale-credit-link"
        >
          Created by found.bin
        </a>
        <p className="finale-year">&copy; {CURRENT_YEAR} Magical Christmas</p>
      </div>

      <PineForestLayer variant="finale" />
    </footer>
  );
}
