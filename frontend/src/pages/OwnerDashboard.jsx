import { useEffect, useState, useCallback } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const blankForm = {
  title: '',
  description: '',
  location: '',
  rent: '',
  propertyType: 'flat',
  bedrooms: 1,
  bathrooms: 1,
  amenities: '',
  images: '',
};

export default function OwnerDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('properties');

  const [properties, setProperties] = useState([]);
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const [form, setForm] = useState(blankForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const loadProperties = useCallback(async () => {
    try {
      const { data } = await api.get('/properties/owner/my-properties');
      setProperties(data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load properties');
    }
  }, []);

  const loadRequests = useCallback(async () => {
    try {
      const { data } = await api.get('/bookings/owner/requests');
      setRequests(data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load requests');
    }
  }, []);

  useEffect(() => {
    loadProperties();
    loadRequests();
  }, [loadProperties, loadRequests]);

  const resetForm = () => {
    setForm(blankForm);
    setEditingId(null);
    setShowForm(false);
  };

  const submitProperty = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    const payload = {
      ...form,
      rent: Number(form.rent),
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      amenities: form.amenities
        ? form.amenities.split(',').map((s) => s.trim()).filter(Boolean)
        : [],
      images: form.images
        ? form.images.split(',').map((s) => s.trim()).filter(Boolean)
        : [],
    };
    try {
      if (editingId) {
        await api.put(`/properties/${editingId}`, payload);
        setNotice('Property updated.');
      } else {
        await api.post('/properties', payload);
        setNotice('Property added.');
      }
      resetForm();
      loadProperties();
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
    }
  };

  const startEdit = (p) => {
    setEditingId(p._id);
    setForm({
      title: p.title || '',
      description: p.description || '',
      location: p.location || '',
      rent: p.rent ?? '',
      propertyType: p.propertyType || 'flat',
      bedrooms: p.bedrooms ?? 1,
      bathrooms: p.bathrooms ?? 1,
      amenities: (p.amenities || []).join(', '),
      images: (p.images || []).join(', '),
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteProperty = async (id) => {
    if (!window.confirm('Delete this property?')) return;
    try {
      await api.delete(`/properties/${id}`);
      loadProperties();
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed');
    }
  };

  const respond = async (id, action) => {
    try {
      await api.put(`/bookings/${action}/${id}`);
      loadRequests();
    } catch (err) {
      setError(err.response?.data?.message || 'Action failed');
    }
  };

  const notApproved = user && user.isApproved === false;

  return (
    <div className="container">
      <h1>Owner Dashboard</h1>

      {notApproved && (
        <p className="alert alert-warning">
          ⏳ Your owner account is awaiting admin approval. You can explore the dashboard,
          but adding properties will be blocked until you're approved. (Log out and back in
          after approval to refresh your status.)
        </p>
      )}

      <div className="tabs">
        <button className={tab === 'properties' ? 'active' : ''} onClick={() => setTab('properties')}>
          My Properties ({properties.length})
        </button>
        <button className={tab === 'requests' ? 'active' : ''} onClick={() => setTab('requests')}>
          Booking Requests ({requests.length})
        </button>
      </div>

      {error && <p className="alert alert-error">{error}</p>}
      {notice && <p className="alert alert-success">{notice}</p>}

      {tab === 'properties' && (
        <>
          <div className="toolbar">
            {!showForm && (
              <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                + Add Property
              </button>
            )}
          </div>

          {showForm && (
            <form className="property-form" onSubmit={submitProperty}>
              <h3>{editingId ? 'Edit Property' : 'New Property'}</h3>
              <div className="form-grid">
                <label>Title<input required value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
                <label>Location<input required value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })} /></label>
                <label>Rent (₹/mo)<input type="number" required value={form.rent}
                  onChange={(e) => setForm({ ...form, rent: e.target.value })} /></label>
                <label>Type
                  <select value={form.propertyType}
                    onChange={(e) => setForm({ ...form, propertyType: e.target.value })}>
                    <option value="house">House</option>
                    <option value="flat">Flat</option>
                    <option value="room">Room</option>
                  </select>
                </label>
                <label>Bedrooms<input type="number" min="0" required value={form.bedrooms}
                  onChange={(e) => setForm({ ...form, bedrooms: e.target.value })} /></label>
                <label>Bathrooms<input type="number" min="0" required value={form.bathrooms}
                  onChange={(e) => setForm({ ...form, bathrooms: e.target.value })} /></label>
              </div>
              <label>Description<textarea required value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
              <label>Amenities (comma-separated)<input value={form.amenities}
                placeholder="WiFi, Parking, AC"
                onChange={(e) => setForm({ ...form, amenities: e.target.value })} /></label>
              <label>Image URLs (comma-separated)<input value={form.images}
                placeholder="https://…"
                onChange={(e) => setForm({ ...form, images: e.target.value })} /></label>
              <div className="form-actions">
                <button className="btn btn-primary" type="submit">
                  {editingId ? 'Update' : 'Add'} Property
                </button>
                <button className="btn btn-outline" type="button" onClick={resetForm}>Cancel</button>
              </div>
            </form>
          )}

          {properties.length === 0 && !showForm && (
            <div className="empty-state"><p>You haven't listed any properties yet.</p></div>
          )}

          <div className="owner-prop-list">
            {properties.map((p) => (
              <div key={p._id} className="owner-prop-row">
                <div>
                  <h3>{p.title}</h3>
                  <p className="muted">📍 {p.location} · {p.propertyType} · {p.bedrooms}bd/{p.bathrooms}ba</p>
                  <p className="rent">₹{Number(p.rent).toLocaleString('en-IN')}/mo</p>
                </div>
                <div className="row-actions">
                  <button className="btn btn-outline btn-sm" onClick={() => startEdit(p)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteProperty(p._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'requests' && (
        <>
          {requests.length === 0 && (
            <div className="empty-state"><p>No booking requests yet.</p></div>
          )}
          <div className="booking-list">
            {requests.map((b) => (
              <div key={b._id} className="booking-row">
                <div>
                  <h3>{b.propertyId?.title || 'Property'}</h3>
                  <p className="muted">From: {b.renterId?.name} ({b.renterId?.email})</p>
                  <p className="muted">📞 {b.phone} · Move-in: {b.moveInDate ? new Date(b.moveInDate).toLocaleDateString() : '—'}</p>
                  {b.message && <p className="msg">“{b.message}”</p>}
                </div>
                <div className="row-actions">
                  <span className={`status-badge status-${b.status}`}>{b.status}</span>
                  {b.status === 'pending' && (
                    <>
                      <button className="btn btn-primary btn-sm" onClick={() => respond(b._id, 'approve')}>Approve</button>
                      <button className="btn btn-danger btn-sm" onClick={() => respond(b._id, 'reject')}>Reject</button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
