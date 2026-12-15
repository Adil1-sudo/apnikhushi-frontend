import React, { useState, useEffect, useCallback } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import ProfileHeader from '../components/dashboard/ProfileHeader';
import TabNavigation from '../components/dashboard/TabNavigation';
import ProfileSidebar from '../components/dashboard/ProfileSidebar';
import BasicInfoForm from '../components/dashboard/BasicInfoForm';
import LocationForm from '../components/dashboard/LocationForm';
import VenueDetailsForm from '../components/dashboard/VenueDetailsForm';
import VenueImagesForm from '../components/dashboard/VenueImagesForm';
import PackagesForm from '../components/dashboard/PackagesForm';
import api from '../api/client';
import './VendorProfile.css';

const VendorProfile = () => {
  const [activeTab, setActiveTab] = useState('basic');
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // ---- Single source of truth for all editable fields ----
  const [draft, setDraft] = useState(null);

  const loadProfile = useCallback(async () => {
    try {
      const { data } = await api.get('/vendor/profile');
      setProfile(data.profile);
      setDraft(buildDraftFromVenue(data.profile.venue));
    } catch (err) {
      console.error('Failed to load profile:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadProfile(); }, [loadProfile]);

  // Build the initial draft from venue data
  const buildDraftFromVenue = (v) => ({
    business_name: v?.business_name || '',
    contact_phone: v?.contact_phone || '',
    whatsapp_number: v?.whatsapp_number || '',
    short_description: v?.short_description || '',

    city: v?.city || '',
    area: v?.area || '',
    address: v?.address || '',
    province: v?.province || '',
    postal_code: v?.postal_code || '',

    capacity: v?.capacity || '',
    setting: v?.setting || 'both',
    has_parking: v?.has_parking ? 1 : 0,
    parking_capacity: v?.parking_capacity || '',
    has_ac: v?.has_ac ? 1 : 0,
    has_generator: v?.has_generator ? 1 : 0,
    facilities: v?.facilities || [],
    other_facilities: v?.other_facilities || ''
  });

  // Called by any form field change
  const updateDraft = (patch) => {
    setDraft(prev => ({ ...prev, ...patch }));
  };

  // Called by sidebar "Save Changes" button
const handleSaveAll = async () => {
  if (!draft || saving) return;

  setSaving(true);

  try {
    const { data } = await api.put('/vendor/profile', draft);

    setProfile(prev => ({
      ...prev,
      venue: data.profile
    }));

    setDraft(buildDraftFromVenue(data.profile));

    alert('✅ All changes saved');

  } catch (err) {
    console.error('SAVE PROFILE ERROR:', {
      message: err.message,
      response: err.response?.data,
      status: err.response?.status
    });

    const message =
      err.response?.data?.message ||
      err.message ||
      'Save failed';

    alert('❌ ' + message);

  } finally {
    setSaving(false);
  }
};

  // Called by sidebar "Publish" button
  const handlePublish = async () => {
    try {
      await api.patch('/vendor/profile/publish');
      await loadProfile();
    } catch (err) {
      alert('❌ ' + (err.response?.data?.message || 'Failed to publish'));
    }
  };

  const handleUnpublish = async () => {
    try {
      await api.patch('/vendor/profile/unpublish');
      await loadProfile();
    } catch (err) {
      alert('❌ ' + (err.response?.data?.message || 'Failed to unpublish'));
    }
  };

  if (loading) return <DashboardLayout><p style={{ padding: 40 }}>Loading profile...</p></DashboardLayout>;
  if (!profile || !draft) return <DashboardLayout><p style={{ padding: 40 }}>Profile not found.</p></DashboardLayout>;

  return (
    <DashboardLayout>
      <ProfileHeader venue={profile.venue} />
      <div className="profile-grid-layout">
        <div className="profile-main-col">
          <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
          <div className="active-form-container">
            {activeTab === 'basic' && (
              <BasicInfoForm draft={draft} onChange={updateDraft} />
            )}
            {activeTab === 'location' && (
              <LocationForm draft={draft} onChange={updateDraft} />
            )}
            {activeTab === 'details' && (
              <VenueDetailsForm draft={draft} onChange={updateDraft} />
            )}
            {activeTab === 'images' && (
              <VenueImagesForm
                venue={profile.venue}
                images={profile.images}
                reload={loadProfile}
              />
            )}
            {activeTab === 'packages' && (
              <PackagesForm
                venue={profile.venue}
                packages={profile.packages}
                reload={loadProfile}
              />
            )}
          </div>
        </div>
        <div className="profile-side-col">
          <ProfileSidebar
            venue={profile.venue}
            imagesCount={profile.images?.length || 0}
            packagesCount={profile.packages?.length || 0}
            draft={draft}
            saving={saving}
            onSaveAll={handleSaveAll}
            onPublish={handlePublish}
            onUnpublish={handleUnpublish}
          />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default VendorProfile;