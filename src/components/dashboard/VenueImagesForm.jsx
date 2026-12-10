import React, { useRef } from 'react';
import { Image as ImageIcon, UploadCloud, X } from 'lucide-react';
import api, { UPLOADS_URL } from '../../api/client';
import './FormStyles.css';

const VenueImagesForm = ({ venue, images, reload }) => {
  const coverRef = useRef(null);
  const galleryRef = useRef(null);

  const uploadCover = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    try {
      await api.post('/vendor/profile/cover', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      reload();
    } catch (err) { alert(err.response?.data?.message || 'Upload failed'); }
  };

  const addGallery = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    try {
      await api.post('/vendor/profile/images', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      reload();
    } catch (err) { alert(err.response?.data?.message || 'Upload failed'); }
  };

  const removeImage = async (id) => {
    if (!window.confirm('Delete this image?')) return;
    try {
      await api.delete(`/vendor/profile/images/${id}`);
      reload();
    } catch (err) { alert('Delete failed'); }
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <div className="form-header-icon"><ImageIcon size={16}/></div>
        <div><h2>Venue Images</h2><p>Clear, bright photos get the most inquiries. JPG or PNG, up to 5 MB each.</p></div>
      </div>

      <div className="form-group">
        <label>Cover image</label>
        <div className="cover-image-wrap">
          {venue?.cover_image ? (
            <img src={UPLOADS_URL + venue.cover_image} alt="cover" />
          ) : (
            <div className="empty-cover">No cover image yet</div>
          )}
          <div className="cover-actions">
            <button type="button" onClick={() => coverRef.current.click()}>Replace</button>
            <input ref={coverRef} type="file" accept="image/*" hidden onChange={uploadCover} />
          </div>
        </div>
      </div>

      <div className="form-group">
        <label>Gallery images ({images?.length || 0} / 12)</label>
        <div className="gallery-grid-upload">
          {images?.map(img => (
            <div key={img.id} className="gallery-thumb">
              <img src={UPLOADS_URL + img.file_path} alt="" />
              <button type="button" onClick={() => removeImage(img.id)}><X size={12}/></button>
            </div>
          ))}
          {images?.length < 12 && (
            <div className="gallery-add" onClick={() => galleryRef.current.click()}>
              <UploadCloud size={20} /> Add
              <input ref={galleryRef} type="file" accept="image/*" hidden onChange={addGallery} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VenueImagesForm;