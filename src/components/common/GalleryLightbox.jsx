import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { UPLOADS_URL } from '../../api/client';
import './GalleryLightbox.css';

const GalleryLightbox = ({ images = [], initialIndex = 0, onClose }) => {
  const [current, setCurrent] = useState(initialIndex);

  const goPrev = useCallback(() => {
    setCurrent(prev => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const goNext = useCallback(() => {
    setCurrent(prev => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [goPrev, goNext, onClose]);

  if (!images.length) return null;

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose}>
        <X size={24} />
      </button>

      <button
        className="lightbox-nav prev"
        onClick={(e) => { e.stopPropagation(); goPrev(); }}
        aria-label="Previous"
      >
        <ChevronLeft size={32} />
      </button>

      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <img
          key={current}
          src={UPLOADS_URL + images[current]}
          alt={`Gallery ${current + 1}`}
          className="lightbox-main-img"
        />
        <div className="lightbox-counter">{current + 1} / {images.length}</div>
      </div>

      <button
        className="lightbox-nav next"
        onClick={(e) => { e.stopPropagation(); goNext(); }}
        aria-label="Next"
      >
        <ChevronRight size={32} />
      </button>

      <div className="lightbox-thumbnails" onClick={(e) => e.stopPropagation()}>
        {images.map((img, idx) => (
          <button
            key={idx}
            className={`lightbox-thumb ${idx === current ? 'active' : ''}`}
            onClick={() => setCurrent(idx)}
          >
            <img src={UPLOADS_URL + img} alt={`Thumb ${idx + 1}`} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default GalleryLightbox;