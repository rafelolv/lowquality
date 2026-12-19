import {
  ArrowRight,
  Check,
  FileWarning,
  Loader2,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { publicAsset } from '../lib/files';

interface EmptyStateProps {
  loading: boolean;
  loadingLabel: string;
  dragActive: boolean;
  onPickFile: () => void;
  onTrySample: () => void;
}

const formats = ['JPEG', 'PNG', 'WebP', 'AVIF', 'BMP', 'SVG', 'Animated GIF'];

export function EmptyState({
  loading,
  loadingLabel,
  dragActive,
  onPickFile,
  onTrySample,
}: EmptyStateProps) {
  return (
    <div className="empty-studio">
      <section className="panel empty-hero" aria-labelledby="empty-heading">
        <div className="panel__header">
          <h2 className="panel__title" id="empty-heading">
            <FileWarning size={16} aria-hidden="true" />
            No disaster loaded
          </h2>
          <span className="status-chip status-chip--demo">Local only</span>
        </div>

        <div className="empty-hero__body">
          <p className="eyebrow">Step 1: choose a victim</p>
          <h3 className="empty-hero__title">
            Pick an image
            <span className="text-yellow"> or GIF.</span>
          </h3>
          <p className="empty-hero__lede">
            Adjust the damage, compare with the original, then download a copy.
          </p>

          <button
            type="button"
            className={`empty-upload${dragActive ? ' empty-upload--active' : ''}`}
            onClick={onPickFile}
            disabled={loading}
          >
            <span className="empty-upload__icon" aria-hidden="true">
              {loading ? (
                <Loader2 className="spin" size={32} />
              ) : (
                <UploadCloud size={32} />
              )}
            </span>
            <span className="empty-upload__main">
              {loading
                ? loadingLabel
                : dragActive
                  ? 'Drop to open'
                  : 'Choose a file'}
            </span>
            <span className="empty-upload__sub">
              {loading ? (
                'Processing stays right here in your browser.'
              ) : (
                <>
                  <span className="empty-upload__desktop">
                    or drop an image here · Ctrl / ⌘ + V to paste
                  </span>
                  <span className="empty-upload__touch">
                    Tap to browse photos and files
                  </span>
                </>
              )}
            </span>
          </button>

          <div className="empty-hero__actions">
            <button
              type="button"
              className="button button--secondary"
              onClick={onTrySample}
              disabled={loading}
            >
              <Sparkles size={16} aria-hidden="true" />
              Try sample image
            </button>
          </div>

          <ul className="format-list" aria-label="Supported formats">
            {formats.map((format) => (
              <li key={format}>
                <Check size={11} strokeWidth={3} aria-hidden="true" />
                {format}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="panel sample-demo" aria-labelledby="demo-heading">
        <div className="panel__header">
          <h2 className="panel__title" id="demo-heading">
            The before / after
          </h2>
          <span className="sample-demo__tag">Exhibit A</span>
        </div>
        <div className="sample-demo__grid">
          <figure className="sample-frame sample-frame--original">
            <div className="sample-frame__image">
              <img
                src={publicAsset('samples/sample-original.png')}
                srcSet={`${publicAsset('samples/sample-original-300.png')} 300w, ${publicAsset('samples/sample-original.png')} 600w`}
                sizes="(max-width: 760px) calc(100vw - 80px), (max-width: 900px) 40vw, 227px"
                alt="Original pixel artwork of a cat watching a neon city at sunset."
                width={600}
                height={450}
                loading="lazy"
              />
            </div>
            <figcaption>
              <span className="sample-frame__label">Before</span>
              <span className="sample-frame__note">Actually rather nice.</span>
            </figcaption>
          </figure>

          <span className="sample-demo__arrow" aria-hidden="true">
            <ArrowRight size={22} />
          </span>

          <figure className="sample-frame sample-frame--destroyed">
            <div className="sample-frame__image">
              <img
                src={publicAsset('samples/sample-destroyed-600.webp')}
                srcSet={`${publicAsset('samples/sample-destroyed-300.webp')} 300w, ${publicAsset('samples/sample-destroyed-600.webp')} 600w`}
                sizes="(max-width: 760px) calc(100vw - 80px), (max-width: 900px) 40vw, 227px"
                alt="The same pixel artwork after heavy compression, noise, pixelation and glitching."
                width={600}
                height={450}
                loading="lazy"
              />
            </div>
            <figcaption>
              <span className="sample-frame__label">After</span>
              <span className="sample-frame__note">Several bad decisions.</span>
            </figcaption>
          </figure>
        </div>
        <p className="sample-demo__foot">
          Try the sample to experiment with the slider. Your own files stay on your device.
        </p>
      </section>
    </div>
  );
}
