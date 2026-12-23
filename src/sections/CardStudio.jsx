import { useEffect, useRef, useState } from 'react';
import {
  CARD_BACKGROUNDS,
  CARD_FONTS,
  CARD_FORMATS,
  CARD_TEMPLATES,
  DEFAULT_CARD_STATE,
  TEXT_COLOR_SWATCHES,
} from '../utils/cardConfig';
import { renderChristmasCard } from '../utils/cardRenderer';
import './CardStudio.css';

function TemplateThumbnail({ template }) {
  const thumbRef = useRef(null);

  useEffect(() => {
    const draw = () => {
      if (!thumbRef.current) return;
      renderChristmasCard(
        thumbRef.current,
        {
          templateId: template.id,
          backgroundId: template.defaultBg,
          formatId: 'portrait',
          fontId: 'cormorant',
          textColor: template.defaultTextColor,
          recipient: '',
          message: '',
          senderName: '',
        },
        { thumbnail: true }
      );
    };

    draw();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(draw);
    }
  }, [template]);

  return (
    <canvas
      ref={thumbRef}
      className="template-card__thumb"
      aria-hidden="true"
    />
  );
}

export default function CardStudio({ onBackToExperience }) {
  const [card, setCard] = useState(DEFAULT_CARD_STATE);
  const [statusMessage, setStatusMessage] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';
  const previewCanvasRef = useRef(null);

  useEffect(() => {
    let active = true;
    const draw = () => {
      if (!active || !previewCanvasRef.current) return;
      renderChristmasCard(previewCanvasRef.current, card);
    };

    draw();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(draw);
    }

    return () => {
      active = false;
    };
  }, [card]);

  const updateField = (key, value) => {
    setStatusMessage('');
    setCard((prev) => ({ ...prev, [key]: value }));
  };

  const handleTemplateSelect = (tpl) => {
    setStatusMessage('');
    setCard((prev) => ({
      ...prev,
      templateId: tpl.id,
      backgroundId: tpl.defaultBg,
      textColor: tpl.defaultTextColor,
    }));
  };

  const generatePngBlob = async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const exportCanvas = document.createElement('canvas');
    renderChristmasCard(exportCanvas, card);

    return new Promise((resolve, reject) => {
      exportCanvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Could not generate PNG image.'));
        },
        'image/png',
        1.0
      );
    });
  };

  const triggerDownload = (blob) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `christmas-card-2026-${card.formatId}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const handleDownloadPng = async () => {
    try {
      setIsExporting(true);
      setStatusMessage('');
      const blob = await generatePngBlob();
      triggerDownload(blob);
      const dims = CARD_FORMATS[card.formatId].dimensions;
      setStatusMessage(`Downloaded high-resolution PNG (${dims}).`);
    } catch {
      setStatusMessage('Unable to export PNG. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleNativeShare = async () => {
    try {
      setIsExporting(true);
      setStatusMessage('');
      const blob = await generatePngBlob();
      const file = new File([blob], `christmas-card-2026-${card.formatId}.png`, {
        type: 'image/png',
      });
      const sigName = card.senderName.trim() || 'Your Name';

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'Merry Christmas 2026',
          text: `${
            card.recipient ? `${card.recipient} — ` : ''
          }With warm wishes, ${sigName}`,
          files: [file],
        });
        setStatusMessage('Card shared successfully.');
      } else {
        triggerDownload(blob);
        setStatusMessage(
          'Direct image sharing is not supported in this browser. Your PNG has been downloaded so you can upload it directly.'
        );
      }
    } catch (err) {
      if (err && err.name === 'AbortError') {
        setStatusMessage('');
      } else {
        setStatusMessage(
          'Could not open share sheet. Use Download PNG to save and share your card.'
        );
      }
    } finally {
      setIsExporting(false);
    }
  };

  const handleWhatsAppShare = () => {
    const sigName = card.senderName.trim() || 'Your Name';
    const greetingText = [
      card.recipient ? `${card.recipient},` : '',
      card.message,
      `With warm wishes,\n${sigName}`,
      typeof window !== 'undefined' ? window.location.origin : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    const url = `https://wa.me/?text=${encodeURIComponent(greetingText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setStatusMessage(
      'Opened WhatsApp with your greeting. Download the PNG if you also want to attach the card image.'
    );
  };

  const activeFormat = CARD_FORMATS[card.formatId];

  return (
    <section
      id="card-studio"
      className="studio-page"
      aria-label="Christmas Greeting Card Creator"
    >
      <header className="studio-header">
        <button
          type="button"
          className="studio-back-btn"
          onClick={onBackToExperience}
        >
          <span aria-hidden="true">&larr;</span>
          <span>Back to Christmas Experience</span>
        </button>

        <div className="studio-title-group">
          <button
            type="button"
            className="studio-eyebrow-btn"
            onClick={onBackToExperience}
          >
            Magical Christmas 2026
          </button>
          <h1 className="studio-title">Create Your Christmas Card</h1>
        </div>

        <div className="studio-reset-wrap">
          {confirmingReset ? (
            <div className="studio-reset-confirm" role="alertdialog" aria-label="Confirm reset card">
              <span className="studio-reset-confirm__text">Reset card?</span>
              <button
                type="button"
                className="studio-reset-confirm__yes"
                onClick={() => {
                  setCard(DEFAULT_CARD_STATE);
                  setConfirmingReset(false);
                  setStatusMessage('Card restored to default settings.');
                }}
              >
                Confirm
              </button>
              <button
                type="button"
                className="studio-reset-confirm__no"
                onClick={() => setConfirmingReset(false)}
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="studio-reset-btn"
              onClick={() => setConfirmingReset(true)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M3 12a9 9 0 1 0 3-6.7L3 8"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 3v5h5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Reset Card</span>
            </button>
          )}
        </div>
      </header>

      <div className="studio-layout">
        {/* Format Selector */}
        <div className="studio-area-format control-group">
          <span className="control-label">Card Format</span>
          <div className="format-pills">
            {Object.values(CARD_FORMATS).map((fmt) => (
              <button
                key={fmt.id}
                type="button"
                className={`format-pill ${
                  card.formatId === fmt.id ? 'is-active' : ''
                }`}
                onClick={() => updateField('formatId', fmt.id)}
                aria-pressed={card.formatId === fmt.id}
              >
                <span className="format-pill__name">{fmt.label}</span>
                <span className="format-pill__dims">{fmt.dimensions}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 10 Templates — Horizontal swipe rail on mobile, clean grid on desktop */}
        <div className="studio-area-templates control-group">
          <span className="control-label">
            Christmas Template ({CARD_TEMPLATES.length} Designs)
          </span>
          <div className="template-grid" role="group" aria-label="Christmas card templates">
            {CARD_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                className={`template-card ${
                  card.templateId === tpl.id ? 'is-active' : ''
                }`}
                onClick={() => handleTemplateSelect(tpl)}
                aria-pressed={card.templateId === tpl.id}
              >
                <TemplateThumbnail template={tpl} />
                <span className="template-card__text">
                  <span className="template-card__name">{tpl.name}</span>
                  <span className="template-card__desc">{tpl.description}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Live Card Preview */}
        <div className="studio-area-preview">
          <div className="studio-preview-meta">
            <span>Live Preview</span>
            <span>
              {activeFormat.label} ({activeFormat.dimensions})
            </span>
          </div>

          <div
            className={`studio-preview-frame studio-preview-frame--${card.formatId}`}
          >
            <canvas
              ref={previewCanvasRef}
              className="studio-preview-canvas"
              aria-label="Live preview of your customized Christmas greeting card"
            />
          </div>
        </div>

        {/* Text & Style Customization Inputs */}
        <div className="studio-area-fields">
          <div className="control-row">
            <label className="control-group">
              <span className="control-label">Recipient Name</span>
              <input
                type="text"
                className="studio-input"
                value={card.recipient}
                onChange={(e) => updateField('recipient', e.target.value)}
                placeholder="e.g. Dear Friend"
                maxLength={60}
              />
            </label>

            <label className="control-group">
              <span className="control-label">Sender Name</span>
              <input
                type="text"
                className="studio-input"
                value={card.senderName}
                onChange={(e) => updateField('senderName', e.target.value)}
                placeholder="Your Name"
                maxLength={50}
              />
              <span className="control-hint">
                Displays as: With warm wishes, {card.senderName.trim() || 'Your Name'}
              </span>
            </label>
          </div>

          <label className="control-group">
            <span className="control-label">Greeting Message</span>
            <textarea
              className="studio-textarea"
              rows={5}
              value={card.message}
              onChange={(e) => updateField('message', e.target.value)}
              placeholder="Write your heartfelt Christmas message..."
              maxLength={480}
            />
          </label>

          <div className="control-group">
            <span className="control-label">Background</span>
            <div className="bg-swatches">
              {CARD_BACKGROUNDS.map((bg) => (
                <button
                  key={bg.id}
                  type="button"
                  className={`bg-swatch ${
                    card.backgroundId === bg.id ? 'is-active' : ''
                  }`}
                  onClick={() => updateField('backgroundId', bg.id)}
                  aria-pressed={card.backgroundId === bg.id}
                  title={bg.name}
                >
                  <span
                    className="bg-swatch__dot"
                    style={{
                      background: `linear-gradient(135deg, ${bg.top}, ${bg.bottom})`,
                    }}
                    aria-hidden="true"
                  />
                  <span>{bg.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="control-row">
            <label className="control-group">
              <span className="control-label">Font Style</span>
              <select
                className="studio-select"
                value={card.fontId}
                onChange={(e) => updateField('fontId', e.target.value)}
              >
                {CARD_FONTS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
            </label>

            <div className="control-group">
              <span className="control-label">Text Colour</span>
              <div className="color-swatches">
                {TEXT_COLOR_SWATCHES.map((swatch) => (
                  <button
                    key={swatch.id}
                    type="button"
                    className={`color-swatch ${
                      card.textColor.toLowerCase() === swatch.value.toLowerCase()
                        ? 'is-active'
                        : ''
                    }`}
                    style={{ backgroundColor: swatch.value }}
                    onClick={() => updateField('textColor', swatch.value)}
                    aria-label={swatch.name}
                    title={swatch.name}
                  />
                ))}
                <label className="color-picker-wrap" title="Custom color">
                  <input
                    type="color"
                    value={card.textColor}
                    onChange={(e) => updateField('textColor', e.target.value)}
                    aria-label="Choose custom text color"
                  />
                  <span>+</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Download & Share Actions */}
        <div className="studio-area-actions">
          <div className="studio-export-bar">
            <button
              type="button"
              className="studio-primary-btn"
              onClick={handleDownloadPng}
              disabled={isExporting}
            >
              {isExporting ? 'Preparing Card...' : 'Download Card'}
            </button>

            {canNativeShare && (
              <button
                type="button"
                className="studio-secondary-btn"
                onClick={handleNativeShare}
                disabled={isExporting}
              >
                Share Card
              </button>
            )}

            <button
              type="button"
              className="studio-secondary-btn"
              onClick={handleWhatsAppShare}
            >
              WhatsApp
            </button>
          </div>

          {statusMessage && (
            <p className="studio-status" role="status">
              {statusMessage}
            </p>
          )}

          <p className="studio-share-note">
            For Instagram or apps without direct browser image support, tap{' '}
            <strong>Download PNG</strong> and upload the saved image.
          </p>
        </div>
      </div>
    </section>
  );
}
