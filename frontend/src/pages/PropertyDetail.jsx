import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const PLACEHOLDER =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400"><rect width="100%" height="100%" fill="#e2e8f0"/><text x="50%" y="50%" font-family="sans-serif" font-size="28" fill="#94a3b8" text-anchor="middle" dominant-baseline="middle">No Image</text></svg>`
  );

export default function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [form, setForm] = useState({ phone: '', message: '', moveInDate: '' });
  const [bookingStatus, setBookingStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/properties/${id}`);
        setProperty(data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Property not found');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setBookingStatus('');
    setSubmitting(true);
    try {
      await api.post('/bookings', { propertyId: id, ...form });
      setBookingStatus('success');
      setForm({ phone: '', message: '', moveInDate: '' });
    } catch (err) {
      setBookingStatus(err.response?.data?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="container"><p className="muted">Loading…</p></div>;
  if (error) return <div className="container"><p className="alert alert-error">{error}</p></div>;

  const img = property.images?.[0] || PLACEHOLDER;

  return (
    <div className="container">
      <button className="btn btn-outline btn-sm" onClick={() => navigate(-1)}>← Back</button>

      <div className="detail">
        <img
          className="detail-img"
          src={img}
          alt={property.title}
          onError={(e) => { e.currentTarget.src = PLACEHOLDER; }}
        />

        <div className="detail-info">
          <div className="detail-head">
            <h1>{property.title}</h1>
            <span className={`avail-badge ${property.availability ? 'available' : 'taken'}`}>
              {property.availability ? 'Available' : 'Rented'}
            </span>
          </div>
          <p className="location">📍 {property.location}</p>
          <p className="rent-lg">₹{Number(property.rent).toLocaleString('en-IN')}<span>/month</span></p>

          <div className="specs">
            <div><strong>{property.propertyType}</strong><span>Type</span></div>
            <div><strong>{property.bedrooms}</strong><span>Bedrooms</span></div>
            <div><strong>{property.bathrooms}</strong><span>Bathrooms</span></div>
          </div>

          <h3>Description</h3>
          <p>{property.description}</p>

          {property.amenities?.length > 0 && (
            <>
              <h3>Amenities</h3>
              <div className="amenities">
                {property.amenities.map((a, i) => (
                  <span key={i} className="chip">{a}</span>
                ))}
              </div>
            </>
          )}

          {property.ownerId?.name && (
            <p className="muted owner-line">Listed by {property.ownerId.name}</p>
          )}
        </div>
      </div>

      {/* Booking panel */}
      <div className="booking-panel">
        <h2>Request a Booking</h2>

        {!user && (
          <p className="muted">
            Please <a href="/login">log in as a renter</a> to request this property.
          </p>
        )}

        {user && user.role !== 'renter' && (
          <p className="muted">Only renters can request bookings.</p>
        )}

        {user?.role === 'renter' && bookingStatus === 'success' && (
          <p className="alert alert-success">✅ Booking request sent! Track it under “My Bookings”.</p>
        )}

        {user?.role === 'renter' && bookingStatus !== 'success' && (
          <form className="booking-form" onSubmit={handleBooking}>
            {bookingStatus && <p className="alert alert-error">{bookingStatus}</p>}
            <label>
              Phone
              <input
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Your contact number"
              />
            </label>
            <label>
              Move-in date
              <input
                required
                type="date"
                value={form.moveInDate}
                onChange={(e) => setForm({ ...form, moveInDate: e.target.value })}
              />
            </label>
            <label>
              Message (optional)
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell the owner about yourself"
              />
            </label>
            <button className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Sending…' : 'Send Request'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
