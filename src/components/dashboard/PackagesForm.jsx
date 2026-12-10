import React, { useState } from 'react';
import { Package, Plus, X, Pencil, Save } from 'lucide-react';
import api from '../../api/client';
import './FormStyles.css';

const PackagesForm = ({ venue, packages, reload }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editingData, setEditingData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [newPkg, setNewPkg] = useState({
    name: '', description: '', price: '', price_unit: 'per_head', features: []
  });
  const [featureInput, setFeatureInput] = useState('');
  const [editFeatureInput, setEditFeatureInput] = useState('');

  // ----- Create package -----
  const addPackage = async () => {
    if (!newPkg.name.trim() || !newPkg.price) {
      alert('Package name and price are required');
      return;
    }
    setSaving(true);
    try {
      await api.post('/vendor/profile/packages', {
        ...newPkg,
        price: Number(newPkg.price),
        features: newPkg.features
      });
      setShowAdd(false);
      setNewPkg({ name: '', description: '', price: '', price_unit: 'per_head', features: [] });
      reload();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add package');
    } finally { setSaving(false); }
  };

  // ----- Delete package -----
  const deletePackage = async (id) => {
    if (!window.confirm('Delete this package?')) return;
    try {
      await api.delete(`/vendor/profile/packages/${id}`);
      reload();
    } catch (err) {
      alert('Delete failed');
    }
  };

  // ----- Start editing -----
  const startEdit = (pkg) => {
    setEditingId(pkg.id);
    setEditingData({
      name: pkg.name || '',
      description: pkg.description || '',
      price: pkg.price || '',
      price_unit: pkg.price_unit || 'per_head',
      min_guests: pkg.min_guests || '',
      max_guests: pkg.max_guests || '',
      features: [...(pkg.features || [])],
      is_popular: pkg.is_popular || 0
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingData(null);
    setEditFeatureInput('');
  };

  // ----- Save edited package -----
  const saveEdit = async () => {
    if (!editingData.name.trim() || !editingData.price) {
      alert('Package name and price are required');
      return;
    }
    setSaving(true);
    try {
      await api.put(`/vendor/profile/packages/${editingId}`, {
        ...editingData,
        price: Number(editingData.price),
        min_guests: editingData.min_guests ? Number(editingData.min_guests) : null,
        max_guests: editingData.max_guests ? Number(editingData.max_guests) : null
      });
      cancelEdit();
      reload();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update');
    } finally { setSaving(false); }
  };

  // ----- Feature input handlers -----
  const addNewFeature = () => {
    if (!featureInput.trim()) return;
    setNewPkg({ ...newPkg, features: [...newPkg.features, featureInput.trim()] });
    setFeatureInput('');
  };

  const removeNewFeature = (idx) => {
    setNewPkg({ ...newPkg, features: newPkg.features.filter((_, i) => i !== idx) });
  };

  const addEditFeature = () => {
    if (!editFeatureInput.trim()) return;
    setEditingData({
      ...editingData,
      features: [...editingData.features, editFeatureInput.trim()]
    });
    setEditFeatureInput('');
  };

  const removeEditFeature = (idx) => {
    setEditingData({
      ...editingData,
      features: editingData.features.filter((_, i) => i !== idx)
    });
  };

  return (
    <div className="form-card">
      <div className="form-header" style={{ justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 12 }}>
          <div className="form-header-icon"><Package size={16} /></div>
          <div>
            <h2>Packages</h2>
            <p>Show families what's included and the price.</p>
          </div>
        </div>
        {!showAdd && (
          <button type="button" className="btn-add" onClick={() => setShowAdd(true)}>
            <Plus size={16} /> Add package
          </button>
        )}
      </div>

      {/* Add new package form */}
      {showAdd && (
        <div className="pkg-form-block">
          <div className="form-row">
            <div className="form-group">
              <label>Package name</label>
              <input
                value={newPkg.name}
                onChange={(e) => setNewPkg({ ...newPkg, name: e.target.value })}
                placeholder="e.g. Silver Package"
              />
            </div>
            <div className="form-group">
              <label>Price (Rs)</label>
              <input
                type="number"
                value={newPkg.price}
                onChange={(e) => setNewPkg({ ...newPkg, price: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <input
              value={newPkg.description}
              onChange={(e) => setNewPkg({ ...newPkg, description: e.target.value })}
              placeholder="Ideal for Mehndi and smaller family functions."
            />
          </div>

          <div className="form-group">
            <label>Included services</label>
            <div className="feature-chips">
              {newPkg.features.map((f, i) => (
                <span key={i} className="facility-chip active">
                  {f}
                  <X size={12} style={{ cursor: 'pointer' }} onClick={() => removeNewFeature(i)} />
                </span>
              ))}
            </div>
            <div className="feature-add-row">
              <input
                value={featureInput}
                onChange={(e) => setFeatureInput(e.target.value)}
                placeholder="Add a service..."
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addNewFeature(); } }}
              />
              <button type="button" className="btn-add" onClick={addNewFeature}>
                <Plus size={14} /> Add
              </button>
            </div>
          </div>

          <div className="pkg-form-actions">
            <button type="button" className="btn-cancel-sm" onClick={() => setShowAdd(false)} disabled={saving}>
              Cancel
            </button>
            <button type="button" className="btn-save-sm" onClick={addPackage} disabled={saving}>
              <Save size={14} /> {saving ? 'Saving...' : 'Save Package'}
            </button>
          </div>
        </div>
      )}

      {/* Existing packages */}
      {packages?.length === 0 && !showAdd && (
        <p style={{ color: '#777', fontSize: '0.85rem', padding: '20px 0' }}>
          No packages yet. Click "Add package" to create one.
        </p>
      )}

      {packages?.map(pkg => {
        const isEditing = editingId === pkg.id;

        // ---- Edit mode ----
        if (isEditing) {
          return (
            <div key={pkg.id} className="pkg-form-block">
              <div className="form-row">
                <div className="form-group">
                  <label>Package name</label>
                  <input
                    value={editingData.name}
                    onChange={(e) => setEditingData({ ...editingData, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Price (Rs)</label>
                  <input
                    type="number"
                    value={editingData.price}
                    onChange={(e) => setEditingData({ ...editingData, price: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Min guests</label>
                  <input
                    type="number"
                    value={editingData.min_guests}
                    onChange={(e) => setEditingData({ ...editingData, min_guests: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Max guests</label>
                  <input
                    type="number"
                    value={editingData.max_guests}
                    onChange={(e) => setEditingData({ ...editingData, max_guests: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <input
                  value={editingData.description}
                  onChange={(e) => setEditingData({ ...editingData, description: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    checked={editingData.is_popular === 1}
                    onChange={(e) => setEditingData({ ...editingData, is_popular: e.target.checked ? 1 : 0 })}
                  />
                  {' '}Mark as most popular
                </label>
              </div>

              <div className="form-group">
                <label>Included services</label>
                <div className="feature-chips">
                  {editingData.features.map((f, i) => (
                    <span key={i} className="facility-chip active">
                      {f}
                      <X size={12} style={{ cursor: 'pointer' }} onClick={() => removeEditFeature(i)} />
                    </span>
                  ))}
                </div>
                <div className="feature-add-row">
                  <input
                    value={editFeatureInput}
                    onChange={(e) => setEditFeatureInput(e.target.value)}
                    placeholder="Add a service..."
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addEditFeature(); } }}
                  />
                  <button type="button" className="btn-add" onClick={addEditFeature}>
                    <Plus size={14} /> Add
                  </button>
                </div>
              </div>

              <div className="pkg-form-actions">
                <button type="button" className="btn-cancel-sm" onClick={cancelEdit} disabled={saving}>
                  Cancel
                </button>
                <button type="button" className="btn-save-sm" onClick={saveEdit} disabled={saving}>
                  <Save size={14} /> {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          );
        }

        // ---- View mode ----
        const priceUnit = (pkg.price_unit || 'per_head').replace('per_', '');
        return (
          <div key={pkg.id} className="pkg-display-card">
            <div className="pkg-display-header">
              <strong>{pkg.name}</strong>
              <div className="pkg-header-actions">
                {pkg.is_popular === 1 && <span className="popular-mini">Popular</span>}
                <button
                  type="button"
                  className="pkg-icon-btn edit"
                  onClick={() => startEdit(pkg)}
                  title="Edit package"
                >
                  <Pencil size={14} />
                </button>
                <button
                  type="button"
                  className="pkg-icon-btn delete"
                  onClick={() => deletePackage(pkg.id)}
                  title="Delete package"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            <div className="pkg-display-price">
              Rs {Number(pkg.price).toLocaleString()} <small>/{priceUnit}</small>
            </div>

            {pkg.description && (
              <p className="pkg-display-desc">{pkg.description}</p>
            )}

            {(pkg.features || []).length > 0 && (
              <div className="feature-chips" style={{ marginTop: 12 }}>
                {pkg.features.map((f, i) => (
                  <span key={i} className="facility-chip">{f}</span>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default PackagesForm;