import { useState } from 'react';
import { Image as ImageIcon, ZoomIn } from 'lucide-react';
import { UPLOADS_URL } from '../../api/client';
import SectionHeader from '../ui/SectionHeader';
import GalleryLightbox from './GalleryLightbox';
import './VenueGallery.css';

const VenueGallery = ({ images = [], cover }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const allImages = [cover, ...images.map(i => i.file_path)].filter(Boolean);
  if (allImages.length === 0) return null;

  const main = allImages[0];
  const subs = allImages.slice(1, 5);
  const remaining = Math.max(0, allImages.length - 5);

  const openAt = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section className="venue-gallery-section container">
      <SectionHeader label="PHOTO GALLERY" title="A look inside">
        <button
          className="btn-view-photos"
          onClick={() => openAt(0)}
        >
          <ImageIcon size={16} /> View all {allImages.length} photo{allImages.length !== 1 ? 's' : ''}
        </button>
      </SectionHeader>

      <div className={`gallery-grid ${subs.length === 0 ? 'single' : ''}`}>
        <div
          className="gallery-item main-img clickable"
          onClick={() => openAt(0)}
        >
          <img src={UPLOADS_URL + main} alt="Main" />
          <div className="gallery-hover-overlay">
            <ZoomIn size={28} />
          </div>
        </div>

        {subs.length > 0 && (
          <div className="gallery-sub-grid">
            {subs.map((img, i) => (
              <div
                key={i}
                className="gallery-item clickable"
                onClick={() => openAt(i + 1)}
              >
                <img src={UPLOADS_URL + img} alt={`Gallery ${i + 1}`} />
                <div className="gallery-hover-overlay">
                  <ZoomIn size={22} />
                </div>
                {i === 3 && remaining > 0 && (
                  <div className="more-overlay">
                    <span>+{remaining}</span>
                    <small>MORE PHOTOS</small>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {lightboxOpen && (
        <GalleryLightbox
          images={allImages}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </section>
  );
};

export default VenueGallery;