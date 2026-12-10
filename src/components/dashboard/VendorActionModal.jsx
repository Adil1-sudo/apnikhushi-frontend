import React, { useState } from 'react';
import {
  X, Building2, User, Phone, MapPin, Calendar,
  CheckCircle2, XCircle, AlertTriangle, UserPlus, Pencil, Save
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './VendorActionModal.css';

const VendorActionModal = ({ vendor, onClose, onUpdateStatus, onUpdateVendor }) => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    business_name: vendor?.business_name || '',
    full_name: vendor?.full_name || '',
    phone: vendor?.phone || '',
    email: vendor?.email || '',
    city: vendor?.city || '',
    admin_notes: vendor?.admin_notes || ''
  });

  if (!vendor) return null;

  const handleSaveEdit = async () => {
    setSaving(true);
    try {
      if (onUpdateVendor) {
        await onUpdateVendor(formData);
      }
      setIsEditing(false);
    } catch (err) {
      alert(err?.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><X size={20}/></button>

        <div className="modal-header">
          <div className="modal-header-icon"><Building2 size={24}/></div>
          <div style={{ flex: 1 }}>
            <h2>{isEditing ? 'Edit Vendor' : 'Vendor Details'}</h2>
            <p>{isEditing ? 'Update vendor information' : 'Review and manage this vendor account'}</p>
          </div>
          {!isEditing && onUpdateVendor && (
            <button
              className="modal-edit-btn"
              onClick={() => setIsEditing(true)}
              title="Edit vendor"
            >
              <Pencil size={16} /> Edit
            </button>
          )}
        </div>

        {isEditing ? (
          <form className="modal-edit-form" onSubmit={(e) => { e.preventDefault(); handleSaveEdit(); }}>
            <div className="edit-field">
              <label>Business Name</label>
              <input
                value={formData.business_name}
                onChange={(e) => setFormData({ ...formData, business_name: e.target.value })}
              />
            </div>
            <div className="edit-field">
              <label>Owner Name</label>
              <input
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                required
              />
            </div>
            <div className="edit-field">
              <label>Phone</label>
              <input
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>
            <div className="edit-field">
              <label>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div className="edit-field">
              <label>City</label>
              <input
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>
            <div className="edit-field">
              <label>Admin Notes</label>
              <textarea
                rows="3"
                value={formData.admin_notes}
                onChange={(e) => setFormData({ ...formData, admin_notes: e.target.value })}
              />
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="modal-btn secondary"
                onClick={() => setIsEditing(false)}
                disabled={saving}
              >
                Cancel
              </button>
              <button type="submit" className="modal-btn success" disabled={saving}>
                <Save size={16}/> {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="modal-detail-grid">
              <div className="detail-item">
                <User size={16}/>
                <div><small>BUSINESS NAME</small><strong>{vendor.business_name || '—'}</strong></div>
              </div>
              <div className="detail-item">
                <User size={16}/>
                <div><small>OWNER</small><strong>{vendor.full_name}</strong></div>
              </div>
              <div className="detail-item">
                <Phone size={16}/>
                <div><small>PHONE</small><strong>{vendor.phone}</strong></div>
              </div>
              <div className="detail-item">
                <MapPin size={16}/>
                <div><small>CITY</small><strong>{vendor.city || '—'}</strong></div>
              </div>
              <div className="detail-item">
                <Calendar size={16}/>
                <div><small>REGISTERED</small><strong>{vendor.created_at?.split(' ')[0]}</strong></div>
              </div>
              <div className="detail-item">
                <AlertTriangle size={16}/>
                <div>
                  <small>STATUS</small>
                  <span className={`status-pill ${vendor.account_status}`}>{vendor.account_status}</span>
                </div>
              </div>
            </div>

            {vendor.admin_notes && (
              <div className="modal-notes-box">
                <small>ADMIN NOTES</small>
                <p>{vendor.admin_notes}</p>
              </div>
            )}

            {vendor.account_status === 'pending' && (
              <div className="modal-info-box">
                <UserPlus size={16}/>
                <p>This vendor has not been activated yet.</p>
              </div>
            )}

            <div className="modal-actions">
              {vendor.account_status === 'active' && (
                <button className="modal-btn danger" onClick={() => onUpdateStatus('suspended', 'Suspended by admin')}>
                  <XCircle size={16}/> Suspend Vendor
                </button>
              )}
              {(vendor.account_status === 'suspended' || vendor.account_status === 'pending') && (
                <button className="modal-btn success" onClick={() => onUpdateStatus('active')}>
                  <CheckCircle2 size={16}/> Activate Vendor
                </button>
              )}
              {vendor.account_status === 'pending' && (
                <button className="modal-btn danger" onClick={() => onUpdateStatus('rejected', 'Application rejected')}>
                  <XCircle size={16}/> Reject Application
                </button>
              )}
              <button className="modal-btn secondary" onClick={onClose}>Close</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VendorActionModal;