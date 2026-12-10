import React, { useMemo } from 'react';
import { CheckCircle2, Save, Eye, ShieldCheck, Globe, EyeOff, Circle } from 'lucide-react';
import './ProfileSidebar.css';

const ProfileSidebar = ({
  venue,
  imagesCount = 0,
  packagesCount = 0,
  draft,
  saving,
  onSaveAll,
  onPublish,
  onUnpublish
}) => {
  // Compute completion from draft (live) — falls back to venue if draft missing
  const sections = useMemo(() => {
    const d = draft || {};
    const basic =
      !!(d.business_name && d.business_name.trim() && d.business_name !== "Tariq Mehmood's Venue") &&
      !!(d.contact_phone && d.contact_phone.trim());

    const location =
      !!(d.city && d.city.trim() && d.city !== 'N/A') &&
      !!(d.address && d.address.trim() && d.address !== 'N/A');

    const details =
      !!d.capacity && Number(d.capacity) > 0 &&
      !!d.setting;

    const images = imagesCount > 0 || !!venue?.cover_image;
    const packages = packagesCount > 0;

    return [
      { label: 'Basic Information', done: basic },
      { label: 'Location', done: location },
      { label: 'Venue Details', done: details },
      { label: 'Venue Images', done: images },
      { label: 'Packages', done: packages }
    ];
  }, [draft, venue, imagesCount, packagesCount]);

  const completedCount = sections.filter(s => s.done).length;
  const totalSections = sections.length;
  const completionPercent = Math.round((completedCount / totalSections) * 100);

  const handlePublish = async () => {
    if (completedCount < totalSections) {
      alert(
        `Please complete all ${totalSections} sections before publishing.\n\nStill missing: ${sections
          .filter(s => !s.done)
          .map(s => s.label)
          .join(', ')}`
      );
      return;
    }
    await onPublish();
  };

  const handleUnpublish = async () => {
    if (!window.confirm('Unpublish your venue? It will no longer be visible on the public website.')) return;
    await onUnpublish();
  };

  const isPublished = venue?.visibility === 'published';
  const isHidden = venue?.visibility === 'hidden';
  const isDraft = venue?.visibility === 'draft';

  return (
    <div className="profile-sidebar">
      <div className="sidebar-card">
        <div className="card-header-progress">
          <h3>Profile sections</h3>
          <div className="progress-bar">
            <div className="fill" style={{ width: `${completionPercent}%` }}></div>
          </div>
          <p>{completedCount} of {totalSections} sections complete</p>
        </div>

        <ul className="checklist">
          {sections.map(s => (
            <li key={s.label} className={s.done ? 'done' : 'pending'}>
              {s.done
                ? <CheckCircle2 size={16} color="var(--color-success)" />
                : <Circle size={16} color="#ccc" />}
              {s.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="sidebar-card actions-card">
        <div className="saved-status">
          <div className="dot"></div>
          {isPublished ? 'Live on website' : isHidden ? 'Hidden by admin' : 'Draft (not visible publicly)'}
        </div>

        {/* THE single Save Changes button */}
        <button
          className="btn-save-current"
          onClick={onSaveAll}
          disabled={saving}
        >
          <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
        </button>

        {isDraft && (
          <button className="btn-publish" onClick={handlePublish} disabled={saving}>
            <Globe size={16} /> Publish My Venue
          </button>
        )}

        {isPublished && (
          <button className="btn-publish-outline" onClick={handleUnpublish} disabled={saving}>
            <EyeOff size={16} /> Unpublish
          </button>
        )}

        {isHidden && (
          <div className="sidebar-note">
            <ShieldCheck size={16} />
            <p>Your venue was hidden by an admin. Please contact support to resolve.</p>
          </div>
        )}

        <button
          className="btn-preview-text"
          onClick={() => venue?.id && isPublished && window.open(`/venues/${venue.id}`, '_blank')}
          disabled={!isPublished}
          style={{ opacity: isPublished ? 1 : 0.5, cursor: isPublished ? 'pointer' : 'not-allowed' }}
        >
          <Eye size={16} /> Preview Public Profile
        </button>
      </div>
    </div>
  );
};

export default ProfileSidebar;