import { useEffect, useMemo, useState } from 'react';

const CATALOG = [
  { file: '1.mp4', type: 'video', title: 'Karya 1' },
  { file: '2.mp4', type: 'video', title: 'Karya 2' },
  { file: '3.jpeg', type: 'image', title: 'Karya 3' },
  { file: '4.mp4', type: 'video', title: 'Karya 4' },
  { file: '5.mp4', type: 'video', title: 'Karya 5' },
  { file: '6.jpeg', type: 'image', title: 'Karya 6' },
];

function getSrc(file) {
  return `/assets/video/Karya/${file}`;
}

export default function ArtsGallery() {
  const items = useMemo(() => CATALOG, []);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState('next'); // 'next' or 'prev'
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'Escape') {
        // handle close modal if needed
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const clampIndex = (idx) => {
    if (idx < 0) return 0;
    if (idx > items.length - 1) return items.length - 1;
    return idx;
  };

  const goPrev = () => {
    if (isAnimating || activeIndex === 0) return;
    setIsAnimating(true);
    setDirection('prev');
    setTimeout(() => {
      setActiveIndex((i) => clampIndex(i - 1));
      setIsAnimating(false);
    }, 350); // match dengan durasi animasi CSS
  };

  const goNext = () => {
    if (isAnimating || activeIndex === items.length - 1) return;
    setIsAnimating(true);
    setDirection('next');
    setTimeout(() => {
      setActiveIndex((i) => clampIndex(i + 1));
      setIsAnimating(false);
    }, 350);
  };

  const getLayerItems = (arr, a) => {
    const max = arr.length - 1;
    const clamp = (x) => {
      if (x < 0) return 0;
      if (x > max) return max;
      return x;
    };
    return [
      { layer: 'bottom', index: clamp(a + 2) },
      { layer: 'mid', index: clamp(a + 1) },
      { layer: 'top', index: clamp(a) },
    ];
  };

  return (
    <div className="arts-modal" style={{ width: 'min(1000px, 100%)' }}>
      <div className="arts-modal-stage">
        <div className={`arts-paper-stack ${isAnimating ? `swipe-${direction}` : ''}`}>
          {getLayerItems(items, activeIndex).map(({ layer, index }) => {
            const it = items[index];
            const src = getSrc(it.file);

            return (
              <div
                key={`${layer}-${index}`}
                className={`arts-paper-layer ${layer}`}
              >
                <div className="arts-stack-inner">
                  {it.type === 'image' ? (
                    <img
                      className="arts-stack-media-img"
                      src={src}
                      alt={it.title}
                      draggable="false"
                    />
                  ) : (
                    <video
                      className="arts-stack-media-video"
                      src={src}
                      autoPlay
                      muted
                      playsInline
                      preload="auto"
                      loop
                      loading="lazy"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Buttons */}
        <button
          className="arts-nav-btn arts-nav-prev"
          onClick={goPrev}
          disabled={activeIndex === 0 || isAnimating}
          aria-label="Previous"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        <button
          className="arts-nav-btn arts-nav-next"
          onClick={goNext}
          disabled={activeIndex === items.length - 1 || isAnimating}
          aria-label="Next"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>

      {/* Indicators */}
      <div className="arts-indicators">
        {items.map((_, idx) => (
          <button
            key={idx}
            className={`arts-indicator-dot ${idx === activeIndex ? 'active' : ''}`}
            onClick={() => {
              if (!isAnimating && idx !== activeIndex) {
                setDirection(idx > activeIndex ? 'next' : 'prev');
                setIsAnimating(true);
                setTimeout(() => {
                  setActiveIndex(idx);
                  setIsAnimating(false);
                }, 350);
              }
            }}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Caption */}
      <div className="arts-modal-caption">
        <span>{items[activeIndex]?.title}</span>
        <span className="arts-modal-hint">
          {activeIndex + 1} / {items.length}
        </span>
      </div>
    </div>
  );
}