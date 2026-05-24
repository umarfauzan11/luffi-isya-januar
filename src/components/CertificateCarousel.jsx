import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const certificates = [
  { id: 1, src: '/assets/sertifikat/s1.jpeg', alt: 'Sertifikat 1' },
  { id: 2, src: '/assets/sertifikat/s2.jpeg', alt: 'Sertifikat 2' },
  { id: 3, src: '/assets/sertifikat/s3.jpeg', alt: 'Sertifikat 3' },
  { id: 4, src: '/assets/sertifikat/s4.jpeg', alt: 'Sertifikat 4' },
];

const CertificateCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((prev) => (prev === 0 ? certificates.length - 1 : prev - 1));
  };

  const next = () => {
    setActiveIndex((prev) => (prev === certificates.length - 1 ? 0 : prev + 1));
  };

  const getCardIndex = (offset) => {
    const len = certificates.length;
    return (activeIndex + offset + len) % len;
  };

  return (
    <div className="certificate-section">
      <div className="certificate-carousel">
        {/* Left card (blurred) */}
        <div className="cert-card cert-card-left">
          <img
            src={certificates[getCardIndex(-1)].src}
            alt={certificates[getCardIndex(-1)].alt}
          />
        </div>

        {/* Center card (clear) */}
        <div className="cert-card cert-card-center">
          <img
            src={certificates[activeIndex].src}
            alt={certificates[activeIndex].alt}
          />
        </div>

        {/* Right card (blurred) */}
        <div className="cert-card cert-card-right">
          <img
            src={certificates[getCardIndex(1)].src}
            alt={certificates[getCardIndex(1)].alt}
          />
        </div>
      </div>

      {/* Navigation buttons */}
      <button className="cert-nav-btn cert-prev" onClick={prev}>
        <ChevronLeft size={32} />
      </button>
      <button className="cert-nav-btn cert-next" onClick={next}>
        <ChevronRight size={32} />
      </button>

      {/* Dots indicator */}
      <div className="cert-dots">
        {certificates.map((_, index) => (
          <span
            key={index}
            className={`cert-dot ${index === activeIndex ? 'cert-dot-active' : ''}`}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default CertificateCarousel;