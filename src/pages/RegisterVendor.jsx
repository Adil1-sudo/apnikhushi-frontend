import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import AdminLayout from '../layouts/AdminLayout';
import RegisterVendorHeader from '../components/admin/RegisterVendorHeader';
import BusinessInfoForm from '../components/admin/BusinessInfoForm';
import ContactInfoForm from '../components/admin/ContactInfoForm';
import AccountCredentialsForm from '../components/admin/AccountCredentialsForm';
import AccountSettingsForm from '../components/admin/AccountSettingsForm';
import RegisterVendorFooter from '../components/admin/RegisterVendorFooter';
import api from '../api/client';
import './RegisterVendor.css';

const RegisterVendor = () => {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    business_name: '', business_type: '', owner_name: '', cnic: '',
    address: '', city: '', province: '', postal_code: '',
    contact_phone: '', whatsapp: '', email: '', alt_phone: '',
    login_email: '', password: '', confirm_password: '',
    account_status: 'active', email_verified: 1, phone_verified: 1, admin_notes: ''
  });

  const update = (patch) => setFormData(prev => ({ ...prev, ...patch }));

  // ---- Validation ----
  const validate = (isDraft = false) => {
    const errors = [];

    if (!formData.owner_name?.trim()) errors.push('Owner name is required');
    if (!formData.contact_phone?.trim()) errors.push('Contact phone is required');
    if (!formData.email?.trim() && !formData.login_email?.trim()) {
      errors.push('Email is required');
    }
    const emailToCheck = (formData.login_email || formData.email || '').trim();
    if (emailToCheck && !/^\S+@\S+\.\S+$/.test(emailToCheck)) {
      errors.push('Invalid email address');
    }

    // Password required for full create (not for draft)
    if (!isDraft) {
      if (!formData.password) errors.push('Password is required');
      else if (formData.password.length < 8) errors.push('Password must be at least 8 characters');
      if (!formData.confirm_password) errors.push('Please confirm the password');
      else if (formData.password !== formData.confirm_password) {
        errors.push('Passwords do not match');
      }

      // Required fields for full creation
      if (!formData.business_name?.trim()) errors.push('Business name is required');
      if (!formData.business_type?.trim()) errors.push('Business type is required');
      if (!formData.address?.trim()) errors.push('Business address is required');
      if (!formData.city?.trim()) errors.push('City is required');
      if (!formData.province?.trim()) errors.push('Province is required');
    }

    return errors;
  };

  // ---- Submit full account ----
  const handleSubmit = async () => {
    setError('');
    const errors = validate(false);
    if (errors.length) {
      setError(errors[0]);
      return;
    }

    setSaving(true);
    try {
      await api.post('/admin/vendors', {
        // user
        full_name: formData.owner_name,
        email: formData.login_email || formData.email,
        login_email: formData.login_email || formData.email,
        phone: formData.contact_phone,
        password: formData.password,
        account_status: formData.account_status,
        email_verified: formData.email_verified,
        phone_verified: formData.phone_verified,
        admin_notes: formData.admin_notes,
        // venue
        business_name: formData.business_name,
        business_type: formData.business_type,
        cnic: formData.cnic,
        short_description: '',
        address: formData.address,
        city: formData.city,
        province: formData.province,
        postal_code: formData.postal_code,
        whatsapp: formData.whatsapp,
        contact_email: formData.email,
        alt_phone: formData.alt_phone
      });
      navigate('/admin/vendors');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create vendor');
    } finally {
      setSaving(false);
    }
  };

  // ---- Save as draft ----
  const handleSaveDraft = async () => {
    setError('');
    const errors = validate(true);
    if (errors.length) {
      setError(errors[0]);
      return;
    }

    // Draft requires a password to create the account (we can generate one)
    const draftPassword = formData.password || (Math.random().toString(36).slice(-10) + 'A1!');

    setSavingDraft(true);
    try {
      await api.post('/admin/vendors', {
        full_name: formData.owner_name,
        email: formData.login_email || formData.email,
        login_email: formData.login_email || formData.email,
        phone: formData.contact_phone,
        password: draftPassword,
        account_status: 'pending',
        email_verified: formData.email_verified,
        phone_verified: formData.phone_verified,
        admin_notes: (formData.admin_notes || '') + ' [DRAFT]',
        // no venue fields — draft only creates the user account
      });
      navigate('/admin/vendors');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save draft');
    } finally {
      setSavingDraft(false);
    }
  };

  // ---- Cancel ----
  const handleCancel = () => {
    if (window.confirm('Discard changes and return to Vendor Management?')) {
      navigate('/admin/vendors');
    }
  };

  return (
    <AdminLayout>
      <div className="register-vendor-page">
        <RegisterVendorHeader />

        {error && (
          <div style={{
            background: '#FEE2E2', color: '#B42318',
            padding: '12px 16px', borderRadius: 8, marginBottom: 16,
            display: 'flex', alignItems: 'center', gap: 8,
            fontSize: '0.9rem'
          }}>
            <AlertCircle size={18}/> {error}
          </div>
        )}

        <BusinessInfoForm data={formData} onChange={update} />
        <ContactInfoForm data={formData} onChange={update} />
        <AccountCredentialsForm data={formData} onChange={update} />
        <AccountSettingsForm data={formData} onChange={update} />

        <RegisterVendorFooter
          onSubmit={handleSubmit}
          onDraft={handleSaveDraft}
          onCancel={handleCancel}
          saving={saving}
          savingDraft={savingDraft}
        />
      </div>
    </AdminLayout>
  );
};

export default RegisterVendor;